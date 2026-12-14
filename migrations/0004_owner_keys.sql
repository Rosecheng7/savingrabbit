-- One person, one owner: the email key folds case, +tags and (for Gmail) dots, so address variants share one account
-- and one set of limits. A sign-in link may carry where to go next (the owner page or a confirm link).
ALTER TABLE owners ADD COLUMN email_key TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS owners_email_key ON owners(email_key);
ALTER TABLE signin_links ADD COLUMN next TEXT;
