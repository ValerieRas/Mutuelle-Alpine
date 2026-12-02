---
title: Git, tickets, PR et décisions
---
## Workflow observé
Le dépôt utilise `main` et des branches de travail ; l’historique actualisé comprend les PR #5 et #6 pour L1. La branche `docs` part de `origin/main` au commit `56d009a`. Elle n’existait ni localement ni parmi les références distantes consultées. Aucun merge ni réécriture d’historique n’a été effectué pendant cet audit.

Le fichier local non suivi `docs/validation-l1.md` a été préservé. Les pipelines restent ceux de la branche de base. Aucune configuration d’intégration continue (**CI**) n’est présente dans `.github/workflows` sur cette base ; ne pas annoncer un contrôle automatisé de PR ou une protection de main à partir des seuls tests locaux.

## Dépendances à suivre
```mermaid
flowchart LR
 O["Organisation et environnement"] --> S["Sources disponibles"]
 S --> A["Architecture et succès L0"]
 S --> K["Broker et topic"]
 K --> P["Publication initiale"]
 P --> C["Consommation Bronze"]
 S --> B["Batch référentiels"]
 C --> V["Validation L1 et rejeu"]
 B --> V
 A --> V
```

## Organiser une issue utile
Proposition de titre : `L1 — prouver le rejeu du consommateur`. Décrire le besoin, le fichier concerné, les prérequis, le responsable R, l’approbateur A et les critères observables. Lier les issues préalables, le commit testé et la PR. Joindre seulement agrégats et schémas, sans payload ni capture de données personnelles.

## Faire relire une PR
Avant la revue : lire le diff, vérifier les chemins, exécuter les contrôles du périmètre, puis signaler les limites. Une documentation passe `npm run check` dans `website/`. Une évolution L1 doit aussi passer les tests existants et, pour une garantie de broker, un contrôle réel adapté.

Les [consignes locales](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/AGENTS.md) disent : « Sans validation explicite du livrable concerné, ne pas créer de commit ni effectuer de push. » La version présente reste donc locale pour relecture. Après validation, préparer un commit documentaire ciblé, pousser la branche et créer ou mettre à jour une PR vers main. Ne pas inclure le fichier local préexistant par inadvertance. Ne jamais fusionner ni forcer un push.

La convention ordinaire est `feature/<sujet>` ; le nom exact `docs` est demandé pour cette tâche. Aucun workflow de déploiement n’est ajouté. La compilation produit un site local, sans publication.

## Réunion et décisions
Un point court peut couvrir preuve obtenue, blocage et prochaine action avec un responsable. La revue ne se limite pas à « les tests sont verts » : le relecteur doit expliquer le scénario et ses limites.

Pour une décision, consigner date, question, options, choix, justification, personnes ayant validé et conséquence. Ici : Docusaurus classic demandé, français, blog désactivé, Mermaid, séparation entre `website/docs/` pédagogique et `docs/` livrables. Ce sont des choix de la demande et de l’implémentation, pas une validation collective déjà obtenue.
