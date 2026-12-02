# Mutuelle Alpine Assurances

Projet de gouvernance et de modélisation des données. L’équipe construit un système qui attribue un score aux déclarations de sinistre pour aider quatre enquêteurs à choisir les dossiers à examiner. La décision d’indemnisation reste humaine.

**Équipe MAA** · BADIN-LÉGER Maxence, RASOLOFOARISON Valérie et Hammadi Sabrina.

## Documentation pédagogique du TP · L0 à L9

Le [site Docusaurus](website/README.md) explique le parcours complet, les concepts et les vérifications manuelles. Avancement déclaré : L0/L1 réalisés, L2 en cours, L3–L9 à venir, Dagster optionnel/non commencé. Les livrables du TP restent dans `docs/`.

Avec Node.js 24 LTS et npm, depuis la racine :

```powershell
cd website
npm ci
npm start
```

Ouvrir `http://localhost:3000`. Sous PowerShell, utiliser `npm.cmd` si la politique d’exécution bloque `npm.ps1`. Pour vérifier le site : `npm run check` (contenu, compilation et liens internes). Aucune publication automatique.

## Reprendre le projet

- [Contexte partagé](CONTEXTE.md) — cas métier, données, attendus des lots et critères d’évaluation.
- [Consignes pour les assistants IA](AGENTS.md) — format des livrables et tenue du journal.
- [Journal des usages de l’IA](docs/USAGE-IA.TXT) — demandes, corrections et vérifications.
- [Organisation des documents](docs/documentation-structure.md) — emplacement des exercices, des preuves et des fiches de suivi.
- [Installation](docs/INSTALL.md) · [Cahier de TP du cours](https://github.com/Laudroid/Live_Gouvernance_modelisation/blob/main/03_TP_fil_rouge/03_cahier_TP_fil_rouge.pdf)
