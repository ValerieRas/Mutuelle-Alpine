---
title: L4 · Qualité des données et revue IA
---
**À venir.** Les scripts GX et de revue et le workflow GitHub Actions sont absents de la branche inspectée. Le tableau des six cas de revue est présent mais non rempli.

## Quoi et pourquoi ?
Un test de données demande par exemple « chaque contrat joint existe-t-il ? ». Un test logiciel vérifie un mécanisme, comme le rollback d’un lot. Les deux sont nécessaires : un programme correct peut charger des données inutilisables. MAA doit pouvoir bloquer un entraînement quand la qualité entrante viole le contrat.

Les [dimensions de qualité et tests](../concepts/qualite-tests.md) distinguent validité, complétude, unicité, cohérence et fraîcheur. Une revue par un **LLM**, grand modèle de langage, est une aide à la lecture ; elle ne remplace ni test ni approbation humaine.

## Fonctionnement prévu
Entrées : événements Bronze, modèles dbt, diff d’une PR. Traitements : Great Expectations (**GX**) sur l’entrée, tests dbt sur les tables, revue locale avec Ollama. Sorties : résultats de qualité, verdict de CI et évaluation du relecteur.

```mermaid
flowchart TD
 PR["PR prévue"] -.-> GX["GX : contrat d’entrée"]
 PR -.-> DBT["dbt : modèles et tests"]
 PR -.-> IA["Ollama : avis de revue"]
 GX -.-> CI["CI : preuves de réussite ou échec"]
 DBT -.-> CI
 IA -.-> H["Relecture humaine et tableau d’évaluation"]
 CI -.-> H
```
La **CI**, intégration continue, exécuterait des contrôles à chaque PR. La **CD**, livraison/déploiement continu, est une étape distincte : aucune publication automatique n’est créée ici.

## Étapes à réaliser plus tard
1. Ajouter `unique`, `not_null`, `relationships`, `accepted_values` et au moins **trois tests singuliers**, dont un `severity: warn` (cahier p. 5).
2. Écrire `quality/gx_bronze_sinistres.py` : absent. GX vérifie une frontière d’entrée avant les transformations ; les tests dbt contrôlent les tables produites et leurs relations.
3. Écrire `llm/review_dbt.py` : absent. Envoyer seulement le diff autorisé à Ollama local ; journaliser les corrections et l’abstention.
4. Exercer les six cas de [llm/eval_review_cases.md](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/llm/eval_review_cases.md) : fan-out, donnée personnelle, perte de déduplication, attribut d’audit prédictif, test d’unicité manquant, rupture de colonne.
5. Prévoir GitHub Actions pour dbt et GX, sans considérer que le fichier YAML suffit à prouver son exécution.

## Vérifier et interpréter
Les [commandes prévues L4](../verifications/l2-plus.md#l4-qualite) restent à adapter après implémentation. Attendu du cahier : CI verte sur main, rouge sur une PR volontairement piégée, tableau d’évaluation rempli avec détections, erreurs et faux positifs.

Un LLM peut inventer un défaut ou manquer une fuite de données. Le local limite la transmission externe, mais ne rend pas les réponses justes ni tous les logs partageables. R : ingénierie data ; A : relecteur ; C : conformité et métier, à nommer. Ce lot s’appuie sur [L2/L3](l3-gouvernance.md) et sécurise les entrées de [L5](l5-modele.md).
