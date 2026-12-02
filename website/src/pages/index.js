import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const lots = [
 ['L0', 'Cadrage', 'Réalisé', 'l0-cadrage/organisation'],
 ['L1', 'Ingestion', 'Réalisé', 'l1-ingestion/vue-ensemble'],
 ['L2', 'Modélisation', 'En cours', 'parcours/l2-modelisation'],
 ['L3', 'Gouvernance', 'À venir', 'parcours/l3-gouvernance'],
 ['L4', 'Qualité', 'À venir', 'parcours/l4-qualite'],
 ['L5', 'Machine learning', 'À venir', 'parcours/l5-modele'],
 ['L6', 'RAG', 'À venir', 'parcours/l6-rag'],
 ['L7', 'API de scoring', 'À venir', 'parcours/l7-api'],
 ['L8', 'Monitoring', 'À venir', 'parcours/l8-monitoring'],
 ['L9', 'Éthique et conformité', 'À venir', 'parcours/l9-ethique'],
 ['Bonus', 'Dagster', 'Optionnel / non commencé', 'parcours/bonus-dagster'],
];

export default function Home() {
 return <Layout title="Le manuel du projet MAA" description="Comprendre et préparer les lots L0 à L9 du TP de gouvernance Data et IA.">
  <main className="container maa-manual">
   <header className="maa-intro"><p className="maa-eyebrow">M2 · Gouvernance des données et intelligence artificielle</p>
    <h1>Comprendre la chaîne.<br/>Expliquer chaque décision.</h1>
    <p className="maa-lead">Le manuel technique de Mutuelle Alpine : des déclarations de sinistre à une aide à la revue humaine, traçable et explicable.</p>
    <p><Link to="/docs/introduction">Comprendre le projet</Link> · <Link to="/docs/architecture-globale">Lire l’architecture</Link> · <Link to="/docs/verifications/l0-l1">Préparer les vérifications</Link></p>
   </header>
   <section aria-labelledby="chaine"><h2 id="chaine">La chaîne cible</h2><p className="maa-flow">Collecter → conserver → structurer → gouverner → évaluer → servir → superviser → auditer.</p><p>Kafka et le batch alimentent DuckDB. Les lots suivants préparent l’analyse, le modèle, l’assistant documentaire et leur supervision. Ces composants futurs ne sont pas présentés comme déployés.</p></section>
   <section aria-labelledby="lots"><h2 id="lots">Parcours du TP</h2><p>Avancement déclaré par l’équipe ; les preuves techniques sont indiquées séparément dans chaque chapitre.</p>
    <div className="maa-table"><table><thead><tr><th>Lot</th><th>Lire le chapitre</th><th>Avancement déclaré</th></tr></thead><tbody>{lots.map(([id, label, status, route]) => <tr key={id}><td>{id}</td><td><Link to={'/docs/' + route}>{label}</Link></td><td><span className="maa-status">{status}</span></td></tr>)}</tbody></table></div>
   </section>
   <aside className="maa-note"><strong>Le score aide à choisir une revue.</strong><p>Un humain décide de l’indemnisation. Les données synthétiques restent protégées comme des données personnelles.</p></aside>
  </main>
 </Layout>;
}
