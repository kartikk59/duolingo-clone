"""SQLite storage for the Duolingo clone.

Progress is stored per user. User id 1 is the guest learner used before
signing in; every registered account gets its own row and completions.

Schema/seeding lives in ``schema.py`` and API payload shaping in
``payloads.py`` so this module stays focused on connection and users.
"""

from __future__ import annotations

import os
import sqlite3
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

import schema

# Hosted platforms (Render/Railway/Fly) have an ephemeral filesystem, so point
# DUOLINGO_DB at a mounted disk to keep accounts and progress across restarts.
DB_PATH = Path(
    os.environ.get("DUOLINGO_DB") or Path(__file__).parent / "duolingo.db"
)

HEART_REGEN_HOURS = 4
MAX_HEARTS = 5

DEMO_LEARNERS = [
    ("Sofía", "sofia@demo.duolingo", 1480, 12, 30),
    ("Kenji", "kenji@demo.duolingo", 1230, 9, 18),
    ("Aisha", "aisha@demo.duolingo", 960, 7, 10),
    ("Lucas", "lucas@demo.duolingo", 640, 5, 6),
    ("Mia", "mia@demo.duolingo", 410, 4, 3),
    ("Noah", "noah@demo.duolingo", 180, 2, 1),
]


def now() -> datetime:
    return datetime.now(timezone.utc)


def today() -> str:
    return date.today().isoformat()


def connect() -> sqlite3.Connection:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db() -> None:
    conn = connect()
    try:
        with conn:
            schema.create_tables(conn)

        schema.migrate_user_columns(conn)
        schema.seed_content(conn)
       
        ensure_guest(conn)
        seed_demo_learners(conn)
    finally:
        conn.close()


def ensure_guest(conn: sqlite3.Connection) -> None:
    exists = conn.execute("SELECT id FROM users WHERE id = 1").fetchone()
    if exists is None:
        with conn:
            conn.execute(
                """
                INSERT INTO users
                    (id, name, hearts_updated, daily_date, created_at)
                VALUES (1, 'Learner', ?, ?, ?)
                """,
                (now().isoformat(), today(), now().isoformat()),
            )


def seed_demo_learners(conn: sqlite3.Connection) -> None:
    count = conn.execute(
        "SELECT COUNT(*) AS c FROM users WHERE is_demo = 1"
    ).fetchone()["c"]
    if count:
        return

    with conn:
        for name, email, xp, streak, _lessons in DEMO_LEARNERS:
            conn.execute(
                """
                INSERT INTO users
                    (name, email, xp, streak,
                     hearts, hearts_updated, daily_date, is_demo, created_at)
                VALUES (?, ?, ?, ?, 5, ?, ?, 1, ?)
                """,
                (
                    name,
                    email,
                    xp,
                    streak,
                    now().isoformat(),
                    today(),
                    now().isoformat(),
                ),
            )


def create_user(
    conn: sqlite3.Connection,
    name: str,
    email: str,
    password_hash: str,
) -> sqlite3.Row:
    with conn:
        cursor = conn.execute(
            """
            INSERT INTO users
                (name, email, password_hash, hearts_updated, daily_date, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                name,
                email,
                password_hash,
                now().isoformat(),
                today(),
                now().isoformat(),
            ),
        )
    return conn.execute(
        "SELECT * FROM users WHERE id = ?", (cursor.lastrowid,)
    ).fetchone()


def find_user_by_email(conn: sqlite3.Connection, email: str) -> sqlite3.Row | None:
    return conn.execute(
        "SELECT * FROM users WHERE lower(email) = lower(?)", (email,)
    ).fetchone()


def refresh_user(conn: sqlite3.Connection, user_id: int) -> sqlite3.Row:
    """Apply lazy daily-XP reset, streak break, and heart regeneration."""
    user = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
    if user is None:
        ensure_guest(conn)
        user = conn.execute("SELECT * FROM users WHERE id = 1").fetchone()

    updates: dict[str, object] = {}

    if user["daily_date"] != today():
        updates["daily_xp"] = 0
        updates["daily_date"] = today()

    # A streak survives only when the last practice was today or yesterday.
    last_practice = user["last_practice"]
    yesterday = (date.today() - timedelta(days=1)).isoformat()
    if last_practice and last_practice < yesterday and user["streak"]:
        updates["streak"] = 0

    hearts = int(user["hearts"])
    updated_raw = user["hearts_updated"]
    updates_needed = bool(updates)

    if hearts < MAX_HEARTS and updated_raw:
        try:
            updated = datetime.fromisoformat(updated_raw)
        except ValueError:
            updated = now()

        elapsed = now() - updated
        intervals = int(elapsed.total_seconds() // (HEART_REGEN_HOURS * 3600))

        if intervals > 0:
            hearts = min(MAX_HEARTS, hearts + intervals)
            if hearts >= MAX_HEARTS:
                updates["hearts_updated"] = now().isoformat()
            else:
                updates["hearts_updated"] = (
                    updated + timedelta(hours=intervals * HEART_REGEN_HOURS)
                ).isoformat()
            updates["hearts"] = hearts
            updates_needed = True

    if updates_needed:
        with conn:
            assignments = ", ".join(f"{key} = ?" for key in updates)
            conn.execute(
                f"UPDATE users SET {assignments} WHERE id = ?",
                (*updates.values(), user_id),
            )
        user = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()

    return user
