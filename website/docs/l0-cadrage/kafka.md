---
title: L0.4 · Démarrer Kafka
---
## Objectif et concept
Mettre à disposition un journal que producteur et consommateur utilisent indépendamment. Le **broker** Kafka est le serveur qui reçoit et conserve les messages.

Le [docker-compose.yml](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/docker-compose.yml) définit Apache Kafka 3.9.0 en mode KRaft, avec gestion des métadonnées sans ZooKeeper. Le TP utilise un seul broker de développement.

## Entrées, traitement et sorties
Entrées : Docker actif, image accessible, port 19092 libre. Traitement : démarrage du seul service `kafka`. Sorties : conteneur actif, accès au broker et, à l’étape L1, topic vérifiable.

## Réaliser
```powershell
docker compose up -d kafka
docker compose ps
```
`up -d kafka` lance le broker en arrière-plan, sans tout le socle. Le statut « Up » est un contrôle de processus, à compléter par la [description du topic](../l1-ingestion/topic.md).

| Depuis | Adresse configurée | Pourquoi |
| --- | --- | --- |
| Python sur le poste | localhost:19092 | Listener externe publié sur l’hôte. |
| Outil dans le conteneur kafka | localhost:9092 | Listener interne, commande du sujet. |
| Autre service Compose | kafka:9092 | Nom DNS du service dans le réseau Compose. |

## Vérifier et état
**Implémenté non testé dans cette session.** Le 2 décembre, `docker compose ps` échoue car le tube du moteur Docker Desktop Linux n’existe pas, y compris hors du bac à sable. Aucun démarrage ni test Kafka réel n’a donc été effectué. Les preuves historiques sont séparées dans la [synthèse](../synthese.md).

## Erreurs et suite
Responsabilités proposées, titulaires à nommer : ingénierie data R, relecteur technique A, conformité C pour les accès, consommateurs I. Cette vérification doit être refaite sur un moteur disponible.

Démarrer Docker Desktop puis attendre le moteur Linux. Vérifier un port déjà occupé. Ne pas lancer simultanément Kafka et l’alternative Redpanda : ils utilisent le même port externe.

Aucun volume persistant Kafka n’est déclaré dans le Compose actuel : la recréation du conteneur peut faire perdre messages et offsets. Ne pas supprimer le broker pour « réparer » une reprise.

Poursuivre le cadrage avec [l’architecture](architecture.md), puis créer le topic en L1.
