---
title: Du brut au modèle de données
---
## Data Warehouse, Data Lake et Lakehouse
| Approche | Idée | Lecture du cas MAA |
| --- | --- | --- |
| Data Warehouse, entrepôt de données | Données structurées organisées pour l’analyse | Une future table par sinistre permettrait des indicateurs cohérents. |
| Data Lake, lac de données | Conserver des données diverses avec leur provenance | JSONL et CSV bruts permettent de revenir à ce qui a été reçu. |
| Lakehouse | Associer souplesse du lac et gestion fiable des tables analytiques | Le TP adopte une progression en couches et utilise DuckDB localement. |

Ces termes décrivent des choix d’organisation et de capacités. Une base DuckDB avec un schéma nommé Bronze ne prouve pas une plateforme Lakehouse distribuée : le dépôt L1 ne déploie ni stockage objet ni format de tables de lac transactionnel. C’est une mise en pratique locale et pédagogique de la conservation du brut.

## Bronze, Silver et Gold
```mermaid
flowchart TD
 B["Bronze : brut et provenance, L1 réalisé déclaré"] -.-> S["Silver : typage et règles, L2 en cours"]
 S -.-> G["Gold : modèle métier, L2 en cours"]
 G -.-> M["Consommateurs futurs : modèle et indicateurs"]
```
Les flèches pointillées décrivent les transformations prévues. Le nom des couches ne prouve pas qu’elles sont construites ; voir l’avancement déclaré et les gabarits L2.

| Couche | Question | Situation dans ce guide |
| --- | --- | --- |
| Bronze | Qu’a-t-on reçu, d’où et quand ? | Événements textuels, valeurs CSV, positions et empreintes. |
| Silver | Quelles valeurs fiables et quels doublons métier ? | Concept expliqué ; transformations hors périmètre. |
| Gold | Quelle représentation utile aux consommateurs ? | Concept expliqué ; tables et indicateurs hors périmètre. |

Une valeur de montant mal formée dans une déclaration doit rester observable en Bronze. La corriger immédiatement ferait perdre la preuve de ce qui a été envoyé. Un futur traitement pourra produire une valeur typée et un motif de rejet, en conservant la lignée vers le brut.

## Conserver sans rendre tout accessible
La qualité en Bronze porte d’abord sur la complétude, la provenance, la reprise et la lisibilité technique. Elle ne demande pas de rendre toutes les valeurs métier valides à l’ingestion.

Conserver le brut n’autorise pas sa conservation sans limite ni sa diffusion. Accès, durée de conservation et finalité doivent être établis. La minimisation peut porter sur les destinataires, les copies et les usages ; les futures couches ne doivent pas diffuser les identifiants directs sans nécessité.

La table d’événements conserve le texte, pas toutes les métadonnées du message Kafka : clé et en-têtes ne sont pas stockés. Le batch conserve les valeurs des champs CSV et une empreinte de fichier ; il ne stocke pas une copie binaire du CSV. Voir les [schémas réels](../l1-ingestion/consumer.md) et la [gouvernance](gouvernance.md).
