---
title: L9 · Explicabilité, équité et conformité
---
**À venir.** [ethics/explain_and_fairness.py](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/ethics/explain_and_fairness.py) est un TODO ; le rapport et les fiches de gouvernance sont des gabarits. Aucune certification ni qualification réglementaire n’est acquise.

## Quoi, pourquoi et usage MAA
L’explicabilité aide à comprendre un score ; l’équité examine les écarts entre groupes ; la conformité demande une analyse des finalités, risques et garanties. Le but est de pouvoir expliquer, contester et corriger une orientation, avec une supervision humaine réelle.

Les [concepts d’IA responsable](../concepts/ia-responsable.md) distinguent SHAP, Fairlearn, anonymisation et cadre réglementaire. Les protections sont transversales : elles ne commencent pas seulement après le modèle.

## Entrées, traitements et sorties attendus
Entrées : modèle versionné, prédictions, conclusions disponibles et attributs `_audit_*` séparés des features. Traitements et livrables demandés p. 6 du cahier :

| Travail | Résultat attendu, non produit ici |
| --- | --- |
| SHAP global et local | Figure globale et **deux explications locales** reformulées pour un gestionnaire. |
| Fairlearn MetricFrame | Taux de revue, faux positifs et rappel par tranche d’âge, zone et sexe ; effectifs et limites. |
| Atténuation | Au moins une mesure comparée : retrait d’une variable proxy, repondération ou ThresholdOptimizer. |
| Confidentialité | k-anonymat de dim_assure pour plusieurs quasi-identifiants, statistique sous confidentialité différentielle et discussion d’epsilon. |
| Rapport final | 8 à 12 pages selon le livrable final ; AI Act, RGPD article 22, ISO/IEC 42001, responsabilités et recours. |

## Comment préparer le lot ?
Conserver le modèle de référence, un jeu comparable, les groupes d’audit et la provenance des labels. Expliquer un score ne montre pas une causalité et ne révèle pas automatiquement une discrimination. Un faible effectif rend une comparaison de groupes instable : publier des agrégats appropriés, pas des dossiers individuels.

Le fichier `governance/registre_traitement_fraude.md` propose une base légale à justifier, pas une décision juridique approuvée. `governance/qualification_ai_act.md` pose des questions : reprendre l’analyse sur les textes officiels actualisés, sans appliquer automatiquement au cas auto/habitation une catégorie prévue pour un autre usage d’assurance. Aucun calendrier réglementaire n’est figé ici.

## Pourquoi ces méthodes, comment vérifier ?
SHAP rend les contributions du modèle examinables ; Fairlearn organise les comparaisons de groupes et certaines atténuations. Une modification de seuil par groupe n’est pas une recette universelle : documenter admissibilité, utilité et effets sur la charge d’enquête. Le [protocole L9](../verifications/l2-plus.md#l9-ethique) est manuel et reste à adapter aux scripts complétés.

## Risques et articulation
Un proxy est une variable qui reproduit indirectement une information sensible. Retirer sexe et âge des features ne garantit donc pas l’équité. Pseudonymiser ne rend pas les données anonymes ; le k-anonymat ne protège pas de tous les recoupements. La confidentialité différentielle exige une sensibilité et un budget formalisés.

R : ML/data pour les mesures ; A : owner pour l’usage ; C : conformité/DPO et consommateurs ; tous à nommer. L’analyse suit les modèles [L5](l5-modele.md) et les retours [L8](l8-monitoring.md). Terminer par la [synthèse de soutenance](../soutenance.md).
