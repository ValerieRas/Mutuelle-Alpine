---
title: Vérifier le site et les infobulles Mermaid
---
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
