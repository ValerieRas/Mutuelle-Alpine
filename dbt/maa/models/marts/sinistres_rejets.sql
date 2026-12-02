select
    id_sinistre,
    motif_rejet,
    date_survenance,
    date_declaration,
    type_sinistre,
    montant_declare,
    source,
    "partition",
    "offset",
    ingested_at
from {{ ref('stg_sinistres') }}
where motif_rejet is not null
