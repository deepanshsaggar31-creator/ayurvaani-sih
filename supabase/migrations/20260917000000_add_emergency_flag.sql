-- Add is_emergency flag to consultations table
ALTER TABLE consultations
ADD COLUMN IF NOT EXISTS is_emergency BOOLEAN DEFAULT FALSE;
