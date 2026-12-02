---
title: Glossaire du TP
---
| Terme | Définition dans MAA |
| --- | --- |
| A / C / I / R | Approbation, consultation, information et réalisation dans RACI. |
| At-least-once | Livraison au moins une fois ; une reprise peut répéter un message. |
| Batch | Traitement d’un ensemble fini, par exemple un export CSV. |
| Bronze | Couche brute et provenance ; pas de nettoyage métier. |
| Broker | Serveur Kafka qui conserve et sert les messages. |
| CDC | Change Data Capture, capture des changements d’une base source. |
| CI | Intégration continue, contrôles automatisés associés aux changements. |
| Clé Kafka | Ici id_sinistre, information utilisée pour répartir les messages. |
| Commit | Validation durable d’une transaction, confirmation d’offsets ou version Git selon le contexte. |
| CSV | Valeurs séparées par des virgules ; format tabulaire avec règles de citation. |
| Debezium | Connecteurs de capture des changements ; non déployés ici. |
| DPO | Délégué à la protection des données ; rôle non attribué dans les informations consultées. |
| DuckDB | Moteur analytique embarqué, destination locale Bronze dans ce TP. |
| Gold / Silver | Couches métier / préparée ; concepts hors implémentation du guide. |
| Groupe | Identité Kafka de reprise et de répartition de la consommation. |
| Idempotence | Retraiter la même identité technique laisse les lignes inchangées. |
| JSON / JSONL | Format de données structurées / un objet par ligne. |
| KISS | Keep It Simple : garder les mécanismes simples et explicables. |
| KRaft | Gestion des métadonnées Kafka intégrée, sans ZooKeeper. |
| Label | Conclusion connue d’une enquête ; absence de label signifie inconnu. |
| Lag | Retard du groupe par rapport aux positions de fin. |
| MDX | Markdown enrichi de composants ; le guide privilégie le Markdown simple. |
| Offset | Position dans une partition, pas identifiant global de sinistre. |
| Partition | Journal ordonné indépendant dans un topic. |
| Payload | Contenu du message, stocké comme texte brut. |
| PR | Pull request : modification proposée à la relecture. |
| Provenance | Source et identité technique d’une donnée reçue. |
| RACI | Matrice qui distingue réalisation, approbation, consultation et information. |
| SHA-256 | Fonction d’empreinte utilisée pour reconnaître une version de fichier ; ce n’est pas un chiffrement. |
| Snapshot | Photographie complète d’une source à un instant. |
| SOLID | Principes de conception ; seule une séparation de responsabilités est illustrée ici. |
| Topic | Flux Kafka nommé, ici maa.sinistres.declares.v1. |
| Traçabilité | Capacité à retrouver l’origine et les étapes d’une donnée. |

Revenir à la [checklist](synthese.md) ou au [parcours de lecture](introduction.md).

## Vocabulaire de la suite
| Terme | Repère et lecture associée |
| --- | --- |
| API / REST | Interface de programmation / style d’accès HTTP : [L7](parcours/l7-api.md). |
| Asset | Résultat suivi par l’orchestrateur, comme une table : [Dagster](parcours/bonus-dagster.md). |
| Champion / challenger | Version retenue / candidat évalué : [MLOps](concepts/ml-mlops.md). |
| Chunk | Fragment d’un document avec sa référence et ses droits : [RAG](concepts/llm-rag.md). |
| CTE | Common Table Expression, sous-requête SQL nommée : [dbt](concepts/modelisation-dbt.md). |
| dbt | Data build tool, organisation des modèles SQL et tests : [L2](parcours/l2-modelisation.md). |
| Drift | Changement des entrées ou de leur relation à la cible : [observabilité](concepts/observabilite.md). |
| Embedding | Vecteur pour comparer des représentations : [LLM/RAG](concepts/llm-rag.md). |
| Fan-out | Multiplication du grain après une jointure : [modélisation](concepts/modelisation-dbt.md). |
| Feature | Variable d’entrée du modèle, disponible à la date du score : [L5](parcours/l5-modele.md). |
| GX | Great Expectations, contrôle des données à une frontière : [qualité](concepts/qualite-tests.md). |
| KPI | Indicateur clé lié à une décision métier : [outils et succès](concepts/environnement-outils.md). |
| KS / PSI | Comparaison de distributions / indice de stabilité de population : [dérive](concepts/observabilite.md). |
| LLM | Grand modèle de langage : [recherche et génération](concepts/llm-rag.md). |
| MLOps | Organisation du cycle de vie des modèles : [expériences et registre](concepts/ml-mlops.md). |
| ODCS | Open Data Contract Standard, repère de contrat : [L3](parcours/l3-gouvernance.md). |
| Owner / steward | Responsabilité de décision / entretien des définitions et qualité : [RACI](organisation/responsabilites.md). |
| PR-AUC / F1 | Mesures du compromis précision-rappel : [métriques](concepts/ml-mlops.md). |
| Proxy | Variable reflétant indirectement une information sensible : [IA responsable](concepts/ia-responsable.md). |
| Quarantaine | Lignes exclues du modèle valide, conservées avec motifs : [L2](parcours/l2-modelisation.md). |
| RAG | Génération augmentée par recherche de passages : [L6](parcours/l6-rag.md). |
| RGPD | Règlement général sur la protection des données : [protection et conformité](concepts/ia-responsable.md). |
| SHAP | Méthode de contributions à la prédiction du modèle : [L9](parcours/l9-ethique.md). |
| Shadow / canary | Comparaison parallèle sans effet / exposition progressive contrôlée : [L8](parcours/l8-monitoring.md). |
| SLA | Engagement de service mesurable, notamment sur la fraîcheur : [contrats](parcours/l3-gouvernance.md). |
| SQL | Structured Query Language, langage de requête : [modélisation dbt](concepts/modelisation-dbt.md). |
