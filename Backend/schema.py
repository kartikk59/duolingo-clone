"""Database schema, migrations, and content seeding.

Kept separate from ``database.py`` so storage setup can be read (and
changed) without scrolling through runtime user/payload code.
"""

from __future__ import annotations

import json
import sqlite3

from seed_data import UNITS

SCHEMA_SQL = """
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL DEFAULT 'Learner',
    email TEXT UNIQUE,
    password_hash TEXT,
    course TEXT NOT NULL DEFAULT 'Spanish',
    xp INTEGER NOT NULL DEFAULT 0,
    gems INTEGER NOT NULL DEFAULT 500,
    hearts INTEGER NOT NULL DEFAULT 5,
    hearts_updated TEXT NOT NULL DEFAULT '',
    streak INTEGER NOT NULL DEFAULT 0,
    last_practice TEXT,
    daily_xp INTEGER NOT NULL DEFAULT 0,
    daily_date TEXT NOT NULL DEFAULT '',
    level INTEGER,
    start_path TEXT,
    onboarded INTEGER NOT NULL DEFAULT 0,
    is_demo INTEGER NOT NULL DEFAULT 0,
    super INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS units (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    section INTEGER NOT NULL,
    unit_number INTEGER NOT NULL,
    color TEXT NOT NULL,
    position INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS lessons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    unit_id INTEGER NOT NULL REFERENCES units(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    icon TEXT NOT NULL DEFAULT 'star',
    xp_reward INTEGER NOT NULL DEFAULT 10,
    position INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS exercises (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    prompt TEXT NOT NULL,
    question TEXT NOT NULL,
    options TEXT NOT NULL DEFAULT '[]',
    answer TEXT NOT NULL,
    hint TEXT NOT NULL DEFAULT '',
    position INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS completions (
    user_id INTEGER NOT NULL,
    lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    completed_at TEXT NOT NULL,
    best_score INTEGER NOT NULL DEFAULT 100,
    PRIMARY KEY (user_id, lesson_id)
);
"""


def create_tables(conn: sqlite3.Connection) -> None:
    conn.executescript(SCHEMA_SQL)


def migrate_user_columns(conn: sqlite3.Connection) -> None:
    columns = {
        row["name"] for row in conn.execute("PRAGMA table_info(users)").fetchall()
    }
    additions = {
        "email": "TEXT",
        "password_hash": "TEXT",
        "is_demo": "INTEGER NOT NULL DEFAULT 0",
        "super": "INTEGER NOT NULL DEFAULT 0",
    }

    with conn:
        for column, definition in additions.items():
            if column not in columns:
                conn.execute(f"ALTER TABLE users ADD COLUMN {column} {definition}")

        conn.execute(
            "CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email ON users(email)"
        )


def insert_exercise(
    conn: sqlite3.Connection,
    lesson_id: int,
    exercise_position: int,
    exercise: dict,
) -> None:
    conn.execute(
        """
        INSERT INTO exercises
            (lesson_id, type, prompt, question, options, answer, hint, position)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            lesson_id,
            exercise["type"],
            exercise["prompt"],
            exercise["question"],
            json.dumps(exercise["options"]),
            exercise["answer"],
            exercise["hint"],
            exercise_position,
        ),
    )


def seed_content(conn: sqlite3.Connection) -> None:
    count = conn.execute("SELECT COUNT(*) AS c FROM units").fetchone()["c"]
    if count:
        return

    with conn:
        for unit_position, unit in enumerate(UNITS):
            cursor = conn.execute(
                "INSERT INTO units (title, section, unit_number, color, position) VALUES (?, ?, ?, ?, ?)",
                (
                    unit["title"],
                    unit["section"],
                    unit["unit_number"],
                    unit["color"],
                    unit_position,
                ),
            )
            unit_id = cursor.lastrowid

            for lesson_position, lesson in enumerate(unit["lessons"]):
                cursor = conn.execute(
                    "INSERT INTO lessons (unit_id, title, icon, xp_reward, position) VALUES (?, ?, ?, ?, ?)",
                    (unit_id, lesson["title"], lesson["icon"], 10, lesson_position),
                )
                lesson_id = cursor.lastrowid

                for exercise_position, exercise in enumerate(lesson["exercises"]):
                    insert_exercise(conn, lesson_id, exercise_position, exercise)


def ensure_first_lesson_variety(conn: sqlite3.Connection) -> None:
    """Keep lesson 1 as a showcase of every exercise type.

    Existing databases are upgraded in place so accounts and completions are
    preserved when new exercise types are added to the seed.
    """
    required = {"choice", "translate", "fill", "wordbank", "match"}

    first_lesson = conn.execute(
        """
        SELECT lessons.id AS id
        FROM lessons JOIN units ON units.id = lessons.unit_id
        ORDER BY units.position, lessons.position
        LIMIT 1
        """
    ).fetchone()
    if first_lesson is None:
        return

    lesson_id = first_lesson["id"]
    types = {
        row["type"]
        for row in conn.execute(
            "SELECT DISTINCT type FROM exercises WHERE lesson_id = ?",
            (lesson_id,),
        ).fetchall()
    }
    if required <= types:
        return

    exercises = UNITS[0]["lessons"][0]["exercises"]
    with conn:
        conn.execute("DELETE FROM exercises WHERE lesson_id = ?", (lesson_id,))
        for exercise_position, exercise in enumerate(exercises):
            insert_exercise(conn, lesson_id, exercise_position, exercise)
