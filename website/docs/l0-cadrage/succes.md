---
title: L0.6 · Définir le succès et initialiser le journal
---
## Objectif et concept
Définir un résultat métier observable avant de choisir un seuil. Une **métrique** mesure un aspect précis ; une cible doit tenir compte de la capacité humaine, et pas seulement d’un score technique.

## Entrées, traitement et sorties
Entrées : quatre enquêteurs, volume de dossiers, durée des revues et sélection actuelle. Traitement : exprimer ce qui doit progresser, sous quelles contraintes et comment le mesurer. Sorties demandées : environ dix lignes dans `docs/succes.md`, et `docs/USAGE-IA.TXT` initialisé.

Les deux livrables sont [présents](https://github.com/ValerieRas/Mutuelle-Alpine/tree/56d009a/docs). Les dix lignes de [succes.md](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/docs/succes.md) relient capacité, précision, rendement des enquêtes, rappel, faux positifs, délai, stock, bénéfice et écarts entre groupes.

## Réaliser
```powershell
Get-Content docs/succes.md
Get-Item docs/USAGE-IA.TXT
```
Avec le propriétaire métier, mesurer la capacité hebdomadaire :
```text
capacité = somme des heures disponibles des 4 enquêteurs
           / durée moyenne complète d’une enquête
```
Ce calcul suppose une durée comparable entre dossiers ; si les charges diffèrent fortement, estimer des catégories. Tenir compte du stock avant d’orienter de nouveaux dossiers.

La précision est la part de fraudes confirmées parmi les revues clôturées. Le rappel porte ici sur les fraudes connues du jeu évalué ; il ne révèle pas les fraudes des dossiers jamais enquêtés. Un montant suspect n’est pas une économie réalisée.

## Vérifier
**Vérifié** : présence des dix lignes et du journal. **À faire** : mesures, seuils et validations métier. La capacité chiffrée des quatre enquêteurs est inconnue. Ne pas inventer un nombre de revues par jour.

Chaque assistance IA précise objectif, résultat, corrections, contrôles et durées réellement connus. L’auteur et la relecture restent à confirmer lorsqu’ils manquent.

## Risques et suite
Responsabilités proposées, titulaires à nommer : propriétaire métier A/R pour les objectifs, ingénierie data et conformité C, représentants des enquêteurs C. Pour le journal IA, le membre qui fait la demande renseigne les retours humains ; l’assistant trace ses seules actions observées.

Confondre précision et rappel, assimiler une absence de label à un dossier sain ou ignorer le coût des revues fausse le succès. La décision d’indemnisation reste humaine. Prochaine étape : [L1, vue d’ensemble](../l1-ingestion/vue-ensemble.md).
