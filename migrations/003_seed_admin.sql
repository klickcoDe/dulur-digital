INSERT INTO users (email, nama, password_hash, role)
VALUES ('admin@dulur.digital', 'Admin Dulur', '$2b$12$9ONMHokTEcjtsUeAPj1gdOcmPf2IggGNZIIWqQ4CPIbhN4zeK9j6e', 'admin')
ON CONFLICT (email) DO NOTHING;
