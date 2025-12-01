#!/bin/bash

# Init script para PostgreSQL - garante que usuario e database existem

set -e

if [ -z "$POSTGRES_USER" ]; then
  POSTGRES_USER=postgres
fi

if [ -z "$POSTGRES_PASSWORD" ]; then
  POSTGRES_PASSWORD=password
fi

if [ -z "$POSTGRES_DB" ]; then
  POSTGRES_DB=postgres
fi

# Create user if doesn't exist
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
  -- Create user if not exists
  DO \$\$
  BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_user WHERE usename = 'user') THEN
      CREATE USER "user" WITH PASSWORD 'password';
    END IF;
  END
  \$\$;

  -- Create database if not exists
  SELECT 'CREATE DATABASE todolist_db OWNER "user"'
  WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'todolist_db')\gexec

  -- Grant privileges
  GRANT ALL PRIVILEGES ON DATABASE "todolist_db" TO "user";
  GRANT ALL PRIVILEGES ON SCHEMA public TO "user";
  ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO "user";
  ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO "user";
EOSQL

echo "✅ PostgreSQL initialization complete"
