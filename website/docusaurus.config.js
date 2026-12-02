import {themes} from 'prism-react-renderer';
export default {
 title: 'Mutuelle Alpine', tagline: 'Le manuel du TP : de la collecte à l’audit',
 url: 'http://localhost:3000', baseUrl: '/', trailingSlash: true,
 onBrokenLinks: 'throw',
 markdown: {mermaid: true, hooks: {onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw'}},
 themes: ['@docusaurus/theme-mermaid'],
 clientModules: ['./src/client/mermaid-transitions.js'],
 i18n: {defaultLocale: 'fr', locales: ['fr']},
 presets: [['classic', {docs: {sidebarPath: './sidebars.js'}, blog: false, theme: {customCss: './src/css/custom.css'}}]],
 themeConfig: {
  colorMode: {defaultMode: 'light', respectPrefersColorScheme: false},
  tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
  navbar: {title: 'MAA · Manuel du TP', items: [
   {to: '/docs/introduction', label: 'Vue d’ensemble', position: 'left'},
   {to: '/docs/l0-cadrage', label: 'Parcours du TP', position: 'left'},
   {href: 'https://github.com/ValerieRas/Mutuelle-Alpine', label: 'Dépôt GitHub', position: 'right'}]},
  footer: {style: 'light', copyright: 'Mutuelle Alpine Assurances · Projet pédagogique M2 · L0 à L9 et bonus Dagster'},
  prism: {theme: themes.github, darkTheme: themes.dracula, additionalLanguages: ['powershell', 'bash', 'python', 'sql']}
 }
};
