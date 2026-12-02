# Passation à distance — Parcours pédagogique du TP

Valérie a demandé cette refonte et confirmé le travail à distance. Branche : `docs`. Base : `2442edf`. Les changements sont locaux, sans nouveau commit, push ni PR pour cette relance.

## Ce que les autres membres peuvent reprendre

Le site comporte une vue d’ensemble, une page par lot et un glossaire. Le menu est plat. Les concepts et commandes sont dans le lot où ils servent ; Git est en L0, RACI en L3 et les tests à proximité des traitements. L’accueil ne contient plus de tableau d’avancement. Les informations de maintenance sont dans website/README.md.

Les sources métier L2 ont été relues : les modèles et les preuves versionnées sont présents, contrairement à ce que disaient les pages devenues obsolètes. Les objectifs chiffrés restent distincts des nouvelles vérifications, puisque rien n’a été exécuté pendant cette refonte. Les données, scripts Python, modèles dbt et services restent inchangés.

## Ce qu’il faut relire

1. La progression et le ton « nous » dans website/docs/introduction.md et les pages l0 à l9.
2. Le L1 réuni en une page : clé réelle, ordre commit/écriture, plan B, snapshots et limites du rejeu.
3. Le L2 : critère de classement réel, dernier export, grain, quarantaine, variables et audit.
4. Les lots futurs : étapes du cahier séparées, commandes absentes/TODO signalées, pas de résultat inventé.
5. Le glossaire et les ancres ; les anciens favoris de sous-pages devront être actualisés.

Le détail des correspondances entre anciens contenus et nouvelles pages se trouve dans docs/refonte-editoriale-site.md. Aucun livrable officiel n’est déplacé. Le journal conserve les deux historiques précédemment séparés par des marqueurs de conflit ; la renumérotation est tracée.

## Vérification manuelle du site

Prérequis : Node.js 24 LTS recommandé (minimum déjà déclaré 22.12) et dépendances présentes. Depuis website/ :

```powershell
npm.cmd run check
npm.cmd start
```

Attendu : contrôles et compilation sans erreur, puis site local sur le port 3000. Ouvrir la vue d’ensemble et les onze pages de lot/bonus, vérifier le menu plat, les sommaires, les liens et les schémas. Tester aussi le survol Mermaid et une largeur mobile. Un build réussi ne prouve pas l’absence d’erreur d’interaction.

Ces commandes restent à lancer par l’équipe. Aucun test, build, serveur, pipeline ou Docker n’a été exécuté pour cette passation. Pour un clone sans dépendances, la procédure technique reste dans website/README.md.

## Message prêt à copier dans Teams

> J’ai préparé une refonte du parcours du TP sur la branche docs, avec des changements locaux à relire et sans nouvelle PR pour cette relance. Nous avons maintenant un menu plat et une page par lot, avec les explications et commandes intégrées. Merci de relire surtout L1/L2 et de vérifier le rendu après lancement manuel des commandes de la fiche docs/suivi/suivi-equipe-documentation.md. Les pipelines et données n’ont pas changé. Nous pourrons partager la refonte après la relecture et l’autorisation de publication.

## Prompt de reprise

> Lis AGENTS.md, README.md, docs/refonte-editoriale-site.md et cette fiche. Nous travaillons à distance. Sur la branche docs, relis les modifications éditoriales et les liens sans lancer de test, build, serveur ou pipeline sauf demande explicite nouvelle. Le site doit rester centré sur le TP, avec une page par lot et des commandes expliquées au bon endroit. Ne modifie pas les données ni le code métier. Complète le même usage du journal avec les retours, durées et corrections réellement communiqués.
