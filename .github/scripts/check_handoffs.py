"""Check the structure and repository links of Markdown handoff notes."""

import argparse
from functools import cache
from html.parser import HTMLParser
from pathlib import Path
import os
import re
import subprocess
from urllib.parse import unquote, urlsplit

from markdown_it import MarkdownIt


ROOT = Path(__file__).resolve().parents[2]
HANDOFFS = ROOT / "docs" / "suivi"
MARKDOWN = MarkdownIt("commonmark").enable("table")
SECTIONS = ("Ce qui a été fait", "Reproduire sur son poste", "Où reprendre")
REPRODUCTION_FIELDS = ("Prérequis", "Commandes et résultats attendus", "Vérifications", "Blocages")


@cache
def parse(path):
    return MARKDOWN.parse(path.read_text(encoding="utf-8"))


def headings(tokens):
    for index, token in enumerate(tokens):
        if token.type == "heading_open":
            yield index, token.tag, tokens[index + 1]


def structure_errors(tokens):
    titles = [(index, tag, inline.content.strip()) for index, tag, inline in headings(tokens)]
    if not any(tag == "h1" and title for _, tag, title in titles):
        yield "Titre de la fiche manquant (niveau 1)"

    boundaries = [(index, title) for index, tag, title in titles if tag in ("h1", "h2")]
    sections = {}
    for (start, title), (end, _) in zip(boundaries, boundaries[1:] + [(len(tokens), "")]):
        if tokens[start].tag == "h2":
            sections[title] = tokens[start + 3 : end]

    for title in SECTIONS:
        body = sections.get(title, [])
        if not any(token.type in ("inline", "fence", "code_block") and token.content.strip() for token in body):
            yield f"Rubrique obligatoire absente ou vide : {title}"

    reproduction = sections.get("Reproduire sur son poste", [])
    if reproduction:
        for field in REPRODUCTION_FIELDS:
            prefix = f"**{field}.**"
            if not any(
                token.type == "inline" and token.content.startswith(prefix) and token.content[len(prefix) :].strip()
                for token in reproduction
            ):
                yield f"Champ obligatoire absent ou vide : {field}"


class NamedAnchors(HTMLParser):
    def __init__(self):
        super().__init__()
        self.names = set()

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.names.update(value for key, value in attrs if key == "name" and value)


def markdown_anchors(path):
    anchors = set()
    tokens = parse(path)
    for _, _, inline in headings(tokens):
        label = "".join(token.content for token in inline.children or [] if token.type in ("text", "code_inline", "image"))
        stem = re.sub(r"[^\w -]", "", label.lower()).replace(" ", "-")
        anchor = stem
        suffix = 1
        while anchor in anchors:
            anchor = f"{stem}-{suffix}"
            suffix += 1
        anchors.add(anchor)

    custom = NamedAnchors()
    for token in tokens:
        if token.type == "html_block":
            custom.feed(token.content)
        for child in token.children or []:
            if child.type == "html_inline":
                custom.feed(child.content)
    return anchors | custom.names


def fragment_exists(target, fragment):
    if not fragment or target.is_dir():
        return True
    line = re.fullmatch(r"L(\d+)(?:-L(\d+))?", fragment)
    if line:
        start = int(line[1])
        end = int(line[2] or line[1])
        return 1 <= start <= end <= len(target.read_bytes().splitlines())
    if target.suffix.lower() in (".md", ".markdown"):
        return fragment in markdown_anchors(target)
    return True


def link_errors(path, tokens):
    for block in tokens:
        for token in block.children or []:
            if token.type not in ("link_open", "image"):
                continue
            url = token.attrGet("href" if token.type == "link_open" else "src")
            parts = urlsplit(url)
            if parts.scheme or parts.netloc:
                continue

            relative = unquote(parts.path)
            if not relative:
                target = path
            elif relative.startswith("/"):
                target = ROOT / relative.lstrip("/")
            else:
                target = path.parent / relative
            target = target.resolve()
            if not target.is_relative_to(ROOT) or not target.exists():
                yield f"Lien interne cassé : {url}"
            elif not fragment_exists(target, unquote(parts.fragment)):
                yield f"Ancre interne introuvable : {url}"


def changed_handoffs(base):
    output = subprocess.check_output(
        ["git", "diff", "--name-only", "--no-renames", "--diff-filter=ACMT", "-z", base, "--", "docs/suivi/"],
        cwd=ROOT,
    )
    return [ROOT / os.fsdecode(name) for name in output.split(b"\0") if name.endswith(b".md")]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", help="compare changed notes against a Git revision")
    parser.add_argument("files", nargs="*", type=Path, help="specific Markdown notes to check")
    args = parser.parse_args()
    if args.base and args.files:
        parser.error("--base and files are mutually exclusive")
    paths = changed_handoffs(args.base) if args.base else args.files or sorted(HANDOFFS.rglob("*.md"))
    if not paths:
        print("Aucune fiche de suivi à vérifier.")
        return 0

    failed = False
    for path in paths:
        path = path.resolve()
        if not path.is_relative_to(HANDOFFS) or not path.is_file() or path.suffix != ".md":
            parser.error(f"fiche Markdown attendue dans docs/suivi/ : {path}")
        name = path.relative_to(ROOT)
        tokens = parse(path)
        errors = [*structure_errors(tokens), *link_errors(path, tokens)]
        for error in errors:
            print(f"{name} : {error}")
        if errors:
            failed = True
        else:
            print(f"{name} : OK")
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
