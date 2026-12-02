---
title: L1 · Faire arriver le brut dans Bronze
---
Charger événements et quatre CSV avec une provenance suffisante pour rejouer l’ingestion. **Bronze** est la zone de réception brute : ses anomalies sont conservées.

## Contrat et parcours
| Étape | Entrée | Traitement | Sortie |
| --- | --- | --- | --- |
| [Topic](topic.md) | Broker opérationnel | Définir 3 partitions | maa.sinistres.declares.v1 |
| [Producteur](producer.md) | JSONL historique | Publier, clé id_sinistre | Messages Kafka |
| [Consommateur](consumer.md) | Messages ou fichier | Écrire puis confirmer les offsets | bronze.sinistres_events |
| [Batch](batch.md) | Quatre CSV | Ajouter les versions absentes | bronze.* et ingestion_batches |
| [Validation](validation.md) | Bases et preuves | Compter, comparer, rejouer | 12 080 événements et zéro ajout au rejeu |

Composants dans [ingestion/](https://github.com/ValerieRas/Mutuelle-Alpine/tree/56d009a/ingestion) ; raccourcis dans le [Makefile](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/Makefile).

## Avant toute exécution
Terminer [L0](../l0-cadrage/environnement.md), vérifier les données, puis choisir une seule voie d’événements par base de vérification. Kafka utilise par défaut `warehouse/maa.duckdb`. Le mode fichier doit utiliser une autre base.

`make bronze` charge les CSV, **relance le producteur**, puis le consommateur. Cette cible ne convient pas à un simple test de reprise : la republication crée de nouveaux offsets.
`make bronze-file` utilise la base par défaut et peut mélanger les sources si elle contient déjà Kafka. Préférer les commandes détaillées qui rendent la destination explicite.

## État et risques
**Vérifié** : quatorze tests réussis le 2 décembre, dont le fichier complet et le rejeu. **Implémenté non testé sur broker aujourd’hui** : publication, topic et consommation Kafka réelle. Docker indisponible. Des preuves historiques intégrées au dépôt sont [référencées dans la synthèse](../synthese.md).

Ne jamais republier pour tester seulement l’idempotence. La conservation du brut ne signifie pas un accès libre aux données. Commencer par le [topic](topic.md).
