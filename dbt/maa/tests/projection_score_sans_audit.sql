{% set projection_score = ref('ml_features_sinistres_score') %}

select column_name
from information_schema.columns
where table_catalog = '{{ projection_score.database }}'
  and table_schema = '{{ projection_score.schema }}'
  and table_name = '{{ projection_score.identifier }}'
  and (
    starts_with(lower(column_name), '_audit_')
    or lower(column_name) in ('id_sinistre', 'date_declaration', 'label')
  )
