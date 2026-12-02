{{ config(materialized='view') }}

select
    montant_declare,
    type_sinistre,
    canal_declaration,
    delai_declaration_jours,
    mois_survenance,
    heure_survenance,
    nb_tiers,
    temoins,
    photos_jointes,
    constat_amiable
from {{ ref('ml_features_sinistres') }}
