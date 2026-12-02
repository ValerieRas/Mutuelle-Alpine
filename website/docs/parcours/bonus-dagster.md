---
title: Bonus · Orchestration Dagster
---
**Optionnel / non commencé**, selon la déclaration d’équipe. Aucun asset ni fichier de définition Dagster n’est présent dans `orchestration/` sur cette branche. Les dépendances Python déclarées ne prouvent pas une orchestration opérationnelle.

## Qu’est-ce que c’est et pourquoi ?
Un orchestrateur coordonne des traitements et leurs dépendances. Un **asset** représente un résultat durable, par exemple une table Bronze ou un modèle. Dagster planifie et observe ces résultats ; il ne remplace ni Kafka, qui transporte les événements, ni dbt, qui transforme les tables.

Pour MAA, l’utilité serait d’empêcher un entraînement sur des données non validées et de rendre les reprises explicables.

```mermaid
flowchart TD
 B["Assets Bronze prévus"] -.-> D["Assets dbt prévus"]
 D -.-> Q["Contrôles qualité bloquants"]
 Q -. "Seulement si réussite" .-> F["Features"]
 F -.-> M["Entraînement"]
 Q -. "Échec" .-> H["Arrêt et investigation humaine"]
```
Le diagramme est une proposition de dépendances, pas un pipeline exécuté. Un test simplement marqué `warn` n’est pas nécessairement bloquant : définir explicitement la politique de blocage.

## Mise en place et validation futures
Le cahier p. 6 demande de relier les clés `bronze-*` aux sources dbt et de planifier une exécution quotidienne à **3 h**. Le fuseau horaire et la politique de rattrapage restent à décider par l’équipe. Entrées : sources et définitions d’assets à écrire ; sorties : tables/modèles et traces d’exécution reliées.

Prévoir les définitions, ressources, schedules et critères qualité avant toute commande. La [procédure bonus](../verifications/l2-plus.md#bonus-dagster) est indiquée comme commande à adapter après implémentation. Le contrôle attendu est un échec dbt qui empêche réellement l’entraînement, pas seulement un graphe avec une flèche.

Un cron serait plus léger pour un script unique, mais donnerait moins de visibilité sur les dépendances. Éviter les relances concurrentes sur le même fichier DuckDB et les promotions automatiques. R : ingénierie data ; A : relecteur technique ; C : ML et exploitation, à nommer. Retenir ce bonus après stabilisation des lots obligatoires, selon la charge disponible.
