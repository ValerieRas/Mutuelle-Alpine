---
title: Bonus — Orchestration Dagster
---
*Bonus optionnel, non commencé selon les informations communiquées.*

## Pourquoi orchestrer nos traitements ?
Lorsque plusieurs étapes dépendent les unes des autres, les lancer séparément rend les reprises et les erreurs difficiles à comprendre. Nous pourrons utiliser Dagster pour coordonner leurs résultats et empêcher un entraînement sur des données qui n’ont pas passé les contrôles requis.

Un **asset** représente un résultat durable, comme une table Bronze ou un modèle. L’orchestrateur décrit ses dépendances et suit ses matérialisations. Il ne remplace ni Kafka, qui transporte les événements, ni dbt, qui transforme les tables.

## Étape 1 — Décrire les assets et leurs dépendances
Nous prévoyons des assets pour ingestion, dbt, features et modèle, en reliant les clés `bronze-*` aux sources dbt. Sans ces liens, un graphe pourrait paraître complet tout en entraînant un modèle sur une ancienne table.

```mermaid
flowchart TD
 B["Résultats Bronze"] -.-> D["Modèles dbt"]
 D -.-> Q["Contrôles qualité bloquants"]
 Q -. "Réussite" .-> F["Features puis entraînement"]
 Q -. "Échec" .-> H["Arrêt et investigation"]
```
Ce schéma est notre cible optionnelle. Les flèches indiquent les dépendances à établir, pas des exécutions déjà observées. Un cron serait plus léger pour un script unique, mais donnerait moins de visibilité sur les résultats et leurs dépendances.

## Étape 2 — Planifier et prouver le blocage
Le cahier propose une exécution quotidienne à 3 h. Nous devrons choisir le fuseau, la politique de rattrapage et les règles de concurrence, notamment parce que plusieurs écritures dans un même fichier DuckDB peuvent se gêner.

`orchestration/definitions.py` n’est pas présent. **Exemple à adapter après implémentation**, depuis la racine avec les définitions et ressources effectivement choisies :
```powershell
.\.venv\Scripts\python.exe -m dagster dev -f orchestration/definitions.py
```
Nous attendrons des assets reliés et une planification cohérente. Un graphe chargé ne prouve pas son exécution. Pour vérifier le bonus, nous provoquerons un échec de qualité contrôlé et constaterons que l’entraînement ne démarre pas. Une règle `warn` n’est pas automatiquement bloquante : nous définirons explicitement cette politique.

## Ce qu’il faut retenir
L’orchestration coordonne les résultats et les contrôles. Nous retiendrons ce bonus après stabilisation des lots obligatoires, sans neutraliser les tests pour obtenir un graphe vert et sans automatiser une promotion de modèle non approuvée.
