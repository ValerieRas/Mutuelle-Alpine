---
title: L1.2 · Comprendre le producteur
---
## Objectif et concept
Transformer un fichier historique en flux Kafka pour découpler réception et stockage. Un **producteur** publie des messages ; la **clé** guide leur répartition.

## Entrées, traitement et sorties
Code : [ingestion/producer.py](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/ingestion/producer.py). Entrée : `data/raw/sinistres_events.jsonl`. Traitement : lire chaque ligne, la parser pour obtenir `id_sinistre`, puis publier la ligne originale en UTF-8. Sortie : un message par ligne dans `maa.sinistres.declares.v1`.

La clé réelle est **id_sinistre**. À nombre de partitions et partitionneur constants, une même clé rejoint la même partition. L’ordre est celui de cette partition, pas un ordre global entre sinistres ni une remise en ordre par date métier.

En-têtes ajoutés : `schema_version=1`, `producer=maa-declaration-app`. Le consommateur actuel ne les copie pas dans sa table Bronze.

## Réaliser une première publication
**Action qui ajoute des messages.** Seulement après avoir décrit le topic et vérifié ses bornes. Elle n’a pas été lancée durant cet audit.
```powershell
.\.venv\Scripts\python.exe ingestion/producer.py --file data/raw/sinistres_events.jsonl --topic maa.sinistres.declares.v1 --bootstrap localhost:19092 --rate 200
```
`--rate 200` espace les envois d’environ 1/200 seconde ; ce n’est pas une garantie de débit de bout en bout. La valeur par défaut 0 supprime la temporisation. `flush()` attend les envois en attente tous les 1 000 messages puis à la fin.

`enable.idempotence=True` limite les doublons dus aux tentatives de livraison dans les garanties Kafka. `acks=all` demande l’acquittement des répliques synchronisées ; avec un seul broker, cela ne crée aucune redondance matérielle.

## Vérifier et limites
Responsabilités proposées, titulaires à nommer : ingénierie data R pour la publication, relecteur technique A pour ses preuves, propriétaire métier et conformité C, consommateurs I.

**Implémenté non testé aujourd’hui** ; publication historique documentée. Vérifier les bornes avant/après, leur différence attendue de 12 080 et la consommation. Le compteur « publiés » compte les appels `produce` : sans callback de livraison exploité, cette sortie seule ne prouve pas la réception de chaque message.

Relancer le script republie à de nouveaux offsets. L’idempotence du producteur n’empêche pas cet ajout. Une erreur JSON ou une clé absente interrompt la lecture ; examiner localement sans coller de payload dans une issue.

Étape suivante : [consommer et écrire dans Bronze](consumer.md).
