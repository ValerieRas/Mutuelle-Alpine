# Livraison du site documentaire L0/L1

Ce bilan conserve l’historique de la première intervention. La relance demandée par Valérie, avec commits locaux, correction Mermaid et extension L0–L9, est décrite dans [site-manuel-tp.md](site-manuel-tp.md). Les tests mentionnés ci-dessous n’ont pas été relancés pendant cette extension.

Date : 2 décembre 2026. Branche : `docs`, créée depuis `origin/main` au commit `56d009a`, après fetch. La branche exacte n’existait ni localement ni sur le distant consulté. Le suivi automatique hérité de `origin/main` a été retiré pour éviter un push implicite vers main.

## Périmètre et fichiers

- `website/` : Docusaurus classic 3.10.2 officiel, français, accueil dédié, 23 pages, menu hiérarchique, Mermaid et thème sobre clair/sombre. Aucun blog ou exemple du starter conservé.
- `website/docs/` : parcours L0 et L1, concepts, organisation, RACI proposée, synthèse, glossaire et sources.
- `website/scripts/` : contrôle de contenu et de chemins, contrôle des liens HTML, contrôle local optionnel des CSV du kit.
- `website/package-lock.json` : versions résolues pour `npm ci`.
- `README.md` : accès et commandes du site ; `.gitignore` : dépendances et sorties du site ignorées.
- `docs/USAGE-IA.TXT` : nouvelle entrée de cet usage, historique conservé.

Les livrables existants n’ont pas été déplacés. Aucun pipeline d’ingestion, donnée, test préexistant ou configuration Docker n’a été modifié. Le fichier préexistant non suivi `docs/validation-l1.md` est préservé et ne fait pas partie de cette livraison.

## Lancer le site

Depuis la racine, avec Node.js 24 LTS et npm :

```powershell
cd website
npm ci
npm run check
npm start
```

Ouvrir `http://localhost:3000`. Employer `npm.cmd` si la politique PowerShell bloque `npm.ps1`. `npm run build` produit le site statique ; `npm run serve` le sert localement.

## Vérifications

- Analyse : README, AGENTS, CONTEXTE, journal entier, docs, scripts, Compose, Makefile, dépendances et tests lus. Aucun AGENTS imbriqué ni site Docusaurus préexistant trouvé. Pas de `.github/workflows` sur la base auditée.
- Python : 3.11.9 accessible hors bac à sable ; 14 cas existants passent sur main actualisé en 71,59 s. Neuf tests de la branche initiale passaient aussi avant le changement de branche ; le résultat de référence est celui des quatorze cas.
- Node : 24.11.0, npm 11.6.1 observés ; template officiel généré puis personnalisé ; installation npm réussie.
- Contrôle local du kit réussi : 4 000 assurés, 4 909 contrats, 120 prestataires, 2 841 enquêtes ; 12 080 événements historiques et 800 lignes du fichier réservé au L8. Valeurs CSV intégralement comparées localement dans une base temporaire, second batch sans ajout et suivi des versions inchangé. Aucune valeur individuelle affichée ; aucun événement L8 ingéré.
- Site : 23 pages au menu, quatre blocs Mermaid et 29 liens vers des chemins source existants. **Résultat final : npm run check réussi, 25 fichiers HTML et 794 liens, ancres et ressources internes valides**, dans le site principal et dans la copie propre après les derniers ajustements rédactionnels.
- Reproductibilité : archive Git de la base dans `website/.validation-clone/repository`, ajout des seuls fichiers source du site, puis `npm ci` sans node_modules/build préexistants. Installation et compilation réussies, suivies du contrôle des liens. Cette copie propre simule un clone de la base enrichi des modifications locales ; la branche n’a pas été poussée.
- Serveur statique : HTTP 200 pour l’accueil, l’introduction, l’architecture, le consommateur et la synthèse. Le navigateur automatisé retourne « browser access host is unavailable » : aucune revue visuelle, responsive ou interactive n’est revendiquée. Le rendu visuel des schémas reste à vérifier par l’équipe.
- Fin de vérification : serveur statique arrêté et absence de listener sur son port 3000 confirmée. Les dépendances, builds et copie de vérification sont ignorés par Git ; aucun de ces fichiers générés n’apparaît parmi les fichiers à livrer.
- Contrôles Git : diff sans erreur d’espacement ; ingestion, tests, données, requirements, Makefile et Compose identiques à la base. Recherche ciblée de clés privées et jetons usuels dans les nouveaux contenus : aucun résultat ; cela ne constitue pas un audit de sécurité exhaustif.

La première copie propre a révélé une erreur `require.resolveWeak is not a function` après l’ajout de `type: module` dans package.json. Cet ajout a été retiré ; les compilations suivantes réussissent. Le menu utilise CommonJS pour être lu par le contrôleur Node sans cet ajout global. Une tentative de validation directe par le parseur Mermaid sous Node a échoué car DOMPurify nécessite un environnement DOM ; elle a été retirée. Le contrôle final n’annonce donc que la présence/intégration des schémas, sans prétendre en avoir vérifié le rendu.

Mermaid 12.4.1 résolu comme dépendance du thème exige Node.js 22.12 minimum. Ce minimum est déclaré dans package.json et le lockfile ; Node.js 24 LTS reste recommandé. Des avertissements de cache webpack et de contrôle de mise à jour Docusaurus liés aux accès du bac à sable apparaissent, sans empêcher les builds réussis ; aucune permission globale du poste n’a été modifiée pour les masquer.

## Limites observées

Le moteur Docker Desktop Linux est indisponible : tube nommé absent, y compris après exécution autorisée hors du bac à sable. Aucun producteur n’a été lancé ; topic, partitions et reprise réelle Kafka n’ont pas été revérifiés. Les résultats Kafka intégrés dans `docs/piste-ia-consommateur.md` restent des preuves historiques distinctes.

Le PDF du cahier de TP n’a pas pu être lu via les accès disponibles. Le guide reprend les exigences L0/L1 détaillées fournies dans la demande et les confronte au code réel. L’équipe doit encore confronter le résultat au cahier original.

L’audit npm après installation signale **24 vulnérabilités transitives : 5 modérées, 2 élevées et 17 critiques**, notamment `serialize-javascript`, `tinypool`, `uuid` et `websocket-driver`. Les autres entrées sont largement des paquets dépendants affectés ; ce nombre ne signifie pas 24 failles indépendantes. `npm audit` propose une régression de Docusaurus via `--force` : elle n’a pas été appliquée. Les dépendances restent celles de la version stable choisie. Ce point reste à traiter lors d’une mise à jour compatible ; les contrôles de compilation ne prouvent pas son innocuité. Le serveur demandé est local et aucun hébergement n’a été effectué.

Protection de main, tickets distants, attributions RACI, capacité des enquêteurs et validation métier restent inconnus ou à définir. Aucun accès réglementaire ou contrôle d’équité d’un modèle n’est revendiqué par la documentation.

## Livraison Git

Modifications locales sur `docs`. Aucun commit, push, merge, force-push ou déploiement effectué à ce stade. AGENTS.md exige la validation explicite du livrable avant commit/push. Après validation, sélectionner uniquement les fichiers documentaires de cette livraison, créer un commit explicite, puis utiliser `git push -u origin docs` et une PR vers main selon le workflow existant. Ne pas ajouter automatiquement `docs/validation-l1.md`.
