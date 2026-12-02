---
title: L0.1 · Organiser le dépôt et l’équipe
---
## Objectif et concept
Partager un point de départ pour que chacun puisse reprendre le travail. Git conserve des versions ; une **pull request (PR)** propose une modification à relire avant intégration. Pour MAA, cette revue évite qu’un changement de provenance passe sans explication.

## Entrées, traitement et sorties
| Entrées | Traitement | Sorties |
| --- | --- | --- |
| Starter, dépôt, consignes du cours | Examiner historique, branches et règles | Base commune, tâches attribuées, PR obligatoire sur main à vérifier |

Fichiers : [README.md](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/README.md), [AGENTS.md](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/AGENTS.md), [CONTEXTE.md](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/CONTEXTE.md), `docs/USAGE-IA.TXT`.

## Réaliser
Depuis la racine, sans changer les fichiers :
```powershell
git status --short --branch
git remote -v
git branch -a
git log -6 --oneline
```
`status` repère le travail à préserver ; `remote` identifie le dépôt partagé ; `log` montre les versions intégrées. Ne pas déduire une protection de branche de la seule présence de PR.

Dans GitHub, le propriétaire du dépôt vérifie les règles de `main` : PR obligatoire et revue adaptée au travail à trois. Joindre à une issue la preuve de configuration, sans paramètres confidentiels. L’audit n’a ni consulté ni modifié ces réglages.

## Vérifier et attribuer
**Vérifié** : consignes présentes, Git et trois membres nommés dans le README. **Inconnu** : protection effective de main, origine exacte de tous les éléments du starter et affectation des lots. Les contributions visibles ne prouvent pas les responsabilités actuelles. Compléter la [matrice RACI](../organisation/responsabilites.md), puis obtenir une validation d’équipe.

## Risques et suite
Responsabilités proposées, titulaires à nommer : R, référent Git de l’équipe ; A, propriétaire du dépôt ; C, les trois membres ; I, les relecteurs. Cette proposition ne prouve aucune affectation ni habilitation GitHub.

Ne jamais écraser des modifications locales pour changer de branche. Un dépôt cloné ne contient pas les messages du broker d’un autre poste. Une règle de PR décrite dans un document ne configure pas GitHub.

La branche `docs` est une exception explicitement demandée ici à la convention locale `feature/<sujet>`. La règle locale sur la validation avant commit reste applicable. Prochaine étape : [environnement Python](environnement.md).
