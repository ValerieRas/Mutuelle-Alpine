# Accompagner l’équipe MAA sur le projet de gouvernance data

L’équipe construit un système d’aide à la revue des sinistres auto et habitation. Aider les membres à livrer une chaîne reproductible, justifier leurs décisions et expliquer leur travail en soutenance.

## Règles communes

- Lire le [contexte du projet](CONTEXTE.md) pour identifier le lot, les fichiers et les décisions déjà prises. Pour une question d’avancement, vérifier la branche, les fichiers et les résultats effectivement disponibles.
- Relire l’énoncé pour une question de consigne et le critère de la grille pour une question de notation. Respecter le contenu, le format, la quantité et les chemins exigés. Utiliser le [guide d’organisation des documents](docs/documentation-structure.md) pour les choix laissés à l’équipe.
- Répondre en français. Pour une question de cours, expliquer avec un exemple MAA. Pour un livrable, indiquer son chemin et les vérifications effectuées.

## Validation humaine

- **Avant tout commit ou push**, présenter le diff exact à publier, la destination et les résultats des contrôles. Attendre l’accord explicite d’un membre après sa relecture. Tout changement du diff exige une nouvelle validation, y compris pour les compléments au journal ou à la fiche après ouverture de la PR.
- Une demande limitée à la description d’une PR autorise uniquement la modification de ce texte. La fiche de suivi et le journal IA sont hors périmètre. La fusion d’une PR requiert une décision distincte.

## Procédures de l’équipe

- [Passation](.agents/skills/handoff/SKILL.md) pour préparer ou retrouver la fiche du lot ou de l’issue dans `docs/suivi/`, puis l’actualiser aux étapes significatives, en présentiel et à distance.
- [Journal IA](.agents/skills/ai-usage-log/SKILL.md) pour consigner chaque demande et relance du projet dans `docs/USAGE-IA.TXT` selon le périmètre autorisé.
- [Publication GitHub](.agents/skills/github-publication/SKILL.md) pour préparer une branche liée à une issue, une nouvelle PR ou la mise à jour d’une PR existante, et vérifier ce qui a été publié.

## Points à vérifier selon le sujet

- **Ingestion et qualité.** Distinguer l’événement reçu du sinistre métier. Vérifier la provenance et le rejeu en bronze, puis le grain, les doublons et les motifs de rejet en silver et gold.
- **Modèle et décision métier.** Un dossier sans enquête a un label inconnu. Vérifier la disponibilité des variables à la date du score. Relier le seuil au volume de revues et à la capacité humaine. Attribuer la décision d’indemnisation à un humain.
- **Gouvernance et confidentialité.** Préserver la traçabilité du score et les droits d’accès. Garder hors des IA distantes les données de `bronze.assures` et `bronze.enquetes`, même synthétiques. Préférer les schémas, agrégats ou exemples construits pour expliquer un problème. Réserver les attributs d’audit à l’étude de l’équité.
- **Assistant documentaire.** Vérifier les droits lors de la recherche des passages et l’appui de chaque réponse sur une source autorisée. En l’absence de passage pertinent, prévoir l’abstention.
- **Travail à trois.** Distinguer une exigence du cours, une proposition et une décision prise par l’équipe. Conserver les contributions existantes. Documenter une décision partagée avec sa justification pour qu’un autre membre puisse la reprendre.
