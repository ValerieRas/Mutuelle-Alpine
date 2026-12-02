select
    nullif(trim(id_sinistre), '') as id_sinistre,
    try_cast(date_ouverture as date) as date_ouverture,
    try_cast(date_cloture as date) as date_cloture,
    nullif(lower(trim(conclusion)), '') as conclusion,
    enqueteur,
    _batch_id,
    _row_number,
    _source_file,
    _ingested_at
from {{ source('bronze', 'enquetes') }}
where _batch_id = {{ latest_batch('enquetes') }}
