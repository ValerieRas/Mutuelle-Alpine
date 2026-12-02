---
title: Qualité, tests et revue locale
---
## Plusieurs questions, plusieurs preuves
| Dimension | Question MAA | Contrôle envisagé |
| --- | --- | --- |
| Validité | Le type de sinistre fait-il partie des valeurs autorisées ? | accepted_values ou règle d’entrée. |
| Complétude | La clé nécessaire est-elle renseignée ? | not_null ; ne pas confondre absence autorisée et oubli. |
| Unicité | Un sinistre est-il représenté une fois au grain Gold ? | unique et contrôle des jointures. |
| Cohérence | Le contrat référencé existe-t-il ? | relationships et règle temporelle adaptée. |
| Fraîcheur | La donnée est-elle arrivée dans le délai convenu ? | Comparaison d’horodatage au SLA validé. |

Un test logiciel simule par exemple un commit refusé ; un test de données demande si les tables satisfont les règles. Aucun des deux ne remplace l’autre. En Bronze, préserver les anomalies du kit reste attendu : le contrat doit définir ce qui est accepté brut et ce qui empêche le traitement, sans nettoyer silencieusement les fichiers.

## dbt et Great Expectations
Un test **générique** applique une règle réutilisable à une colonne. Un test **singulier** décrit une règle métier en SQL et renvoie les lignes qui la violent. `severity: warn` signale un avertissement ; une règle critique doit avoir une politique de blocage explicite.

Great Expectations (GX) vérifie la donnée à une frontière, comme l’entrée Bronze. dbt contrôle le modèle produit et ses relations. En combinant les deux, l’équipe peut distinguer un défaut de source d’une transformation qui casse le grain. Voir le [lot L4](../parcours/l4-qualite.md) pour les exigences chiffrées et les [commandes prévues](../verifications/l2-plus.md#l4-qualite).

## CI/CD et rôle du LLM
L’intégration continue (**CI**) relance les contrôles sur chaque PR. La livraison ou le déploiement continu (**CD**) concerne une étape supplémentaire ; un site qui compile n’est pas automatiquement publié. Aucun workflow CI/CD n’est ajouté dans cette mission documentaire.

Un LLM local, servi par Ollama, peut commenter le diff. Il prédit une réponse plausible, avec risque d’**hallucination**, affirmation sans appui. Évaluer le relecteur sur les six défauts construits du TP et relever aussi les faux positifs. Une « bonne explication » du LLM ne prouve pas qu’un test passerait.

Entrées : diff autorisé et données de test construites ; sortie : avis à relire et résultats observables. Ne pas copier de données personnelles dans le prompt. Le journal `docs/USAGE-IA.TXT` conserve demande, correction et décision humaine ; il ne doit pas inventer un refus pour remplir un quota.

Sources : [tests dbt](https://docs.getdbt.com/docs/build/data-tests), [documentation GX](https://docs.greatexpectations.io/docs/), [GitHub Actions](https://docs.github.com/fr/actions).
