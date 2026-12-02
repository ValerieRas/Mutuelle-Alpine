# Relance du manuel MAA et correction Mermaid

Demande de Valérie, 2 décembre 2026. Branche exclusive : `docs`. Les durées de relecture et le gain/perte restent à renseigner. Aucun test, build, serveur, commande Docker/Kafka/dbt ou pipeline n’a été lancé pendant cette relance.

## Sauvegarde et périmètre

Le commit signé **9e000ac**, `docs: sauvegarde de la version actuelle du site Docusaurus`, conserve les 39 fichiers pertinents de la première intervention avant toute amélioration. La signature nécessitait l’accès autorisé au poste hors bac à sable ; elle n’a pas été désactivée. Le fichier préexistant non suivi `docs/validation-l1.md` est volontairement exclu, car il appartient à une autre tâche.

La demande autorise un second commit local pour les améliorations. Sa référence exacte est visible dans `git log` et sera fournie dans la réponse de livraison. Aucun push, PR, merge, déploiement ou changement de main n’est autorisé par cette relance.

## Erreur et correction proposée

La pile de Valérie pointe vers `tooltipElem.transition()` dans les infobulles Mermaid. L’inspection montre que le paquet installé `d3` déclare ses réexports sans effets de bord, tandis que `d3-transition` enregistre `transition` sur le prototype de `d3-selection`. Le mécanisme est documenté par le [code officiel D3](https://raw.githubusercontent.com/d3/d3-transition/main/src/selection/index.js). Cela fournit un diagnostic cohérent avec un enregistrement absent du bundle ; le navigateur n’a pas été utilisé pour le confirmer.

Changements ciblés :

- `website/src/client/mermaid-transitions.js` importe directement `d3-transition`.
- `website/docusaurus.config.js` charge ce module via `clientModules`, avant utilisation des diagrammes.
- `website/package.json` et la racine du lockfile déclarent la version **3.0.2**, déjà résolue dans l’arbre. Aucune autre version ni intégrité de paquet n’est modifiée, aucun node_modules n’est édité et aucune installation npm n’est exécutée.
- `website/scripts/check-content.mjs` normalise CRLF/LF avant lecture de la frontmatter. C’est une correction statique du contrôleur documentaire ; il n’a pas été lancé.

L’efficacité de ces corrections reste **à vérifier manuellement**. Le protocole de survol mouseover/mouseout figure dans `website/docs/verifications/site.md`, y compris sur le build optimisé. Les réussites de compilation antérieures ne valident pas ce correctif.

## Cahier et avancement

Les sept pages de `03_cahier_TP_fil_rouge.pdf`, fourni depuis Downloads, ont été extraites et lues. Le lecteur pypdf manquant a été installé uniquement dans le dossier temporaire ignoré `website/.validation-pdf`, sans modifier le venv du projet. Une première extraction ne pouvait pas imprimer certains caractères en CP1252 ; la sortie UTF-8 a permis la lecture. Aucun contenu de données personnelles du TP n’a été envoyé à un service externe.

Les consignes du PDF sont traitées comme références du cours, pas comme autorisation d’exécuter ses commandes. La demande actuelle de Valérie interdit les validations exécutables. Les seuils et livrables sont confrontés aux fichiers réellement présents, avec les gabarits et absences signalés.

Avancement déclaré, indépendant des preuves : **L0 réalisé, L1 réalisé, L2 en cours, L3–L9 à venir, Dagster optionnel/non commencé**. Sur docs, L2 reste un gabarit ; cela n’infirme pas un travail annoncé sur une autre branche non inspectée. Aucun lot métier n’a été implémenté par cette relance.

## Architecture documentaire et fichiers

**46 pages Markdown, 16 blocs Mermaid**, d’après l’inventaire textuel, pas un rendu testé. Les 23 pages initiales sont préservées et enrichies ; 23 pages ajoutent le parcours complet, les concepts et procédures.

```text
website/docs/
  introduction.md, architecture-globale.md, avancement.md, glossaire.md
  l0-cadrage/          6 étapes existantes
  l1-ingestion/        7 étapes existantes
  parcours/           L2 à L9 et bonus Dagster
  concepts/           11 pages : outils, stockage, ingestion, fiabilité,
                      dbt, gouvernance, qualité, ML/MLOps, RAG,
                      observabilité, IA responsable
  organisation/       responsabilités/RACI, Git, réunions/décisions
  verifications/      site, L0/L1, L2 et suivants
  synthese.md         preuves historiques L0/L1
  soutenance.md, sources.md
```

`sidebars.js` reflète cette structure avec sections repliables. Les ancres des procédures futures sont explicites, sans dépendre de la normalisation des accents. L’accueil devient un index de manuel, sans grille de cartes ni panneau marketing. Fond clair par défaut, accent vert unique, marges et largeur de lecture, tableaux défilants et styles de diagrammes adaptatifs. L’aspect responsive et l’accessibilité restent à examiner dans un navigateur.

Les pages futures expliquent définition, utilité MAA, entrées/traitements/sorties, alternatives, fichiers, étapes, résultats attendus, risques, responsabilités proposées et liens vers les commandes. Les objectifs chiffrés proviennent du cahier : cibles L2 11 883/117, trois tests singuliers dont un warn en L4, deux algorithmes L5, dix questions L6, au moins quatre tests API, trois alertes dont une métier, deux explications SHAP locales et une atténuation L9. Aucune de ces cibles futures n’est annoncée atteinte.

## Contrôle statique et limites

Lecture de README, AGENTS, contexte, configuration, sidebar, Markdown, imports, CSS, manifeste et lockfile. Lecture des scripts/gabarits métier et de leurs absences ; vérification du chemin de résolution des modules clients dans les sources Docusaurus installées. Relecture des chemins et des liens relatifs/ancres dans les fichiers, sans exécuter les contrôleurs. L’inventaire du menu et des pages est une inspection, pas une preuve de compilation.

Inspection finale : `git diff --cached --check` ne rapporte aucune erreur d’espacement. Les fichiers préparés ne contiennent ni données brutes, ni node_modules, ni build ou dossier temporaire. Une recherche textuelle de formes usuelles de jetons et clés privées n’a rien trouvé ; elle ne constitue pas un audit de sécurité exhaustif. Aucun diff sur les pipelines, tests métier, données, dépendances Python, Makefile, Compose, AGENTS ou CONTEXTE. Les seuls hooks présents sont des gabarits .sample.

Les erreurs possibles d’exécution, le rendu des diagrammes, les interactions, l’installation à partir du lockfile modifié, les liens HTML construits, l’accessibilité et tous les traitements métier restent **non vérifiés dans cette relance**. Les 24 vulnérabilités transitives signalées lors de la première intervention restent un résultat historique ; aucun nouvel audit npm ni correction forcée n’est effectué ici. Les configurations légales restent des gabarits à analyser ; aucune conformité n’est certifiée.

## Commandes à lancer manuellement

Depuis `website/`, avec Node.js 24 LTS recommandé (minimum 22.12) :

```powershell
npm.cmd ci
npm.cmd start
```

L’installation doit terminer avec retour 0. Le démarrage doit afficher l’URL locale sur le port 3000 ; ouvrir l’introduction, entrer/sortir des nœuds du schéma et vérifier l’absence de l’erreur signalée dans la console. Arrêter le serveur avant de lancer un autre service sur ce port.

```powershell
npm.cmd run build
npm.cmd run check
```

La première commande doit produire `build/` sans erreur Docusaurus ; la seconde ajoute les contrôles de menu/contenu et liens internes. Ni l’une ni l’autre ne prouve à elle seule les interactions au survol ou la validité des pipelines métier. Consulter les trois pages `verifications/` pour prérequis, effets, résultats attendus, erreurs et limites de chaque commande.
