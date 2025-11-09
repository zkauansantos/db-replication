-- Criar slots de replicação para cada replica
SELECT * FROM pg_create_physical_replication_slot('replication_slot_1');
SELECT * FROM pg_create_physical_replication_slot('replication_slot_2');
SELECT * FROM pg_create_physical_replication_slot('replication_slot_3');