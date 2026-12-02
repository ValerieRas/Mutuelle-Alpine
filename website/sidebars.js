const category = (label, items) => ({type: 'category', label, collapsible: true, collapsed: true, items});

module.exports = {guide: [
 category('Comprendre le projet', ['introduction', 'architecture-globale', 'avancement', 'glossaire']),
 category('Parcours du TP', [
  category('L0 · Cadrage — Réalisé', ['l0-cadrage/organisation', 'l0-cadrage/environnement', 'l0-cadrage/donnees', 'l0-cadrage/kafka', 'l0-cadrage/architecture', 'l0-cadrage/succes']),
  category('L1 · Ingestion — Réalisé', ['l1-ingestion/vue-ensemble', 'l1-ingestion/topic', 'l1-ingestion/producer', 'l1-ingestion/consumer', 'l1-ingestion/batch', 'l1-ingestion/validation', 'l1-ingestion/depannage']),
  'parcours/l2-modelisation', 'parcours/l3-gouvernance', 'parcours/l4-qualite', 'parcours/l5-modele',
  'parcours/l6-rag', 'parcours/l7-api', 'parcours/l8-monitoring', 'parcours/l9-ethique', 'parcours/bonus-dagster',
 ]),
 category('Concepts fondamentaux', ['concepts/environnement-outils', 'concepts/stockage', 'concepts/modes-ingestion', 'concepts/fiabilite', 'concepts/modelisation-dbt', 'concepts/gouvernance', 'concepts/qualite-tests', 'concepts/ml-mlops', 'concepts/llm-rag', 'concepts/observabilite', 'concepts/ia-responsable']),
 category('Organisation de l’équipe', ['organisation/responsabilites', 'organisation/git-suivi', 'organisation/reunions-decisions']),
 category('Vérifications manuelles', ['verifications/site', 'verifications/l0-l1', 'verifications/l2-plus', 'synthese']),
 'soutenance', 'sources',
]};
