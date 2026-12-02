select
    nullif(trim(id_prestataire), '') as id_prestataire,
    raison_sociale,
    type_prestataire,
    nullif(trim(code_postal), '') as code_postal,
    try_cast(agree_maa as boolean) as agree_maa,
    nullif(trim(siret), '') as siret,
    _batch_id,
    _row_number,
    _source_file,
    _ingested_at
from {{ source('bronze', 'prestataires') }}
where _batch_id = {{ latest_batch('prestataires') }}
