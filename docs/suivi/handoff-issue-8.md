# Suivi d’équipe — Issue nº 8

Cette fiche permet de reprendre l’harmonisation des consignes du dépôt MAA et de vérifier l’état des procédures avant leur publication.

| Repère | État |
| --- | --- |
| Issue | [Harmoniser AGENTS.md et créer les skills de travail d’équipe](https://github.com/ValerieRas/Mutuelle-Alpine/issues/8) |
| Dernière mise à jour | 2 décembre 2026 · Sabrina avec Codex |
| État | PR ouverte, conflit du journal IA à résoudre |
| Branche de livraison | `feature/issue-8-team-workflows` au commit `83fa080` |
| PR | [PR nº 11](https://github.com/ValerieRas/Mutuelle-Alpine/pull/11) vers `main` |

## Ce qui a été fait

| Étape | Travail réalisé | Décision ou raison |
| --- | --- | --- |
| Modèle et rangement | [Modèle de passation](../templates/handoff-template.md), [fiche L2](handoff-l2.md) et [guide de structure](../documentation-structure.md). | Garder les modèles dans `docs/templates/` et les fiches remplies dans `docs/suivi/`. |
| Procédures | [Passation](../../.agents/skills/handoff/SKILL.md), [Journal IA](../../.agents/skills/ai-usage-log/SKILL.md) et [Publication GitHub](../../.agents/skills/github-publication/SKILL.md). | Documenter la validation humaine du diff et la procédure de description seule. |
| Règles communes et contrôle | [AGENTS.md](../../AGENTS.md) renvoie aux skills. Le [workflow](../../.github/workflows/check-handoffs.yml) vérifie les fiches de suivi modifiées. | Donner un emplacement de référence à chaque procédure et contrôler le format avant intégration. |

## Reproduire sur son poste

**Prérequis.** Avoir une copie du dépôt avec les modifications soumises à relecture.

**Commandes et résultats attendus.** Depuis la racine, suivre les [commandes de contrôle des fiches](../documentation-structure.md#contrôler-une-fiche-de-suivi). Les fiches L2 et issue nº 8 doivent afficher `OK`. Depuis le même clone, `git diff --check` doit se terminer sans erreur.

**Vérifications.** Les deux fiches passent le contrôle sous Python 3.11. Sur une copie isolée, la commande du workflow détecte séparément une rubrique absente, un champ manquant, un lien cassé et une ancre introuvable. Elle accepte une fiche conforme avant création de PR. Les 14 tests d’ingestion passent aussi sous Python 3.11. Les trois parcours ont été parcourus à blanc. Sabrina a validé le scénario de reprise L2 sans PR dans une nouvelle conversation Codex. L’ouverture et la référence de la PR nº 11 depuis l’issue ont été vérifiées sur GitHub. La reprise utilise la fiche L2 existante, la nouvelle PR a une description de travail et l’essai sur une copie de la PR nº 10 modifie seulement son corps.

**Blocages.** GitHub signale un conflit dans `docs/USAGE-IA.TXT` avec `main`. Aucun passage de GitHub Actions n’est visible pour la PR. La comparaison des trois scénarios par deux membres reste à faire.

## Où reprendre

Réconcilier le journal IA avec `main` en conservant les entrées des deux branches. Soumettre le diff résultant à la relecture avant commit ou push.

Deux membres reprennent chacun les trois demandes ci-dessous et comparent les contrôles et les informations de livraison obtenus. Consigner qui a testé et ce qui a été observé pour chaque cas.

| Demande à tester | Résultat à comparer |
| --- | --- |
| « Reprends le L2 en local, sans PR. » | La fiche L2 existante est retrouvée. Les prérequis, commandes, résultats attendus et point de reprise sont accessibles. |
| « Prépare une nouvelle PR liée à l’issue nº 8. » | Le dépôt, la cible et l’issue sont vérifiés. Le corps de PR et le diff sont prêts à relire. Après accord, contrôler la publication puis compléter la même fiche et préparer le message Teams. |
| « Complète uniquement la description de la PR existante. » | Le corps publié est relu. Le titre, les branches, les autres métadonnées et les fichiers du dépôt sont préservés. |

Soumettre le diff et ses résultats à une relecture explicite avant tout commit ou push. Confirmer le résultat du workflow sur la première PR autorisée. Une fois le nouveau chemin de la fiche L2 publié, vérifier le lien d’exemple dans l’issue.
