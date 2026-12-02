import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
export default function Home() {
return <Layout title="De la déclaration au brut traçable" description="Guide du cadrage et de l’ingestion de Mutuelle Alpine Assurances."><main>
<header className="maa-hero"><div className="container">
<p className="maa-eyebrow">M2 · Gouvernance des données et intelligence artificielle</p>
<h1>De la déclaration<br/>au brut traçable.</h1>
<p className="maa-lead">Comprendre le projet Mutuelle Alpine, préparer son environnement et suivre chaque événement jusqu’à Bronze.</p>
<div className="maa-actions"><Link className="button button--primary button--lg" to="/docs/introduction">Commencer la lecture</Link><Link className="button button--secondary button--lg" to="/docs/synthese">Consulter les preuves</Link></div>
<p className="maa-scope">Périmètre : L0 et L1 · Données synthétiques protégées · Décision humaine</p>
</div></header>
<section className="container maa-section" aria-labelledby="parcours"><h2 id="parcours">Un guide pour comprendre et reprendre le travail</h2>
<div className="maa-grid"><article><p className="maa-eyebrow">L0 · Cadrage</p><h3>Partager une vision</h3><p>Installer les outils, reconnaître les sources et définir le succès pour les quatre enquêteurs.</p><Link to="/docs/l0-cadrage/organisation">Préparer le projet</Link></article>
<article><p className="maa-eyebrow">L1 · Ingestion</p><h3>Conserver ce qui arrive</h3><p>Kafka pour les événements, batch pour les référentiels, DuckDB pour le brut et sa provenance.</p><Link to="/docs/l1-ingestion/vue-ensemble">Suivre le flux</Link></article>
<article><p className="maa-eyebrow">Équipe · Vérification</p><h3>Relier chaque affirmation à une preuve</h3><p>Distinguer code présent, test réussi, résultat historique et validation encore nécessaire.</p><Link to="/docs/organisation/responsabilites">Lire les responsabilités</Link></article></div></section>
<section className="maa-principle"><div className="container"><h2>Un outil d’aide à la revue des sinistres</h2><p>Le système cible aide à prioriser les dossiers. Aucun score ne doit refuser automatiquement une indemnisation. L0 et L1 préparent des données traçables ; ils ne produisent pas de score.</p><Link to="/docs/concepts/gouvernance">Comprendre les garde-fous du projet</Link></div></section>
</main></Layout>;
}