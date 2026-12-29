"""Adversarial event examples for the metric contract, separate from the readout."""
import sqlite3
import unittest
from pathlib import Path

QUERY = Path(__file__).with_name("metrics.sql").read_text(encoding="utf-8")


class MetricsTest(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        self.db.executescript("""
            CREATE TABLE assignments (
              account_id TEXT PRIMARY KEY, order_id TEXT, arm TEXT, assigned_at INTEGER
            );
            CREATE TABLE events (
              event_id INTEGER PRIMARY KEY, account_id TEXT, order_id TEXT,
              kind TEXT, occurred_at INTEGER
            );
            INSERT INTO assignments VALUES
              ('a', 'first', 'control', 100), ('b', 'next', 'control', 100),
              ('c', 'last', 'treatment', 100);
        """)

    def result(self, *events):
        self.db.executemany(
            "INSERT INTO events(account_id, order_id, kind, occurred_at) VALUES (?,?,?,?)",
            events,
        )
        return self.db.execute(QUERY).fetchall()

    def test_abandonment_remains_in_denominator(self):
        self.assertEqual(self.result()[0], ("control", 2, 0, 0, 0, 0, 0))

    def test_repeated_events_count_once(self):
        rows = self.result(*([("a", "first", "paid", 100),
                              ("a", "first", "payment_help", 110)] * 3))
        self.assertEqual(rows[0], ("control", 2, 1, 1, 0, .5, .5))

    def test_order_account_and_window_must_match(self):
        rows = self.result(("a", "first", "paid", 99), ("a", "other", "paid", 101),
                           ("b", "first", "payment_help", 101),
                           ("a", "first", "paid", 100 + 86400),
                           ("a", "first", "payment_help", 100 + 604800))
        self.assertEqual(rows[0], ("control", 2, 0, 0, 0, 0, 0))

    def test_treatment_and_incident_stay_separate(self):
        rows = self.result(("c", "last", "paid", 99 + 86400),
                           ("c", "last", "payment_help", 99 + 604800),
                           ("c", "last", "duplicate_confirmed", 110))
        self.assertEqual(rows[1], ("treatment", 1, 1, 1, 1, 1, 1))
        self.assertEqual(rows[0][2:5], (0, 0, 0))


if __name__ == "__main__":
    unittest.main()
