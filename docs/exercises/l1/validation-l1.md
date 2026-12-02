# Validation du L1 Ingestion

Le 20 novembre 2026, le contrôle final a confirmé le critère du cahier de TP. La table `bronze.sinistres_events` contient 12 080 événements et une nouvelle exécution du consommateur a ajouté zéro ligne.

## Résultats observés

| Table dans `warehouse/maa.duckdb` | Lignes |
| --- | ---: |
| `bronze.sinistres_events` | 12 080 |
| `bronze.assures` | 4 000 |
| `bronze.contrats` | 4 909 |
| `bronze.prestataires` | 120 |
| `bronze.enquetes` | 2 841 |

- Le topic `maa.sinistres.declares.v1` a trois partitions. Pour le groupe `maa-bronze-v1`, les offsets confirmés et les offsets de fin étaient identiques sur chaque partition, respectivement 3 927, 4 076 et 4 077. Le retard était nul.
- La relance normale a lu zéro message et ajouté zéro ligne. Lors du contrôle du consommateur, le rejeu forcé a relu les 12 080 messages et ajouté zéro ligne. Le contrôle final a trouvé zéro doublon sur la clé technique `(source, partition, offset)`.
- La comparaison avec le JSONL a confirmé la conservation des payloads et de leurs répétitions. Le mode `--from-file` a chargé les 12 080 lignes dans une base de test séparée, puis le rejeu a conservé la table à l’identique.
- Le second chargement des CSV inchangés a ajouté zéro ligne dans les quatre tables. La comparaison locale des valeurs et de la provenance avec les fichiers sources a réussi.
- Les neuf tests automatisés du consommateur et du batch ont réussi. Le test d’arrêt par Ctrl+C repose sur une simulation.

## Commandes de vérification

Depuis la racine du projet, dans PowerShell, avec le broker déjà démarré et les messages déjà publiés.

```powershell
docker compose exec -T kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --describe --topic maa.sinistres.declares.v1
docker compose exec -T kafka /opt/kafka/bin/kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group maa-bronze-v1
.\.venv\Scripts\python.exe ingestion/consumer_to_lake.py
.\.venv\Scripts\python.exe ingestion/consumer_to_lake.py --from-beginning
.\.venv\Scripts\python.exe ingestion/load_referentiels.py
.\.venv\Scripts\python.exe -m pytest tests/test_ingestion_consumer.py tests/test_ingestion_referentiels.py -q
```

Pour tester manuellement l’alternative sans Kafka, exécuter deux fois la commande suivante avec une base de vérification initialement vide. Le premier passage ajoute 12 080 lignes et le second en ajoute zéro.

```powershell
.\.venv\Scripts\python.exe ingestion/consumer_to_lake.py --from-file data/raw/sinistres_events.jsonl --database warehouse/file-check.duckdb
```

La relance du producteur attribue de nouveaux offsets aux messages publiés. Le rejeu du consommateur réutilise les offsets déjà présents sur le broker.

## Réponses aux questions du TP

**Livraison au moins une fois.** Si le processus s’arrête après le commit DuckDB et avant la confirmation des offsets Kafka, le même message peut être livré de nouveau. Bronze empêche une deuxième insertion pour la même source, partition et position. Des messages distincts avec le même contenu restent présents. En aval, Silver devra gérer les doublons métier lorsqu’il établira le grain d’un sinistre.

**Batch quotidien ou CDC.** Les référentiels du kit sont des exports CSV. Un chargement par lots est adapté à cette source et simple à rejouer. Une actualisation quotidienne est envisageable si le métier accepte ce délai. Si une source transactionnelle devient disponible et qu’un délai plus court est nécessaire, le CDC avec Debezium permettrait de suivre ses changements. Il faudrait alors exploiter le connecteur, surveiller le retard et gérer les reprises.

**Conservation du brut.** Garder les payloads, les valeurs CSV et leur provenance permet de retrouver ce qui est arrivé, de rejouer une transformation et de justifier une correction. Les anomalies et les répétitions intentionnelles restent visibles en Bronze. Le typage, le nettoyage et la déduplication métier appartiennent à Silver.
