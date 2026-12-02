---
title: Vue d’ensemble du TP
---
## Le problème que nous cherchons à résoudre
Dans notre projet, nous travaillons pour la **Mutuelle Alpine Assurances (MAA)**, une assurance fictive auto et habitation. Ses quatre enquêteurs doivent sélectionner les dossiers à examiner parmi les déclarations reçues. Nous cherchons à mieux prioriser ces revues, sans laisser le système décider seul d’un refus d’indemnisation.

Pour comprendre un score, nous devons pouvoir retrouver les données et le modèle utilisés, expliquer ses facteurs et examiner les écarts entre groupes d’assurés. Une chaîne Data + IA gouvernée nous permet de relier ces questions au fonctionnement technique, plutôt que de traiter le modèle comme une boîte isolée.

## Notre architecture, de la collecte à la décision {#architecture}
```mermaid
flowchart TD
 E["Déclarations de sinistre"] --> K["L1 : événements Kafka"]
 R["Exports CSV de référence"] --> B["L1 : chargement batch"]
 K --> D["Bronze DuckDB : brut et provenance"]
 B --> D
 D --> S["L2 : Silver, Gold et variables du modèle"]
 S -.-> M["L5 : apprentissage et version MLflow"]
 M -.-> A["L7 : API de scoring"]
 A -.-> H["Gestionnaires et enquêteurs : décision humaine"]
 DOC["Documents autorisés"] -.-> Q["L6 : recherche documentaire et RAG"]
 Q -.-> H
 A -.-> O["L8 : supervision et dérive"]
 G["L3 et L4 : gouvernance et qualité"] -.-> S
 X["L9 : explications, équité et recours"] -.-> H
```
Nous lisons d’abord les deux voies d’entrée : les événements transportent les déclarations ; les exports apportent leurs référentiels. Bronze garde ce qui est arrivé. L2 prépare ensuite une représentation fiable du sinistre et les variables utiles.

Les liens pointillés décrivent la suite à construire, pas des services déjà déployés. Le modèle aidera à orienter une revue ; le RAG aidera à retrouver un passage autorisé. Ni l’un ni l’autre ne remplacera la décision humaine. La qualité, la gouvernance et l’analyse responsable accompagnent l’ensemble du trajet.

## Comment nous parcourons les lots
Nous suivons l’ordre du cahier, en introduisant chaque concept au moment où il devient utile :

- [L0 — Cadrage et installation](l0-cadrage.md) : nous partageons l’objectif, les outils et les critères de succès.
- [L1 — Ingestion des données](l1-ingestion.md) : nous conservons les événements et les exports bruts avec leur origine.
- [L2 — Modélisation analytique](l2-modelisation.md) : nous définissons types, grain, dimensions et rejets.
- [L3 — Catalogue et gouvernance](l3-gouvernance.md) : nous allons préciser responsabilités, lignée et engagements.
- [L4 — Qualité des données](l4-qualite.md) : nous allons relier les règles aux contrôles et à la revue.
- [L5 — Machine Learning](l5-modele.md) : nous allons comparer des modèles et choisir un seuil utile.
- [L6 — Embeddings et RAG](l6-rag.md) : nous allons chercher dans les documents autorisés et étudier la similarité.
- [L7 — API de scoring](l7-api.md) : nous allons exposer un score versionné selon un contrat.
- [L8 — Monitoring et dérive](l8-monitoring.md) : nous allons observer les changements et décider comment réagir.
- [L9 — Éthique et conformité](l9-ethique.md) : nous allons argumenter explications, équité, confidentialité et recours.
- [Bonus — Dagster](bonus-dagster.md) : nous pourrons coordonner les dépendances et bloquer l’aval si la qualité échoue.

Dans le parcours communiqué par notre équipe, L0 et L1 sont réalisés, L2 est en cours et L3 à L9 sont à venir. Les pages expliquent le travail et ses résultats attendus ; une architecture cible ou une commande proposée ne prouve pas une exécution.

## Nos sources et nos garde-fous
Les six fichiers du kit sont détaillés en L0. Nous distinguons événements, sinistres métier et conclusions d’enquête : plusieurs événements peuvent concerner un dossier, et un dossier sans enquête n’a pas de conclusion négative par défaut.

Les données sont synthétiques, mais nous les protégeons comme des données personnelles. Nous ne publions aucune ligne individuelle et n’envoyons jamais les lignes de `bronze.assures` ou `bronze.enquetes` à une IA externe. Les exemples du manuel sont construits pour expliquer un mécanisme.

Notre référence de travail est le [cahier de TP du cours](https://github.com/Laudroid/Live_Gouvernance_modelisation/blob/main/03_TP_fil_rouge/03_cahier_TP_fil_rouge.pdf). Les livrables officiels restent dans les dossiers du projet, notamment `docs/architecture.md`, `docs/succes.md` et le journal IA. Les commandes de chaque lot sont à exécuter manuellement avec les prérequis et effets indiqués.

## Ce que nous devrons pouvoir présenter
À la fin, nous devrons relier une déclaration à son score, sa version, sa supervision et une explication compréhensible. Le dépôt devra contenir les preuves de gouvernance, pipelines et contrôles, modèle versionné, API, diagnostic de dérive, rapport d’éthique et journal IA complet.

La soutenance prévoit vingt minutes de présentation et démonstration puis quinze minutes de questions individuelles. Nous devons pouvoir expliquer les fichiers livrés et leurs limites. Une documentation pédagogique ne remplace ni ces preuves ni la compréhension de chaque membre.
