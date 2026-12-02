---
title: Glossaire L0/L1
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
