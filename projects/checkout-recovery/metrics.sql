-- SQLite. One prevalidated assignment per account. Times are UTC epoch seconds.
-- Run only after the full cohort has seven days of follow-up and complete ingestion.
-- The duplicate incident monitor runs separately in real time.
WITH by_account AS (
  SELECT a.account_id, a.arm,
         MAX(CASE WHEN e.kind = 'paid'
                   AND e.occurred_at < a.assigned_at + 86400 THEN 1 ELSE 0 END) AS paid,
         MAX(CASE WHEN e.kind = 'payment_help' THEN 1 ELSE 0 END) AS help,
         MAX(CASE WHEN e.kind = 'duplicate_confirmed' THEN 1 ELSE 0 END) AS duplicate
  FROM assignments AS a
  LEFT JOIN events AS e ON e.account_id = a.account_id
    AND e.order_id = a.order_id
    AND e.occurred_at >= a.assigned_at
    AND e.occurred_at < a.assigned_at + 604800
  GROUP BY a.account_id, a.arm
)
SELECT arm, COUNT(*) AS assigned, SUM(paid) AS paid_accounts,
       SUM(help) AS contacting_accounts, SUM(duplicate) AS accounts_with_duplicate,
       AVG(paid) AS recovery_rate, AVG(help) AS contact_rate
FROM by_account
GROUP BY arm
ORDER BY arm;
