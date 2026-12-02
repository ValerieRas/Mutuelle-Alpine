# Organisation des documents

## Respecter le chemin de l’énoncé

Si le TP indique un chemin ou un nom, respecter les indications données. Par exemple, les livrables du L0 se trouvent dans [docs/architecture.md](architecture.md) et [docs/succes.md](succes.md). Quand l’énoncé demande simplement un fichier Markdown « dans `docs/` », le déposer directement dans `docs/`.

## Choisir une catégorie

| Emplacement | Contenu | Exemples |
| --- | --- | --- |
| `docs/` | Guides communs, journal IA et documents demandés à cet emplacement. | [Installation](INSTALL.md), [journal IA](USAGE-IA.TXT) |
| `docs/exercises/l<n>/` | Réponses aux exercices, réflexions et preuves qui n’ont pas d’emplacement imposé. `l<n>` désigne le lot, par exemple `l2`. | [Revue du consommateur Kafka (L1)](exercises/l1/kafka-consumer-ai-review.md), [validation et réflexion dbt (L2)](exercises/l2/validation-and-reflection.md) |
| `docs/templates/` | Modèles réutilisables à copier pour préparer un document. | [Modèle de fiche](templates/handoff-template.md) |
| `docs/suivi/` | Fiches de passation de l’équipe avec le point de reprise, les commandes, les résultats attendus et les liens vers les exercices. | [Suivi du L2](suivi/handoff-l2.md) |

Créer le dossier d’un lot au moment de ranger son premier document. Pour les dossiers et fichiers dont le nom est libre, choisir un nom anglais descriptif en minuscules et séparer les mots par des tirets. Utiliser l’extension `.md` pour les réponses textuelles. Garder `docs/suivi/` pour les fiches de passation et nommer les fiches par lot, par exemple `handoff-l2.md`. Lorsqu’un document est déplacé, vérifier ses propres liens et ceux qui y renvoient.

Les livrables techniques se rangent dans les dossiers indiqués par le TP. Par exemple, les modèles dbt sont dans `dbt/maa/`, les livrables de gouvernance dans `governance/` et les documents interrogés par le RAG dans `data/docs/`. [Contexte et points d’entrée par lot](../CONTEXTE.md)

## Contrôler une fiche de suivi

Chaque fiche comporte un titre et trois rubriques de niveau 2 avec du contenu. Reprendre les intitulés **Ce qui a été fait**, **Reproduire sur son poste** et **Où reprendre**. Sous la deuxième rubrique, renseigner **Prérequis**, **Commandes et résultats attendus**, **Vérifications** et **Blocages** comme dans le [modèle](templates/handoff-template.md). Le lien de la PR et le message Teams peuvent être ajoutés au moment de la transmission.

Le [workflow GitHub Actions](../.github/workflows/check-handoffs.yml) vérifie les fiches ajoutées et modifiées dans chaque PR. Il contrôle les chemins des liens Markdown et les ancres de titres ou de lignes dans le dépôt. Les URL externes se vérifient lors de la relecture. Si une rubrique obligatoire évolue, mettre à jour le modèle et le [script de contrôle](../.github/scripts/check_handoffs.py) dans le même diff.

Pour lancer le contrôle sur toutes les fiches depuis la racine du dépôt avec l’environnement Python activé, exécuter les commandes suivantes.

```sh
python -m pip install markdown-it-py==4.3.0
python .github/scripts/check_handoffs.py
```
