select
    {{ pseudonymize('id_assure') }} as id_assure_pseudo,
    extract(year from age(date '{{ var("date_reference") }}', date_naissance))::integer as age,
    sexe,
    zone,
    date_adhesion
from {{ ref('stg_assures') }}
