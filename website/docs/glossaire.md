---
title: Glossaire
---
Nous développons les notions dans le lot où nous les utilisons. Ce glossaire nous permet de retrouver rapidement leur sens et la bonne section.

| Terme | Repère dans notre projet |
| --- | --- |
| API / REST | Interface de programmation et style d’échange HTTP : [L7](l7-api.md#routes). |
| Asset | Résultat suivi par un orchestrateur, comme une table : [Dagster](bonus-dagster.md). |
| At-least-once | Une livraison peut se répéter après une panne : [L1](l1-ingestion.md#consumer). |
| Batch / snapshot | Chargement d’un ensemble fini / photographie complète de la source : [L1](l1-ingestion.md#batch). |
| Bronze | Brut reçu et provenance : [L1](l1-ingestion.md#consumer). |
| Broker / topic | Serveur Kafka / flux nommé : [L1](l1-ingestion.md#topic). |
| CDC | Change Data Capture, capture des changements d’une base : [L1](l1-ingestion.md#modes). |
| Champion / challenger | Modèle retenu / candidat comparé : [L8](l8-monitoring.md#reentrainement). |
| Chunking | Découpage d’un document en fragments : [L6](l6-rag.md#rag). |
| CI / CD | Intégration continue / livraison ou déploiement continu : [L4](l4-qualite.md). |
| Clé Kafka | Ici id_sinistre, information utilisée pour répartir les messages : [L1](l1-ingestion.md#producer). |
| Commit | Version Git, validation DuckDB ou confirmation Kafka, selon le contexte : [L0](l0-cadrage.md), [L1](l1-ingestion.md#consumer). |
| CTE | Common Table Expression, sous-requête SQL nommée : [L2](l2-modelisation.md#verification). |
| dbt | Data build tool, organisation des modèles SQL et tests : [L2](l2-modelisation.md). |
| DPO | Délégué à la protection des données : [L3](l3-gouvernance.md#raci). |
| Embedding | Représentation vectorielle d’un texte : [L6](l6-rag.md#rag). |
| Fait / dimension | Événement mesurable / contexte descriptif : [L2](l2-modelisation.md#etoile). |
| Fan-out | Multiplication des lignes lors d’une jointure : [L2](l2-modelisation.md#etoile). |
| Feature / label | Variable d’entrée / conclusion connue : [L5](l5-modele.md#apprentissage). |
| Gold / Silver | Modèle métier / données préparées : [L2](l2-modelisation.md#couches). |
| Grain | Ce que représente une ligne : [L2](l2-modelisation.md#etoile). |
| Groupe Kafka | Identité de reprise et répartition de la consommation : [L1](l1-ingestion.md#consumer). |
| GX | Great Expectations, contrôle de données à une frontière : [L4](l4-qualite.md). |
| Idempotence | Retraiter la même identité technique laisse les lignes inchangées : [L1](l1-ingestion.md#consumer). |
| KISS | Keep It Simple : garder des étapes utiles et explicables : [L2](l2-modelisation.md#verification). |
| KPI | Indicateur clé lié à une décision métier : [L0](l0-cadrage.md). |
| KRaft | Gestion des métadonnées Kafka intégrée, sans ZooKeeper : [L1](l1-ingestion.md#topic). |
| KS / PSI | Test Kolmogorov-Smirnov / Population Stability Index : [L8](l8-monitoring.md#derive). |
| Lag | Retard d’un groupe par rapport aux positions de fin : [L1](l1-ingestion.md#consumer). |
| Lake / Warehouse / Lakehouse | Manières de conserver et organiser les données pour l’analyse : [L2](l2-modelisation.md#couches). |
| Lineage | Liens entre sources, transformations et consommateurs : [L3](l3-gouvernance.md#lineage). |
| LLM | Grand modèle de langage, dont les réponses restent à évaluer : [L4](l4-qualite.md). |
| MLflow | Suivi d’expériences, artefacts et versions de modèles : [L5](l5-modele.md#mlflow). |
| ODCS / SLA | Open Data Contract Standard / engagement de service : [L3](l3-gouvernance.md#contrat). |
| Offset / partition | Position dans un journal / journal ordonné du topic : [L1](l1-ingestion.md#topic). |
| Owner / steward | Responsable des décisions / référent du sens et de la qualité : [L3](l3-gouvernance.md). |
| Payload | Contenu du message, conservé comme texte brut : [L1](l1-ingestion.md#consumer). |
| Précision / rappel / F1 / PR-AUC | Mesures du compromis de détection : [L5](l5-modele.md#metriques). |
| Proxy | Variable reflétant indirectement une information sensible : [L9](l9-ethique.md#equite). |
| Quarantaine | Rejets conservés avec leurs motifs : [L2](l2-modelisation.md#silver). |
| RACI | Réalisation, approbation, consultation et information : [L3](l3-gouvernance.md#raci). |
| RAG | Génération augmentée par recherche de passages : [L6](l6-rag.md#rag). |
| RGPD | Règlement général sur la protection des données : [L9](l9-ethique.md#cadre). |
| SHA-256 | Empreinte de contenu, pas chiffrement : [L1](l1-ingestion.md#batch). |
| SHAP | Contributions de variables à la sortie du modèle : [L9](l9-ethique.md). |
| Shadow / canary | Comparaison parallèle sans effet / exposition progressive contrôlée : [L8](l8-monitoring.md#reentrainement). |
| Trace ID | Identifiant reliant la requête à ses traces : [L7](l7-api.md#traces). |
