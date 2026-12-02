---
title: Batch, événements et CDC
---
## Choisir selon la source et la fraîcheur utile
Pour MAA, une déclaration peut devoir être disponible sans attendre l’export quotidien. Kafka permet à plusieurs consommateurs de suivre le même journal avec leurs positions propres. Le TP simule ce flux en rejouant un fichier ; ce n’est pas une application de déclaration connectée en continu.

| Mode | Ce qui circule | Exemple MAA | Compromis |
| --- | --- | --- | --- |
| Batch | Ensemble fini, à une cadence décidée | Export des contrats | Simple à reprendre ; fraîcheur limitée par la cadence. |
| Événements Kafka | Messages dans un journal partitionné | Déclarations de sinistres | Découplage et reprise ; broker et offsets à exploiter. |
| CDC avec Debezium | Changements d’une base transactionnelle | Évolutions d’un contrat, si une base source existait | Fraîcheur plus faible possible ; connecteurs, droits et reprise à gérer. |

**CDC** signifie *Change Data Capture*, capture des changements de données. Debezium capte notamment les modifications à partir des mécanismes de journalisation des bases supportées. Dans une architecture fréquente, il fonctionne via Kafka Connect et publie vers Kafka. Kafka transporte et conserve les messages ; Debezium est un composant de capture. Les deux ne se remplacent pas. Voir l’[architecture officielle Debezium](https://debezium.io/documentation/reference/stable/architecture.html).

Ici, seules des sources CSV sont fournies pour les référentiels. Le batch est donc concret et simple. Une exécution quotidienne est une proposition à confronter à la fraîcheur métier ; aucun ordonnanceur ni connecteur CDC n’est implémenté dans L1.

## Le vocabulaire Kafka dans ce dépôt
```mermaid
flowchart TD
 E["Déclarations JSONL"] --> P["Producer : clé id_sinistre"]
 P --> K["Topic : 3 partitions demandées"]
 K --> C["Consumer : offsets par partition"]
 C --> B["Bronze DuckDB"]
 R["Exports CSV"] --> L["Batch Python"]
 L --> B
 S["Base transactionnelle éventuelle"] -.-> D["CDC Debezium : comparaison théorique"]
 D -.-> K
```
Les traits pleins décrivent la voie L1 présente dans le code et déclarée réalisée. Le CDC pointillé est seulement une alternative conceptuelle, sans connecteur ni base transactionnelle dans le TP actuel. Les offsets permettent de reprendre chaque partition sans que Kafka connaisse les règles métier des sinistres.

| Terme | Sens concret |
| --- | --- |
| Message | Une ligne de déclaration publiée, avec clé, valeur et en-têtes. |
| Topic | `maa.sinistres.declares.v1`, le flux nommé. |
| Clé | `id_sinistre`, utilisée pour répartir les messages. |
| Partition | Journal ordonné ; trois sont demandés. |
| Offset | Position dans une partition, pas un identifiant métier global. |
| Groupe | `maa-bronze-v1`, identité de reprise du consommateur. |
| Retard / lag | Écart entre position de fin et position confirmée du groupe. |

Deux groupes peuvent lire indépendamment le même topic. Dans un groupe, une partition est attribuée à un seul membre à un instant donné. Trois partitions n’accélèrent donc pas indéfiniment une équipe de consommateurs. Pour le détail des garanties, voir la [conception Kafka 3.9](https://kafka.apache.org/39/design/design/).

Un sinistre modifié puis complété peut produire plusieurs messages. Leur ordre Kafka est celui de la partition ; il ne corrige pas une date métier incohérente. Lire le [producteur réel](../l1-ingestion/producer.md), puis les [garanties de reprise](fiabilite.md).
