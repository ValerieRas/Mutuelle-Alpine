---
title: Architecture globale et décision humaine
---
## Le trajet d’une déclaration
L’objectif est de conserver ce qui arrive, produire une représentation fiable, puis aider les quatre enquêteurs à prioriser leurs revues. La gouvernance et les preuves accompagnent le trajet entier.

```mermaid
flowchart TD
 E["JSONL de déclarations"] --> K["L1 réalisé déclaré : Kafka et consommateur"]
 R["4 CSV de référence"] --> B["L1 réalisé déclaré : batch Python"]
 K --> D["L1 : Bronze DuckDB"]
 B --> D
 D -.-> S["L2 en cours : Silver, Gold et features"]
 S -.-> M["L5 à venir : modèle et MLflow"]
 M -.-> A["L7 à venir : API de scoring"]
 A -.-> H["Gestionnaires et enquêteurs : décision humaine"]
 DOC["Documents autorisés"] -.-> Q["L6 à venir : RAG local"]
 Q -.-> H
 A -.-> O["L8 à venir : métriques et dérive"]
 O -. "Revue avant nouvel entraînement" .-> M
 G["L3 et L4 à venir : catalogue, lignée, contrats, qualité"] -.-> S
 X["L9 à venir : explications, équité et conformité"] -.-> M
 classDef actuel fill:#e7f2ef,stroke:#176056,color:#102f36;
 classDef futur fill:#ffffff,stroke:#666666,stroke-dasharray:5 4,color:#202020;
 class K,B,D actuel;
 class S,M,A,Q,O,G,X futur;
```

Les boîtes vertes désignent L1 déclaré réalisé ; les boîtes à bordure pointillée représentent la suite. Les liens pointillés décrivent une cible, sans preuve de déploiement. L2 est annoncé en cours, mais reste un gabarit sur la branche documentaire inspectée. L0 prépare l’ensemble : environnement, Git, architecture et succès métier.

## Entrées et sorties utiles
| Frontière | Entrée | Sortie attendue | Risque évité |
| --- | --- | --- | --- |
| Collecte | Déclaration ou export | Brut avec provenance | Perdre la source d’une correction. |
| Modélisation | Brut et référentiels | Un sinistre valide par fait, rejets séparés | Gonfler les indicateurs par une jointure multiple. |
| Modèle | Variables disponibles à la date du score | Score versionné | Fuite de données et modèle impossible à retrouver. |
| API | Dossier validé | Score, orientation, version, trace | Confondre score et décision d’indemnisation. |
| Supervision et audit | Mesures et conclusions disponibles | Alertes, analyses et actions approuvées | Garder un modèle dégradé sans réaction. |

Le RAG aide à retrouver un passage autorisé ; il ne valide pas la fraude. Le bonus Dagster organiserait les dépendances, sans remplacer Kafka ni les transformations. Lire le [parcours L2](parcours/l2-modelisation.md), puis suivre les liens vers les lots suivants.
