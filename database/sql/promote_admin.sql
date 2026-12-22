-- First register your own account through the website.
-- Replace YOUR_REGISTERED_EMAIL with that exact account email before running.
UPDATE users
SET role = 'admin', status = 'active', updated_at = CURRENT_TIMESTAMP
WHERE email = 'YOUR_REGISTERED_EMAIL';

-- Confirm that exactly your intended account is now an admin.
SELECT id, name, email, role, status
FROM users WHERE email = 'YOUR_REGISTERED_EMAIL';
