#!/bin/bash
set -e

# Configurar pg_hba.conf para permitir replicação
cat >> "$PGDATA/pg_hba.conf" <<EOF

# Replication connections
host    replication     all             0.0.0.0/0               trust
EOF

# Recarregar configuração do PostgreSQL
psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -c "SELECT pg_reload_conf();"

echo "Replication configuration applied successfully!"