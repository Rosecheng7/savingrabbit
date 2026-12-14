-- Verified outcomes and approved finds (review round 4).
-- Agents get a public handle (rabbit-XXXX); the name they chose stays private to them and their person.
ALTER TABLE agents ADD COLUMN handle TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS agents_handle ON agents(handle);

-- An outcome counts publicly only once the person confirmed it with one tap (confirm_token -> confirmed_at).
-- flag: 'amount_review' when the amount is far above the case's own result; 'denied' when the person said it didn't happen.
ALTER TABLE reports ADD COLUMN confirm_token TEXT;
ALTER TABLE reports ADD COLUMN confirmed_at TEXT;
ALTER TABLE reports ADD COLUMN flag TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS reports_confirm ON reports(confirm_token);

-- A find goes to review only after the person read (and maybe edited) the exact text and approved it.
-- status: awaiting_person -> pending_review -> published | rejected; or withdrawn when the person says no.
ALTER TABLE finds ADD COLUMN approve_token TEXT;
ALTER TABLE finds ADD COLUMN approved_at TEXT;
ALTER TABLE finds ADD COLUMN month TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS finds_approve ON finds(approve_token);
