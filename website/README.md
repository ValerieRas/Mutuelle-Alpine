# Manuel MAA · L0 à L9 et bonus Dagster

Site local en français, issu du template officiel Docusaurus classic 3.10.2. Les livrables du TP restent dans `../docs/`. Le contenu pédagogique est dans `docs/`, la navigation dans `sidebars.js` et les styles dans `src/css/custom.css`. L0/L1 réalisés, L2 en cours, L3–L9 à venir sont des états déclarés par l’équipe, distincts des preuves techniques.

La relance d’extension et de correction a été traitée **sans installation du site, test, build, serveur ni pipeline**, selon la demande. Les commandes ci-dessous sont à lancer manuellement. Les réussites consignées dans le bilan L0/L1 appartiennent à l’intervention précédente et ne valident pas cette nouvelle version.

Pour l’erreur `tooltipElem.transition is not a function`, voir le [diagnostic et le protocole de survol manuel](docs/verifications/site.md). Le module client charge explicitement d3-transition ; l’efficacité de ce correctif reste à confirmer dans le navigateur.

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

Les liens vers le code sont figés au commit audité `56d009a`. Actualiser ces références et les états de preuve quand le code évolue. Le contrôle automatique vérifie les chemins locaux correspondants, pas l’accessibilité des pages GitHub distantes. Mermaid est rendu par le thème officiel ; aucune extension de navigateur n’est requise.

Conserver `package-lock.json`. Ne pas versionner `node_modules/`, `.docusaurus/` ou `build/`. Aucun blog, déploiement, service externe, ressource distante de police ni jeu de données n’est ajouté au site. Le contrôle du site ne remplace pas une revue humaine ou un audit d’accessibilité complet.

`url` cible volontairement localhost et `baseUrl` vaut `/`. Une future publication demanderait une autorisation explicite et une configuration adaptée. L’audit npm de cette livraison signale des vulnérabilités transitives : voir le bilan `../docs/site-documentaire-l0-l1.md` avant d’exposer un serveur de développement.
