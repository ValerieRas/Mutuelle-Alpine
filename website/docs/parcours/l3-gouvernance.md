---
title: L3 · Catalogue, lignée et contrats
---
**À venir.** Des gabarits existent, aucune gouvernance effective ni lignée complète n’est validée dans cette relance.

## Quoi, pourquoi et usage MAA
Un catalogue décrit les jeux de données et leurs responsables. La lignée explique d’où vient une table. Un contrat précise ce qu’un consommateur peut attendre : schéma, qualité et fraîcheur. Pour MAA, cela permet de retrouver quel export et quelle transformation ont influencé une donnée utilisée au scoring.

**Owner** : responsable de la finalité et des décisions sur le dataset. **Steward** : responsable de la définition et de la qualité au quotidien. Les directions nommées dans le starter décrivent le cas fictif ; ce ne sont pas des personnes de l’équipe réellement affectées. Voir [gouvernance et Data Mesh](../concepts/gouvernance.md).

## Mécanisme cible
Entrées : métadonnées des sources, modèles dbt, événements d’exécution Python. Traitement : catalogue « as code », émission OpenLineage, visualisation Marquez et contrôle des contrats. Sorties : inventaire, graphe et politique de changement.

```mermaid
flowchart TD
 K["Topic Kafka"] -.-> B["Bronze"]
 B -.-> D["Transformations dbt"]
 D -.-> M["Features et modèle"]
 K -.-> L["OpenLineage : événements de lignée prévus"]
 D -.-> L
 M -.-> L
 L -.-> V["Marquez : graphe consultable prévu"]
```
Le dessin décrit la lignée souhaitée ; une capture de Marquez devra prouver les liens réellement émis. dbt seul connaît ses modèles, pas automatiquement tous les traitements Python ou versions de modèles.

## Mettre en place ensuite
- Compléter [governance/catalogue.yml](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/governance/catalogue.yml) : actuellement `datasets: []`. Documenter finalité, owner, steward, classification, données personnelles, accès, base légale et conservation.
- Dans les métadonnées consultées, **C2**, interne, est porté par contrats/prestataires ; **C3**, confidentiel, par événements ; **C4**, personnel direct ou soupçons, par assurés/enquêtes. **C1** n’y est pas défini : proposer « public » demande une validation, sans inventer un dataset déjà classé ainsi. Faire préciser les règles communes.
- Le Compose contient un profil `lineage` pour Marquez. `governance/lineage_emit.py` est absent : son émission reste à écrire lors du lot.
- Prévoir `governance/data_contract_fct_sinistres.yaml`, absent, inspiré de l’**ODCS**, Open Data Contract Standard. Définir schéma, règles, **SLA**, engagement de service sur la fraîcheur, et gestion des ruptures. Activer le contrat dbt sur le modèle Gold à créer.

## Choix et vérification prévue
Le catalogue YAML est léger et relisible dans une PR ; une plateforme de catalogue ajouterait recherche et workflows, avec un coût d’exploitation supérieur. OpenLineage est le format d’événements ; Marquez en est le service de consultation dans ce TP.

Suivre les [procédures L3](../verifications/l2-plus.md#l3-catalogue). Le cahier p. 4–5 exige une rupture volontaire de colonne qui fasse échouer `dbt build`, dans une branche d’essai, avec preuve. Un contrat de schéma ne prouve ni l’exactitude métier ni la conformité juridique.

## Risques, responsabilités et suite
Un nom de responsable dans YAML ne garantit pas une habilitation réelle. Ne pas reproduire de données personnelles dans une capture de lignée. Valider rétention et minimisation dans les fiches existantes, puis la [RACI proposée](../organisation/responsabilites.md). R : data engineer/steward ; A : owner ; C : conformité, ML engineer et consommateurs, à nommer.

L3 dépend des modèles [L2](l2-modelisation.md) et fournit les engagements vérifiés en [L4](l4-qualite.md).
