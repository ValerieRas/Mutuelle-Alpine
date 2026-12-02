---
title: Sources et entretien de la documentation
---
## Hiérarchie des preuves
Le sujet fixe l’attendu ; le code décrit le comportement présent ; un test prouve seulement le scénario exercé. Un résultat historique est daté et ne remplace pas un nouveau contrôle. Les pages pointent vers le commit `56d009a` pour que les sources inspectées restent identifiables après évolution de main.

- [Cahier de TP référencé par le dépôt](https://github.com/Laudroid/Live_Gouvernance_modelisation/blob/main/03_TP_fil_rouge/03_cahier_TP_fil_rouge.pdf) : accès au contenu non abouti pendant cet audit. Les exigences L0/L1 de la demande ont été utilisées ; ne pas prétendre avoir relu le PDF.
- [Contexte du projet](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/CONTEXTE.md), [consignes locales](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/AGENTS.md) et [README](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/README.md).
- [Ingestion](https://github.com/ValerieRas/Mutuelle-Alpine/tree/56d009a/ingestion), [tests](https://github.com/ValerieRas/Mutuelle-Alpine/tree/56d009a/tests), [preuve historique intégrée](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/docs/piste-ia-consommateur.md).
- [Installation Docusaurus officielle](https://docusaurus.io/docs/installation) : template classic, minimum Node.js et compilation.
- [Conception Kafka 3.9](https://kafka.apache.org/39/design/design/) : partitions, reprise et garanties de livraison.
- [Architecture Debezium](https://debezium.io/documentation/reference/stable/architecture.html) : capture et rôle de Kafka Connect.

## Reproduire le site après un clone
Avec Node.js 24 LTS recommandé (minimum 22.12 pour ce site) et npm, depuis la racine :
```powershell
cd website
npm ci
npm run check
npm start
```
Si PowerShell bloque `npm.ps1`, utiliser `npm.cmd` pour ces commandes. Le site écoute sur `http://localhost:3000`. `npm run build` compile dans `website/build/`. `npm run serve` sert ce build localement. Aucun script de publication n’est fourni.

## Modifier sans désynchroniser
Les livrables restent dans `docs/` ; les explications sont dans `website/docs/`. Modifier `sidebars.js` pour l’ordre du menu. Recontrôler le code et actualiser les liens de commit lorsqu’un comportement change. Écrire en français et citer les acronymes à la première occurrence.

`npm run check` contrôle la présence des pages au menu, les chemins locaux cités, la présence des blocs Mermaid et leur intégration à la compilation, puis les liens/ancres HTML internes. Le rendu visuel des schémas nécessite un navigateur et reste à vérifier si celui-ci est indisponible. Les liens externes ne sont pas testés automatiquement : GitHub peut exiger une connexion. Le contrôle n’est pas une revue humaine du contenu, ni une preuve de conformité ou d’accessibilité exhaustive.

Le lockfile est versionné ; `node_modules/`, `.docusaurus/` et `build/` sont ignorés. Toute mise à jour des dépendances doit conserver les paquets Docusaurus à une version cohérente et être accompagnée d’une compilation. Le bilan concret de cette livraison se trouve dans `docs/site-documentaire-l0-l1.md`.
