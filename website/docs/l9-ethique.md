---
title: L9 — Éthique et conformité
---
*Lot à venir dans notre parcours.*

## Pourquoi terminer par une analyse responsable ?
Nous voulons pouvoir expliquer une orientation, examiner les écarts entre groupes et permettre une contestation. Ces protections traversent tout le projet : elles ne commencent pas seulement lorsque le modèle est prêt. Le L9 les rassemble dans une analyse documentée, sans présenter un score comme une preuve de fraude ni une conformité comme acquise.

```mermaid
flowchart TD
 D["Données et modèle identifiables"] -.-> S["Score et facteurs explicables"]
 S -.-> H["Revue humaine capable de corriger"]
 H -.-> I["Décision d’indemnisation et justification"]
 I -.-> R["Information, contestation et recours"]
 G["Équité et protection des données"] -.-> S
 G -.-> H
```
Ce diagramme décrit la chaîne de garanties que nous devons établir. Une validation humaine de façade ne suffit pas : la personne doit pouvoir examiner le dossier et influer réellement sur la décision. Les pointillés rappellent que les étapes futures ne sont pas présentées comme déployées.

## Étape 1 — Expliquer le modèle avec SHAP
**SHAP**, SHapley Additive exPlanations, attribue aux variables des contributions à la sortie du modèle relativement à un contexte de référence. Une vue **globale** résume ces contributions sur plusieurs exemples ; une vue **locale** décrit une prédiction.

Nous allons produire une importance globale et deux explications locales reformulées pour un gestionnaire. Par exemple, nous pourrons expliquer qu’une variable a augmenté la sortie du modèle dans un cas construit, sans affirmer qu’elle a causé une fraude. Une contribution SHAP n’est ni une causalité démontrée ni une justification suffisante d’un refus.

`ethics/explain_and_fairness.py` reste un TODO. **Commande à adapter après implémentation**, depuis la racine avec modèle versionné et jeu d’évaluation préparés :
```powershell
.\.venv\Scripts\python.exe ethics/explain_and_fairness.py
```
Nous attendrons les figures, la référence utilisée et les deux reformulations. Une figure produite ne prouve pas que son sens métier est correct : nous la relirons avec un consommateur.

## Étape 2 — Comparer les groupes avec Fairlearn {#equite}
Fairlearn `MetricFrame` calcule des métriques par groupe. Nous examinerons taux de revue, faux positifs et rappel par tranche d’âge, zone et sexe, à partir des attributs `_audit_*` conservés séparément des variables prédictives.

Nous rapporterons les effectifs et les conclusions connues. Un groupe peu représenté rend une comparaison instable ; une absence de label n’est pas un dossier légitime. Les écarts doivent être interprétés avec le biais de sélection expliqué en [L5](l5-modele.md#biais).

Un **proxy** reflète indirectement une information sensible. Retirer sexe et âge des features ne garantit donc pas que le modèle ne reconstitue pas certains écarts par d’autres variables. Nous chercherons ces mécanismes plutôt que de déclarer le modèle équitable sur une seule mesure.

## Étape 3 — Mesurer un arbitrage après atténuation
Nous testerons au moins une mesure : retirer une variable proxy, repondérer des exemples ou étudier `ThresholdOptimizer`. Nous comparerons l’effet sur performance, équité et taux de revue sur un jeu comparable.

Un seuil par groupe n’est pas une recette universelle. Son admissibilité et ses effets demandent une analyse avec le métier et la conformité. Une amélioration d’un indicateur peut dégrader un autre groupe ou dépasser la capacité des enquêteurs : nous devons montrer l’arbitrage, pas seulement la meilleure valeur.

## Étape 4 — Minimiser et examiner l’anonymisation {#confidentialite}
La **minimisation** limite collecte, accès, copies et usages à ce qui sert une finalité. La **pseudonymisation** remplace un identifiant et sépare les éléments de rapprochement ; les données restent personnelles. L’**anonymisation** demande une évaluation du risque d’identification et de recoupement : enlever un nom ne suffit pas. Voir les [repères de la CNIL](https://www.cnil.fr/fr/lanonymisation-des-donnees-un-traitement-cle-pour-lopen-data).

Nous allons mesurer le **k-anonymat** de `dim_assure` pour plusieurs jeux de quasi-identifiants. Au moins k lignes doivent partager les mêmes valeurs retenues. Ce résultat dépend du choix de ces champs et ne protège pas de tous les recoupements ou de la divulgation d’un attribut.

Le script prévu `ethics/anonymisation_k.py` est absent. **Commande à adapter après implémentation**, depuis la racine avec les agrégats autorisés :
```powershell
.\.venv\Scripts\python.exe ethics/anonymisation_k.py
```
Nous attendrons des mesures pour plusieurs choix de quasi-identifiants, pas une déclaration générale « ces données sont anonymes ».

Nous publierons également une statistique sous **confidentialité différentielle**, qui borne l’effet de la présence d’un individu sur une sortie aléatoire. Nous devrons formaliser la sensibilité, le mécanisme et le budget epsilon. À mécanisme comparable, un epsilon plus petit protège davantage avec un coût possible en utilité. Nous justifierons ce compromis sans publier de lignes individuelles.

## Étape 5 — Argumenter le cadre et les responsabilités {#cadre}
Le **RGPD**, Règlement général sur la protection des données, demande d’examiner finalité, base légale, minimisation, droits et sécurité. Son article 22 encadre certaines décisions exclusivement automatisées ayant un effet juridique ou significatif. Nous devons démontrer le rôle réel de l’humain, pas seulement l’ajouter sur un dessin. La [CNIL explique ces distinctions](https://www.cnil.fr/fr/profilage-et-decision-entierement-automatisee).

L’**AI Act**, règlement européen sur l’IA, demande une qualification selon l’usage et les rôles. Nous ne devons pas assimiler automatiquement notre fraude auto/habitation à une catégorie prévue pour un autre usage d’assurance. Le fichier `governance/qualification_ai_act.md` pose des questions : nous les reprendrons avec la version officielle à date, sans figer ici une qualification ou un calendrier non vérifié.

**ISO/IEC 42001** est une norme de système de management de l’IA. Nous relierons les risques du projet aux contrôles pertinents du texte normatif ; une table de correspondance dans un rapport ne constitue pas une certification.

Nous utiliserons `ethics/rapport_ethique_TEMPLATE.md` pour le rapport final attendu de 8 à 12 pages, en reliant explications, équité, confidentialité, responsabilités et voies de recours. Le registre de traitement reste à compléter et à justifier ; les hypothèses du gabarit ne sont pas des décisions juridiques approuvées. Le succès de cette étape se vérifie par la revue des preuves et de l’argumentation, pas par le retour 0 d’un script.

## Ce qu’il faut retenir
Nous cherchons à rendre notre système compréhensible, contestable et gouverné. Une explication n’est pas une preuve de fraude, une pseudonymisation n’est pas une anonymisation et une métrique d’équité ne remplace pas l’analyse de l’usage.
