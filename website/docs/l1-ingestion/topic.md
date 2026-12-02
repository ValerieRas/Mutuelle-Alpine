---
title: L1.1 · Préparer le topic à trois partitions
---
## Objectif et concept
Créer le journal de déclarations. Un **topic** est un flux nommé ; ses **partitions** sont des journaux ordonnés indépendants. Trois partitions permettent, dans un groupe, jusqu’à trois consommateurs actifs sur ce topic.

## Entrées, traitement et sorties
Entrée : broker démarré par [L0](../l0-cadrage/kafka.md). Traitement : examiner l’existant, créer uniquement s’il est absent. Sortie : `maa.sinistres.declares.v1`, trois partitions. Composants : [Compose](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/docker-compose.yml), scripts Kafka inclus dans l’image.

## Réaliser
```powershell
docker compose exec -T kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --list
```
Si le topic est absent, commande adaptée de la consigne :
```powershell
docker compose exec -T kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --create --topic maa.sinistres.declares.v1 --partitions 3
```
`-T` évite un terminal interactif. Le port 9092 est celui du conteneur. Le nombre de partitions par défaut dans Compose ne prouve pas celui d’un topic existant.

## Vérifier
```powershell
docker compose exec -T kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --describe --topic maa.sinistres.declares.v1
docker compose exec -T kafka /opt/kafka/bin/kafka-get-offsets.sh --bootstrap-server localhost:9092 --topic maa.sinistres.declares.v1 --time -2
docker compose exec -T kafka /opt/kafka/bin/kafka-get-offsets.sh --bootstrap-server localhost:9092 --topic maa.sinistres.declares.v1 --time -1
```
Attendre `PartitionCount: 3` et un leader par partition. Les offsets earliest (`-2`) et latest (`-1`) donnent les bornes retenues. Sur le topic neuf du TP sans compaction ni suppression, la somme des écarts indique le volume publié ; conserver ces agrégats avant toute publication.

## État, erreurs et suite
Responsabilités proposées, titulaires à nommer : ingénierie data R, relecteur technique A pour la preuve des partitions, propriétaire métier et conformité C, consommateurs I.

**Implémenté non testé aujourd’hui**, Docker indisponible. Trois partitions sont rapportées dans le journal historique. « Topic already exists » appelle une description, pas une suppression. Si des messages existent, ne pas republier sans décider de l’effet attendu. Ne pas changer le nombre de partitions pour masquer un problème de clé.

Passer au [producteur](producer.md) après avoir établi l’état initial.
