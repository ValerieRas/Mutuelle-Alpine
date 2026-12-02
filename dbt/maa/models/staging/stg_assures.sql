select
    nullif(trim(id_assure), '') as id_assure,
    civilite,
    prenom,
    nom,
    sexe,
    try_cast(date_naissance as date) as date_naissance,
    email,
    telephone,
    iban,
    nullif(trim(code_postal), '') as code_postal,
    commune,
    zone,
    csp,
    try_cast(date_adhesion as date) as date_adhesion,
    _batch_id,
    _row_number,
    _source_file,
    _ingested_at
from {{ source('bronze', 'assures') }}
where _batch_id = {{ latest_batch('assures') }}
