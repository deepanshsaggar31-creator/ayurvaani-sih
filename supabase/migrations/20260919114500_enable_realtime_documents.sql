-- Enable replication for documents table to allow realtime subscriptions
ALTER PUBLICATION supabase_realtime ADD TABLE documents;
