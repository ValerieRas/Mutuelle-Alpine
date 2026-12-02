---
title: IA responsable, équité et protection
---
## Expliquer et comparer
**SHAP** attribue aux variables des contributions à la sortie du modèle relativement à un contexte de référence. Une vue globale résume des contributions ; une vue locale décrit une prédiction. Ce n’est ni une causalité démontrée ni une preuve de fraude. MAA doit pouvoir reformuler deux cas pour un gestionnaire, sans publier un dossier individuel dans ce site.

**Fairlearn MetricFrame** calcule des métriques par groupe. Comparer taux de revue, faux positifs et rappel avec les effectifs et les conclusions connues. Un **proxy** reproduit indirectement une information sensible : exclure les attributs `_audit_*` de l’entraînement ne suffit pas à exclure tout biais.

Une atténuation modifie variables, pondérations ou règle de décision. `ThresholdOptimizer` est une possibilité du TP, pas une recommandation automatique de seuils différenciés : analyser l’usage, l’admissibilité et le compromis performance/équité avec les responsables compétents. La [procédure L9](../verifications/l2-plus.md#l9-ethique) précise les preuves à produire.

## Protéger les données
| Notion | Définition | Limite concrète |
| --- | --- | --- |
| Minimisation | Limiter collecte, accès, copies et usages à la finalité | « Tout garder au cas où » n’est pas une justification. |
| Pseudonymisation | Remplacer un identifiant et séparer les éléments de rapprochement | Les données restent personnelles et peuvent être rapprochées. |
| Anonymisation | Réduire suffisamment les possibilités d’identifier une personne, selon un risque évalué | Enlever le nom ne suffit pas ; recoupements possibles. |
| k-anonymat | Au moins k lignes partagent les mêmes quasi-identifiants retenus | Dépend du jeu choisi et ne garantit pas la confidentialité de tous les attributs. |
| Confidentialité différentielle | Borner l’effet de la présence d’un individu sur une sortie aléatoire | Exige sensibilité, mécanisme et budget epsilon ; plus petit epsilon protège davantage à mécanisme comparable, avec perte d’utilité possible. |

Voir la [CNIL sur l’anonymisation](https://www.cnil.fr/fr/lanonymisation-des-donnees-un-traitement-cle-pour-lopen-data). L1 conserve le brut ; les couches et journaux futurs doivent limiter sa diffusion. Le sel n’est jamais présenté dans le site comme un identifiant opérationnel.

## Cadre réglementaire à analyser, pas à présumer
Le **RGPD**, Règlement général sur la protection des données, demande d’examiner finalité, base légale, minimisation, droits et sécurité. Son article 22 encadre certaines décisions exclusivement automatisées ayant un effet juridique ou significatif. Une intervention humaine de façade ne résout pas la question ; le contrôle doit pouvoir influencer la décision. Voir les [explications de la CNIL](https://www.cnil.fr/fr/profilage-et-decision-entierement-automatisee).

L’**AI Act**, règlement européen sur l’IA, demande une qualification selon l’usage et les rôles. Ne pas confondre détection de fraude auto/habitation et autres usages d’assurance. Le gabarit du dépôt contient des hypothèses à examiner ; il n’établit ni qualification finale ni calendrier applicable. Vérifier la version consolidée et l’analyse du contexte avec la conformité, à partir du [texte officiel](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/fra).

**ISO/IEC 42001** est une norme de système de management de l’IA. Une correspondance risques/contrôles dans le rapport organise la démarche ; elle ne constitue pas une certification. La fiche de la [norme ISO](https://www.iso.org/standard/42001) donne son champ, sans fournir gratuitement le texte normatif complet.

Entrées : preuves de données, modèle et usage. Sorties : mesures, limites, responsabilités et recours documentés. Le [lot L9](../parcours/l9-ethique.md) relie ces notions au rapport attendu. Les recommandations de ce manuel sont pédagogiques ; aucune conformité du système MAA n’est certifiée ici.
