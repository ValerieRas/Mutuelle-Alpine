select
    nullif(trim(id_contrat), '') as id_contrat,
    nullif(trim(id_assure), '') as id_assure,
    produit,
    formule,
    try_cast(date_debut as date) as date_debut,
    try_cast(date_fin as date) as date_fin,
    try_cast(prime_annuelle as decimal(18, 2)) as prime_annuelle,
    try_cast(franchise as decimal(18, 2)) as franchise,
    try_cast(plafond_garantie as decimal(18, 2)) as plafond_garantie,
    _batch_id,
    _row_number,
    _source_file,
    _ingested_at
from {{ source('bronze', 'contrats') }}
where _batch_id = {{ latest_batch('contrats') }}
