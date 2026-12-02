---
title: L5 — Machine Learning
---
*Lot à venir dans notre parcours.*

## Pourquoi apprendre un score ?
Nous voulons aider les quatre enquêteurs à prioriser leurs revues à partir des informations de la déclaration. Un modèle de **classification supervisée** apprend une relation entre des exemples et leurs conclusions connues. Il produit ici un score utile pour orienter un dossier, pas une preuve de fraude ni une décision d’indemnisation.

Nous allons comparer plusieurs modèles, relier leurs métriques à la capacité humaine et conserver une version reproductible. `ml/train.py` contient encore un TODO : nous décrivons la démarche à construire, pas des performances obtenues.

## Étape 1 — Comparer au moins deux algorithmes {#apprentissage}
Une **feature** est une variable d’entrée ; le **label** est la cible connue. Dans notre projet, les variables proviennent de la déclaration et le label vient de l’enquête. Le jeu **train** sert à apprendre ; le jeu **test** mesure la généralisation sur des exemples dont nous n’utilisons pas les réponses pour ajuster le modèle.

Nous comparerons au moins une régression logistique et un gradient boosting, comme le propose le cahier. La première fournit une base linéaire lisible ; le second peut capter des interactions plus complexes, avec davantage de réglages et d’explications. Nous les comparerons sur le même protocole plutôt que sur deux découpages différents.

Nous prévoyons un découpage temporel argumenté : une information connue après le sinistre ne doit pas servir à prédire ce dossier dans le passé. Cette précaution concerne aussi la similarité calculée en [L6](l6-rag.md#similarite).

```mermaid
flowchart TD
 F["Features validées et labels connus"] -.-> T["Séparation train et test sans fuite"]
 T -.-> A["Régression logistique"]
 T -.-> B["Gradient boosting"]
 A -.-> E["Évaluation comparable et seuil"]
 B -.-> E
 E -.-> M["MLflow : expérience et version"]
```
Ce flux est prévu. Nous lisons les deux branches comme une comparaison contrôlée, pas comme deux services déjà déployés. Sans séparation fiable, le modèle pourrait mémoriser des informations qui ne seraient pas disponibles au moment d’une vraie prédiction.

Depuis la racine, après implémentation de l’entraînement, préparation des features et installation des dépendances :
```powershell
.\.venv\Scripts\python.exe ml/train.py
```
**Cette commande est à adapter au futur contrat du script.** Un retour 0 du TODO actuel ne prouve rien. Nous devrons obtenir les deux évaluations et leur provenance ; une table absente renverra au L2, des labels insuffisants à l’échantillon d’enquête, pas à un modèle de secours inventé.

## Étape 2 — Choisir des métriques et un seuil utiles {#metriques}
La fraude est rare. Prédire systématiquement le circuit standard pourrait produire une forte proportion de réponses correctes tout en ne détectant aucune fraude. Nous examinons donc plusieurs métriques :

| Mesure | Ce que nous calculons | Ce que nous devons interpréter |
| --- | --- | --- |
| Matrice de confusion | Vrais/faux positifs et vrais/faux négatifs | Les erreurs au seuil choisi, sur les labels effectivement connus. |
| Précision | Fraudes confirmées sélectionnées / dossiers sélectionnés labellisés | Rendement des revues dans la population évaluée. |
| Rappel | Fraudes connues sélectionnées / fraudes connues | Ce que nous retrouvons parmi les fraudes observées. |
| F1 | Moyenne harmonique de précision et rappel | Compromis synthétique, sans exprimer tous les coûts métier. |
| PR-AUC | Aire sous la courbe précision-rappel | Compromis sur plusieurs seuils ; convention de calcul à préciser. |
| Taux de revue | Revues renforcées / dossiers scorés | Charge à comparer à la capacité réelle des quatre enquêteurs. |

Par exemple, un dossier orienté en revue puis conclu légitime est un faux positif dans notre évaluation. Nous devons examiner la charge et le délai qu’il représente, pas seulement diminuer un chiffre abstrait. Les objectifs chiffrés restent à valider avec le métier ; aucun seuil ou score n’est déclaré meilleur ici.

## Étape 3 — Suivre les expériences et enregistrer le modèle {#mlflow}
**MLflow** conserve les paramètres, métriques, artefacts et tags de provenance d’une expérience, ou **run**. Un artefact est par exemple le fichier du modèle ou une courbe d’évaluation. Son **Model Registry**, registre des modèles, identifie les versions que nous pourrons servir.

Nous enregistrerons la version retenue avec l’alias `champion`. Cet alias peut changer : chaque prédiction devra donc conserver la version concrète et le contexte des données, pas seulement le mot champion. Sans cela, nous ne pourrions pas expliquer quel modèle a orienté un dossier.

Si nous retenons le serveur MLflow du starter, depuis la racine avec Docker disponible :
```powershell
docker compose --profile ml up -d mlflow
```
La réponse de `http://localhost:5000` indiquera seulement que le serveur est accessible. Pour vérifier le lot, nous chercherons les deux runs comparables, leurs tags de données/code, leurs artefacts et la version derrière l’alias. Une interface vide n’est pas une preuve d’entraînement.

## Étape 4 — Séparer prédiction, audit et connaissance du label {#biais}
Nous exclurons toutes les colonnes `_audit_*` et les identifiants directs des entrées du modèle. La projection `ml_features_sinistres_score` du L2 nous aide à rendre la sélection explicite ; elle ne dispense pas de relire la liste réellement transmise à l’algorithme.

Le label n’existe que pour les dossiers enquêtés. Une absence de conclusion reste inconnue, pas légitime. Notre échantillon peut refléter les habitudes passées des enquêteurs : le modèle pourrait apprendre leur sélection plutôt que toutes les fraudes. Nous documenterons cette limite, la population évaluée et les contrôles complémentaires nécessaires.

Retirer âge, sexe et zone ne supprime pas automatiquement leurs **proxies**, variables qui reflètent indirectement une information sensible. Nous approfondirons cette question en [L9](l9-ethique.md#equite).

## Ce qu’il faut retenir
Nous allons livrer une comparaison, un seuil justifié et une version de modèle retrouvable. Une métrique isolée ne suffit pas à démontrer l’utilité ou l’équité. Le [L6](l6-rag.md) explore ensuite le langage et la recherche documentaire, avant de servir le score en L7.
