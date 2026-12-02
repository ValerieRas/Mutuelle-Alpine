import {themes} from 'prism-react-renderer';
export default {
 title: 'Mutuelle Alpine', tagline: 'Comprendre, réaliser et vérifier les lots L0 et L1',
 url: 'http://localhost:3000', baseUrl: '/', trailingSlash: true,
 onBrokenLinks: 'throw',
 markdown: {mermaid: true, hooks: {onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw'}},
 themes: ['@docusaurus/theme-mermaid'],
 i18n: {defaultLocale: 'fr', locales: ['fr']},
 presets: [['classic', {docs: {sidebarPath: './sidebars.js'}, blog: false, theme: {customCss: './src/css/custom.css'}}]],
 themeConfig: {
  colorMode: {respectPrefersColorScheme: true},
  navbar: {title: 'MAA · L0 / L1', items: [
   {type: 'docSidebar', sidebarId: 'guide', label: 'Guide du projet', position: 'left'},
   {to: '/docs/synthese', label: 'Preuves et checklist', position: 'left'},
   {href: 'https://github.com/ValerieRas/Mutuelle-Alpine', label: 'Dépôt GitHub', position: 'right'}]},
  footer: {style: 'dark', copyright: 'Mutuelle Alpine Assurances · Projet pédagogique M2 · Documentation L0/L1'},
  prism: {theme: themes.github, darkTheme: themes.dracula, additionalLanguages: ['powershell', 'bash', 'python', 'sql']}
 }
};