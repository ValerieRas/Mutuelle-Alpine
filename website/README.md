# Manuel MAA · L0 à L9 et bonus Dagster

Site local en français, issu du template officiel Docusaurus classic 3.10.2. Les livrables du TP restent dans `../docs/`. Le contenu pédagogique est dans `docs/`, la navigation dans `sidebars.js` et les styles dans `src/css/custom.css`. L0/L1 réalisés, L2 en cours, L3–L9 à venir sont des états déclarés par l’équipe, distincts des preuves techniques.

La relance d’extension et de correction a été traitée **sans installation du site, test, build, serveur ni pipeline**, selon la demande. Les commandes ci-dessous sont à lancer manuellement. Les réussites consignées dans le bilan L0/L1 appartiennent à l’intervention précédente et ne valident pas cette nouvelle version.

Pour l’erreur `tooltipElem.transition is not a function`, voir le [diagnostic et le protocole de survol manuel](#diagnostic-mermaid). Le module client charge explicitement d3-transition ; l’efficacité de ce correctif reste à confirmer dans le navigateur.

## Démarrer depuis un clone

Prérequis : Node.js 24 LTS recommandé (minimum 22.12 pour les dépendances résolues), npm et les fichiers de cette branche. Depuis la racine du dépôt :

```powershell
cd website
npm ci
npm run check
npm start
```

Ouvrir <http://localhost:3000>. Si PowerShell bloque `npm.ps1`, utiliser `npm.cmd`. Les mêmes scripts fonctionnent sous un shell Linux/macOS avec Node installé.

## Commandes

| Commande dans website/ | Résultat |
| --- | --- |
| `npm start` | Serveur de développement local, sans ouvrir de navigateur automatiquement. |
| `npm run build` | Compilation statique dans `build/`, liens Docusaurus stricts. |
| `npm run check` | Pages/menu et sources locales, compilation, puis liens, ancres et ressources HTML internes. |
| `npm run serve` | Lecture locale du build, sans publication. |

Contrôle optionnel L1 depuis la racine du dépôt :

```powershell
.\.venv\Scripts\python.exe website/scripts/check-l1-local.py
```

Il exige les dépendances Python existantes, utilise une base temporaire et n’affiche que des agrégats. Les tests existants se lancent avec `.\.venv\Scripts\python.exe -m pytest -q tests`.

## Entretenir

Les liens pédagogiques vers le code utilisent maintenant la base `11bc971`, qui contient les modèles L2 intégrés. Actualiser ces références lorsque le code évolue. Le contrôle automatique vérifie les chemins locaux cités avec un hash de commit, pas l’accessibilité des pages GitHub distantes. Mermaid est rendu par le thème officiel ; aucune extension de navigateur n’est requise.

## Organisation éditoriale et maintenance

Le contenu public se limite à treize pages Markdown : vue d’ensemble, dix lots, bonus Dagster et glossaire. L’accueil est une page séparée. Le menu est plat ; les concepts, schémas et commandes sont intégrés dans chaque lot. Les informations de maintenance restent dans ce README et les bilans/passations dans `../docs/`, en dehors du parcours pédagogique.

Les anciens sous-chemins docs/concepts, docs/parcours, docs/verifications, docs/organisation et les sous-pages L0/L1 sont remplacés par les pages de lot à la racine. Les liens internes sont réécrits vers ces pages et leurs ancres explicites. Les anciennes URL externes ou favoris ne disposent pas de redirections automatiques ; ils demandent une mise à jour. La correspondance éditoriale est dans `../docs/refonte-editoriale-site.md`.

Le contrôleur de contenu ignore le lien Accueil, qui n’est pas un document Markdown, puis exige une correspondance entre les documents et les entrées du menu. Les scripts de contrôle, le build et le navigateur n’ont pas été exécutés pour cette refonte. Les versions, le lockfile et le correctif Mermaid restent inchangés.

Conserver `package-lock.json`. Ne pas versionner `node_modules/`, `.docusaurus/` ou `build/`. Aucun blog, déploiement, service externe, ressource distante de police ni jeu de données n’est ajouté au site. Le contrôle du site ne remplace pas une revue humaine ou un audit d’accessibilité complet.

`url` cible volontairement localhost et `baseUrl` vaut `/`. Une future publication demanderait une autorisation explicite et une configuration adaptée. L’audit npm de cette livraison signale des vulnérabilités transitives : voir le bilan `../docs/site-documentaire-l0-l1.md` avant d’exposer un serveur de développement.


## Diagnostic Mermaid

## Erreur signalée et correction proposée
Valérie rapporte `tooltipElem.transition is not a function` sur la page introduction. Le code Mermaid installé appelle `.transition()` dans les gestionnaires mouseover/mouseout des infobulles. Le module `d3-transition` enregistre cette méthode sur le prototype partagé de `d3-selection`, comme le montre son [code source officiel](https://raw.githubusercontent.com/d3/d3-transition/main/src/selection/index.js).

Le site ajoute un module client `src/client/mermaid-transitions.js` qui importe directement `d3-transition`. Son inscription dans `clientModules` charge cet effet d’enregistrement sans dépendre des réexports du paquet `d3`, qui peut être élagué par webpack. La dépendance exacte **3.0.2**, déjà présente dans l’arbre résolu, est déclarée dans package.json et à la racine du lockfile. Aucun fichier node_modules n’est modifié et aucune version Mermaid n’est changée.

Le diagnostic est cohérent avec la pile fournie et l’inspection des sources. **L’effet de la correction en navigateur n’a pas été vérifié**, conformément à l’interdiction d’exécuter des validations. Une compilation seule ne révélerait pas nécessairement une erreur déclenchée au survol.

## Commandes manuelles
**Dossier : website/. Prérequis : Node.js 24 LTS recommandé, minimum 22.12, npm et fichiers de la branche docs.**

| Commande | Objectif et résultat attendu | Erreurs à examiner | Limite de la preuve |
| --- | --- | --- | --- |
| npm.cmd ci | Installer exactement le lockfile ; retour 0 | Manifestes incompatibles, réseau, droits ou moteur Node insuffisant | Ne prouve ni absence de vulnérabilité ni rendu fonctionnel. |
| npm.cmd start | Démarrer le serveur local ; URL affichée sur le port 3000 | Port occupé, import/MDX/configuration invalide | Serveur prêt ne prouve pas les interactions. |
| npm.cmd run build | Produire build/ avec les contrôles Docusaurus | Liens/ancres, import ou génération statique en échec | Ne prouve pas le survol des schémas. |
| npm.cmd run check | Ajouter contrôle pages/menu, chemins source et liens HTML | Une erreur doit citer le chemin ou lien concerné | Ne remplace pas lecture humaine, revue d’accessibilité ou tests métier. |
| npm.cmd run serve | Lire le build existant sur le poste | Build absent ou port occupé | Vérifier qu’il s’agit du dernier build. |

Ces commandes ne sont pas exécutées par l’assistant pendant cette relance. Sur les shells sans le blocage PowerShell de npm.ps1, `npm` convient aussi. `npm ci` remplace les dépendances installées : arrêter d’abord le serveur avec Ctrl+C dans son terminal.

## Protocole navigateur manuel
1. Après installation et redémarrage, ouvrir `http://localhost:3000/docs/introduction/` et la console du navigateur.
2. Entrer puis sortir plusieurs fois de chaque nœud du schéma, y compris les nœuds sans infobulle : les gestionnaires mouseout sont également concernés.
3. Vérifier l’absence de l’erreur transition et d’autres erreurs, puis ouvrir architecture globale, ingestion et les schémas futurs.
4. Tester repli du menu, liens de l’accueil, sommaire de page, clavier, zoom et largeur mobile. Les tableaux doivent défiler sans couper le texte ; les schémas doivent rester lisibles.
5. Refaire le survol sur le build servi, après une compilation manuelle réussie, car le bundle optimisé peut différer du développement.

Si une ancienne erreur persiste après redémarrage, le cache généré Docusaurus peut être nettoyé **manuellement**, sans effacer les sources :
```powershell
npm.cmd exec -- docusaurus clear
npm.cmd start
```
Ne pas modifier node_modules à la main ni masquer les gestionnaires d’erreur. Si la méthode manque encore, relever la pile et les versions D3/Mermaid du lockfile pour examiner d’éventuelles instances dupliquées. Aucune réinstallation forcée ou rétrogradation n’a été appliquée ici.
