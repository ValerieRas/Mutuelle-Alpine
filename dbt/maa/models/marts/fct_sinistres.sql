select
    sinistre.id_sinistre,
    contrat.id_contrat_pseudo,
    assure.id_assure_pseudo,
    prestataire.id_prestataire,
    sinistre.date_survenance,
    sinistre.date_declaration,
    sinistre.heure_survenance,
    sinistre.type_sinistre,
    sinistre.montant_declare,
    sinistre.canal_declaration,
    sinistre.nb_tiers,
    sinistre.temoins,
    sinistre.photos_jointes,
    sinistre.constat_amiable,
    sinistre.source,
    sinistre."partition",
    sinistre."offset",
    sinistre.ingested_at
from {{ ref('stg_sinistres') }} as sinistre
left join {{ ref('dim_contrat') }} as contrat
    on contrat.id_contrat_pseudo = {{ pseudonymize('sinistre.id_contrat') }}
left join {{ ref('dim_assure') }} as assure
    on assure.id_assure_pseudo = contrat.id_assure_pseudo
left join {{ ref('dim_prestataire') }} as prestataire
    on prestataire.id_prestataire = sinistre.id_prestataire
where sinistre.motif_rejet is null
