---
title: L2 · Modélisation analytique
---
**En cours — déclaration de l’équipe.** Sur cette branche, `stg_sinistres.sql` est un gabarit `select 1 as todo`. Les objectifs suivants ne sont pas des résultats obtenus.

## Qu’est-ce que c’est, et pourquoi ?
La modélisation transforme le brut en tables dont le sens et le grain sont explicites. Un enquêteur doit comparer des sinistres, pas compter deux fois une déclaration rejouée. **dbt Core**, *data build tool*, organise les transformations en Structured Query Language (**SQL**) et leurs dépendances. Les [concepts de dbt et du modèle en étoile](../concepts/modelisation-dbt.md) expliquent les mécanismes.

## Comment la cible fonctionne
Entrées : événements et snapshots Bronze. Traitements : parser le JSON, typer, normaliser, dédupliquer au bon grain, marquer les rejets et joindre les référentiels. Sorties demandées : modèles Silver, fait et dimensions Gold, quarantaine, variables du modèle.

```mermaid
flowchart TD
 B["Bronze : événements et versions CSV"] -.-> S["Silver prévu : typage, normalisation, déduplication"]
 S -.-> F["Gold prévu : fct_sinistres"]
 S -.-> Q["Quarantaine prévue : sinistres_rejets"]
 F -.-> A["dim_assure"]
 F -.-> C["dim_contrat"]
 F -.-> P["dim_prestataire"]
 F -.-> D["dim_date"]
 F -.-> M["ml_features_sinistres"]
```
Ce schéma décrit le modèle cible, pas une lignée exécutée. Le fait a pour grain **un sinistre valide**. Les flèches vers les dimensions représentent des relations, pas un déplacement des données.

## Réaliser ensuite, sans l’implémenter ici
1. Compléter les sources et métadonnées owner, steward, sensibilite dans `_sources.yml`.
2. Construire `stg_sinistres`, `stg_assures`, `stg_contrats`, `stg_prestataires`, `stg_enquetes`. Corriger par exemple un montant textuel à virgule dans Silver, tout en gardant Bronze intact ; normaliser le type et motiver les rejets.
3. Créer le fait, les quatre dimensions et la table de rejets. Sélectionner un snapshot cohérent avant les jointures.
4. Construire `ml.ml_features_sinistres` ; conserver les `_audit_*` pour l’audit et les exclure du choix des variables prédictives.
5. Ajouter des tests de clés, références et grain, puis produire la documentation dbt.

Code présent : [staging](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/dbt/maa/models/staging/stg_sinistres.sql), `dbt/maa/profiles.yml`, `dbt_project.yml`, macros de schéma et pseudonymisation. Les modèles marts/features attendus sont absents sur cette base.

## Choix, validation et résultat attendu
dbt rend les dépendances SQL et tests lisibles ; un script SQL isolé serait plus simple au début, mais rendrait leur suivi manuel. Ne pas ajouter des Common Table Expressions (**CTE**, sous-requêtes nommées) sans besoin : KISS consiste ici à supprimer une étape inutile après avoir prouvé que le grain ne change pas. Ne pas prétendre avoir effectué cette simplification aujourd’hui.

Les [commandes manuelles L2](../verifications/l2-plus.md#l2-modelisation) décrivent `dbt build` puis `dbt docs generate`. Cibles du cahier p. 4 : **11 883 valides et 117 rejets**. Leur somme vaut 12 000 sinistres, distincte des 12 080 événements d’entrée ; c’est la cible du kit après déduplication, pas une autorisation à supprimer 80 lignes arbitrairement.

## Risques et liens
Une jointure sur l’assuré plutôt que sur le contrat peut multiplier les faits (**fan-out**). Tester une ligne par sinistre après chaque jointure. Aucun nom, email, téléphone ou IBAN ne doit arriver en Gold/ML. Un sel de pseudonymisation de production reste hors Git ; le repli de développement du gabarit ne constitue pas un secret opérationnel sûr.

R proposé : ingénierie data ; A : relecteur technique ; C : métier et conformité ; titulaires à nommer. L2 dépend de [L1](../l1-ingestion/vue-ensemble.md), prépare [L3](l3-gouvernance.md) et les [features L5](l5-modele.md).
