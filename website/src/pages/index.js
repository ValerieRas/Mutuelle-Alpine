import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Home() {
 return <Layout title="Détecter la fraude aux sinistres" description="Notre parcours pratique de gouvernance des données et d’intelligence artificielle pour Mutuelle Alpine Assurances.">
  <main className="container maa-manual">
   <header className="maa-intro">
    <p className="maa-eyebrow">M2 · TP fil rouge · Mutuelle Alpine Assurances</p>
    <h1>Détecter la fraude aux sinistres</h1>
    <p className="maa-lead">Nous construisons une chaîne de données et d’intelligence artificielle pour aider quatre enquêteurs à choisir les dossiers à examiner.</p>
   </header>
   <section aria-labelledby="parcours">
    <h2 id="parcours">Comprendre chaque étape</h2>
    <p>Nous partons des déclarations et des exports de référence. Nous conservons le brut, préparons les tables, définissons les responsabilités et les contrôles, puis étudions le modèle, son service et sa supervision.</p>
    <p>Chaque lot réunit ses explications, ses schémas et les commandes utiles. Les concepts apparaissent lorsqu’ils nous aident à comprendre un choix.</p>
    <p><Link to="/docs/introduction">Lire la vue d’ensemble du TP</Link></p>
    <p><Link to="/docs/l0-cadrage">Commencer par L0 — Cadrage et installation</Link></p>
   </section>
   <p className="maa-note">Le score aide à orienter une revue. La décision d’indemnisation reste humaine, et nous protégeons les données synthétiques comme des données personnelles.</p>
  </main>
 </Layout>;
}
