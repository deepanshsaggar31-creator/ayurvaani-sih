ALTER TABLE patients RENAME COLUMN full_name TO name;
ALTER TABLE patients RENAME COLUMN phone_number TO phone;
ALTER TABLE patients DROP COLUMN date_of_birth;
ALTER TABLE patients ADD COLUMN age INTEGER;
ALTER TABLE patients ADD COLUMN consent_given BOOLEAN DEFAULT false;
