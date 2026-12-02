---
title: At-least-once, idempotence et rejeu
---
## Une livraison peut se répéter
**At-least-once**, livraison au moins une fois, accepte qu’un message soit livré de nouveau lors d’une reprise. Dans MAA, DuckDB et Kafka n’ont pas une transaction distribuée commune.

| Moment de panne | État durable | Reprise attendue |
| --- | --- | --- |
| Avant le commit DuckDB | Lot courant absent ou annulé | Relire le lot. |
| Après DuckDB, avant commit Kafka | Lignes présentes, offsets non confirmés | Relire ; conflit de clé ignoré. |
| Commit accepté seulement sur certaines partitions | Lignes présentes, positions Kafka partielles | Relire les partitions non confirmées. |
| Après les deux commits | Lignes et positions présentes | Continuer à la position suivante. |

Confirmer Kafka **avant** l’écriture risquerait une perte : au redémarrage, le groupe pourrait passer au message suivant sans donnée en Bronze. Écrire d’abord rend la répétition possible ; l’idempotence la rend sûre pour une identité stable.

## Ce que déduplique la clé
Le triplet `(source, partition, offset)` déduplique une livraison technique. Un contenu identique à deux offsets différents représente deux messages conservés. Une republication par le producteur crée de nouveaux offsets et reste donc une nouvelle ingestion. Le [code du consommateur](../l1-ingestion/consumer.md) applique cette règle.

En mode fichier, l’identité combine le SHA-256 du fichier et le numéro de ligne. Un fichier inchangé peut être relu ; un fichier modifié est une nouvelle source. Pour les CSV, la version est suivie par référentiel et empreinte. Changer les seules fins de ligne peut donc créer une nouvelle version malgré des valeurs métier identiques.

## Rejouabilité et provenance
Rejouer nécessite une source encore disponible, une identité cohérente et des règles connues. La rétention Kafka borne le rejeu : l’option `--from-beginning` ne restaure pas des messages déjà perdus. La source Kafka actuelle ne distingue pas deux clusters ou deux générations du même topic. Une recréation ne doit pas être assimilée à la continuation de l’ancien historique.

La traçabilité L1 relie une ligne à une source et une position ou version. Elle ne fournit pas encore une traçabilité complète d’un score, qui appartient à la chaîne future.

## KISS et responsabilités du code
**KISS**, *Keep It Simple*, invite à garder une solution simple à expliquer : un script de production, un consommateur, un chargeur CSV et une clé technique explicite. `write_batch` écrit ; `write_kafka_batch` organise écriture puis confirmation ; `load_referentiels` gère les snapshots. Cette séparation rend les tests de panne possibles.

Elle illustre une responsabilité par fonction, proche du principe de responsabilité unique de **SOLID**, ensemble de principes de conception. Cela ne démontre pas l’ensemble de SOLID ni une architecture objet : inutile de plaquer les autres principes sur ces scripts. Vérifier les garanties avec les [tests](../l1-ingestion/validation.md), pas avec une étiquette de conception.
