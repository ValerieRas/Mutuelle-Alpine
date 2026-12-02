select
    id_prestataire,
    type_prestataire,
    agree_maa
from {{ ref('stg_prestataires') }}
