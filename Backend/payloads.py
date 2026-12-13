"""API payload builders.

Turns database rows into the camelCase JSON the frontend consumes.
"""

from __future__ import annotations

import json
import sqlite3

from database import HEART_REGEN_HOURS, MAX_HEARTS, refresh_user


def state_payload(conn: sqlite3.Connection, user_id: int) -> dict:
    user = refresh_user(conn, user_id)
    completed = conn.execute(
        "SELECT COUNT(*) AS c FROM completions WHERE user_id = ?", (user_id,)
    ).fetchone()["c"]

    return {
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "course": user["course"],
            "xp": user["xp"],
            "gems": user["gems"],
            "hearts": user["hearts"],
            "streak": user["streak"],
            "dailyXp": user["daily_xp"],
            "dailyGoal": 10,
            "level": user["level"],
            "startPath": user["start_path"],
            "onboarded": bool(user["onboarded"]),
            "lessonsCompleted": completed,
            "isGuest": user_id == 1 and not user["email"],
            "super": bool(user["super"]),
            "joinedAt": user["created_at"],
            "league": "Bronze League",
            "top3Finishes": 0,
        },
        "settings": {
            "maxHearts": MAX_HEARTS,
            "heartRegenHours": HEART_REGEN_HOURS,
            "refillCost": 100,
            "gemsPerPurchase": 100,
            "gemPriceInr": 20,
        },
    }


def course_payload(conn: sqlite3.Connection, user_id: int) -> dict:
    completed_ids = {
        row["lesson_id"]
        for row in conn.execute(
            "SELECT lesson_id FROM completions WHERE user_id = ?", (user_id,)
        ).fetchall()
    }

    units = []
    for unit in conn.execute("SELECT * FROM units ORDER BY position").fetchall():
        lessons = []
        for lesson in conn.execute(
            "SELECT * FROM lessons WHERE unit_id = ? ORDER BY position",
            (unit["id"],),
        ).fetchall():
            lessons.append(
                {
                    "id": lesson["id"],
                    "unitId": unit["id"],
                    "title": lesson["title"],
                    "icon": lesson["icon"],
                    "xpReward": lesson["xp_reward"],
                    "completed": lesson["id"] in completed_ids,
                }
            )

        units.append(
            {
                "id": unit["id"],
                "title": unit["title"],
                "section": unit["section"],
                "unitNumber": unit["unit_number"],
                "color": unit["color"],
                "lessons": lessons,
            }
        )

    return {"units": units}


def lesson_payload(conn: sqlite3.Connection, lesson_id: int) -> dict | None:
    lesson = conn.execute(
        """
        SELECT lessons.*, units.title AS unit_title, units.unit_number
        FROM lessons JOIN units ON units.id = lessons.unit_id
        WHERE lessons.id = ?
        """,
        (lesson_id,),
    ).fetchone()

    if lesson is None:
        return None

    exercises = []
    for row in conn.execute(
        "SELECT * FROM exercises WHERE lesson_id = ? ORDER BY position",
        (lesson_id,),
    ).fetchall():
        exercises.append(
            {
                "id": row["id"],
                "type": row["type"],
                "prompt": row["prompt"],
                "question": row["question"],
                "options": json.loads(row["options"]),
                "answer": row["answer"],
                "hint": row["hint"],
            }
        )

    return {
        "id": lesson["id"],
        "title": lesson["title"],
        "unitTitle": lesson["unit_title"],
        "unitNumber": lesson["unit_number"],
        "xpReward": lesson["xp_reward"],
        "exercises": exercises,
    }


def leaderboard_payload(conn: sqlite3.Connection, user_id: int) -> dict:
    rows = conn.execute(
        """
        SELECT id, name, xp, streak, is_demo
        FROM users
        WHERE email IS NOT NULL OR id = ?
        ORDER BY xp DESC, id ASC
        """,
        (user_id,),
    ).fetchall()

    entries = []
    for position, row in enumerate(rows[:10], start=1):
        entries.append(
            {
                "rank": position,
                "id": row["id"],
                "name": row["name"],
                "xp": row["xp"],
                "streak": row["streak"],
                "isCurrent": row["id"] == user_id,
                "isDemo": bool(row["is_demo"]),
            }
        )

    current_rank = next(
        (index for index, row in enumerate(rows, start=1) if row["id"] == user_id),
        None,
    )

    return {
        "league": "Bronze League",
        "entries": entries,
        "rank": current_rank,
        "totalPlayers": len(rows),
    }
