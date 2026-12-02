---
title: L0.3 · Reconnaître les six sources
---
## Objectif et concept
Identifier la source de chaque traitement. Un **CSV** (valeurs séparées par des virgules) représente une table ; **JSONL** contient un objet JavaScript Object Notation (JSON) par ligne. Le grain compte : un événement reçu n’est pas forcément un sinistre distinct. Les anomalies intentionnelles restent en Bronze.

## Entrées, traitement et sorties
| Fichier dans data/raw | Volume du kit | Rôle et précaution |
| --- | ---: | --- |
| assures.csv | 4 000 | Assurés, données personnelles et anomalies volontaires. |
| contrats.csv | 4 909 | Contrats auto/habitation ; environ 4 900 dans la consigne. |
| prestataires.csv | 120 | Garages et artisans. |
| enquetes.csv | 2 841 | Conclusions des dossiers enquêtés ; biais potentiel de sélection des labels. |
| sinistres_events.jsonl | 12 080 | Événements L1, répétitions et montants mal formés à préserver. |
| sinistres_events_2026_01.jsonl | 800 | Réservé au L8 : ne pas ingérer dans ce parcours. |

Volumes documentés dans `data/raw/LISEZ-MOI.md` et les preuves historiques. Présence des six fichiers contrôlée le 2 décembre ; le test du consommateur vérifie les 12 080 lignes historiques. Les comptages supplémentaires figurent dans la [synthèse](../synthese.md), sans affichage des valeurs individuelles.

Fichiers : [générateur](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/data/generator/generate_data.py), [Makefile](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/Makefile). Traitement L0 : inventaire, pas nettoyage. Sortie : sources disponibles et usages identifiés.

## Réaliser et vérifier
```powershell
Get-ChildItem data/raw | Select-Object Name, Length
```
Les six fichiers doivent être présents et non vides. Ne pas copier leur contenu dans une issue ou dans une conversation IA.

**Seulement si une régénération est nécessaire et les fichiers existants ont été préservés**, la cible du starter est :
```bash
make data
```
Équivalent PowerShell, sans Make :
```powershell
.\.venv\Scripts\python.exe data/generator/generate_data.py --seed 42
```
La graine fixe le tirage aléatoire du générateur. Ces commandes écrivent les données : elles n’ont pas été exécutées pendant l’audit.

## État, risques et suite
Responsabilités proposées, titulaires à nommer : ingénierie data R pour l’inventaire, propriétaire métier A pour le sens des sources, conformité C, consommateurs I.

**Vérifié** pour la présence ; régénération **non exécutée**. Ne pas compter les CSV avec un simple comptage des retours à la ligne : un champ peut contenir du texte multiligne. Une enquête absente signifie « conclusion inconnue », pas « absence de fraude ». Aucun exemple nominatif ne doit être publié, même synthétique.

Avec les sources présentes, passer au [démarrage de Kafka](kafka.md).
