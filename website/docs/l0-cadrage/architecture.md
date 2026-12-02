---
title: L0.5 · Expliquer l’architecture
---
## Objectif et concept
Dessiner flux, couches, outils et consommateurs pour donner une vision commune. Une **architecture cible** décrit ce que l’on veut construire ; elle ne prouve pas le fonctionnement de chaque composant.

## Entrées, traitement et sorties
Entrées : besoin métier, sources et composants. Traitement : relier les deux voies d’ingestion à la couche brute et à ses futurs consommateurs. Sortie attendue : `docs/architecture.md` ou image. Le dépôt possède déjà [docs/architecture.md](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/docs/architecture.md), conservé à son emplacement.

```mermaid
flowchart TD
  J["JSONL historique"] --> P["ingestion/producer.py"]
  P --> K["Kafka : maa.sinistres.declares.v1"]
  K --> C["ingestion/consumer_to_lake.py"]
  J -->|"--from-file, base distincte"| C
  R["4 CSV de référence"] --> B["ingestion/load_referentiels.py"]
  C --> D["DuckDB : bronze.sinistres_events"]
  B --> E["DuckDB : bronze.assures, contrats, prestataires, enquetes"]
  B --> T["bronze.ingestion_batches"]
  D -.-> F["Futurs consommateurs analytiques : hors L0/L1"]
  E -.-> F
  F -.-> H["Gestionnaires et 4 enquêteurs : décision humaine"]
```

Les deux voies d’événements sont des alternatives de validation. Les exécuter dans la même base cumule leurs sources. Les référentiels donnent ensuite le contexte d’un dossier ; ils ne changent pas le payload reçu.

## Réaliser et vérifier
Relire le livrable existant avec le schéma L0/L1 ci-dessus. Pour le situer :
```powershell
Get-Item docs/architecture.md
```
Vérifier quatre critères : flux identifiables, couches nommées, outils reliés, consommateurs présents. Dans le livrable cible complet, Silver, Gold et le modèle décrivent une suite ; leur présence sur un dessin ne prouve pas leur exécution.

## État, risques et suite
Responsabilités proposées, titulaires à nommer : ingénierie data R pour le schéma, propriétaire métier A pour le sens des flux, conformité et consommateurs C avant validation.

**Vérifié** : livrable présent et chemins cohérents avec le code. Schéma du site limité à l’ingestion ; aucune transformation ultérieure ajoutée. Le risque courant est de présenter la cible comme une chaîne exécutée. Joindre des preuves distinctes pour les traitements.

La [définition du succès](succes.md) précise pourquoi cette architecture est utile.
