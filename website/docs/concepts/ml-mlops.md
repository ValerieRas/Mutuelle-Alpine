---
title: Apprentissage supervisé et MLOps
---
## Apprendre sur quoi ?
L’apprentissage supervisé utilise des exemples dont la conclusion est connue. La **classification** attribue une classe ou un score associé. Une **feature** est une variable d’entrée ; le **label** est la cible ; le **train** sert à apprendre et le **test** à évaluer une généralisation sans réapprentissage sur ses réponses.

Dans MAA, seuls les dossiers enquêtés ont un label. Les autres ne sont pas des exemples négatifs. Le choix historique des enquêteurs peut biaiser l’échantillon d’apprentissage. Documenter la population évaluée et la date de connaissance de chaque variable.

## Comparer deux familles
La régression logistique associe une combinaison linéaire de variables à un score. Le gradient boosting construit successivement des modèles, souvent des arbres, pour améliorer une prédiction. Le premier fournit un point de comparaison simple ; le second peut capter des interactions, mais demande davantage de réglages et d’explications.

Le [lot L5](../parcours/l5-modele.md) exige au moins deux algorithmes. Ils restent à implémenter dans ce dépôt. Aucun n’est déclaré meilleur a priori.

## Lire les métriques
| Mesure | Définition | Utilité et limite MAA |
| --- | --- | --- |
| Matrice de confusion | Comptes vrais/faux positifs et vrais/faux négatifs | Dépend du seuil et des conclusions effectivement connues. |
| Précision | Vrais positifs / dossiers prédits positifs | Rendement des revues sur la population évaluée. |
| Rappel | Vrais positifs / positifs connus | Fraudes connues retrouvées ; pas toutes les fraudes cachées. |
| F1 | Moyenne harmonique de précision et rappel | Résumé utile, sans traduire à lui seul les coûts métier. |
| PR-AUC | Aire sous la courbe précision-rappel | Observe le compromis sur plusieurs seuils, utile en classe rare ; préciser la convention de calcul. |
| Taux de revue | Dossiers orientés en revue / dossiers scorés | À relier à la capacité réelle des quatre enquêteurs. |

Si une classe est rare, prédire toujours « standard » peut afficher une forte proportion de réponses correctes sans aider à trouver les fraudes. Choisir le seuil à partir de la capacité, du stock et des coûts, pas seulement d’un maximum de F1.

## MLOps : retrouver et servir une version
MLflow suit les paramètres, métriques, artefacts et tags de provenance d’une expérience (**run**). Le registre identifie les versions des modèles ; `champion` est un alias pour la version retenue. Un alias peut changer : chaque prédiction doit tracer une version concrète et le contexte des données.

Entrée : features validées ; sortie : modèle évalué, métriques et provenance. Le suivi d’expériences n’assure pas à lui seul la qualité des labels ou l’absence de fuite. Le [protocole L5](../verifications/l2-plus.md#l5-modele) décrit la preuve manuelle future. La promotion, le shadow et le canary se prolongent en [L8](../parcours/l8-monitoring.md).

Sources : [évaluation scikit-learn](https://scikit-learn.org/stable/modules/model_evaluation.html), [MLflow](https://mlflow.org/docs/latest/ml/).
