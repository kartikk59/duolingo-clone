"""FastAPI backend for the Duolingo clone.

Run from the Backend folder:
    .\\venv\\Scripts\\Activate.ps1
    uvicorn app:app --reload --port 8000
"""

from __future__ import annotations

import re
from contextlib import asynccontextmanager
from datetime import date, timedelta

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import auth
import database as db
from payloads import (
    course_payload,
    leaderboard_payload,
    lesson_payload,
    state_payload,
)

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


@asynccontextmanager
async def lifespan(_: FastAPI):
    db.init_db()
    yield


app = FastAPI(title="Duolingo Clone API", version="1.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class RegisterIn(BaseModel):
    name: str
    email: str
    password: str


class LoginIn(BaseModel):
    email: str
    password: str


class CompleteIn(BaseModel):
    xp: int = 10


class OnboardingIn(BaseModel):
    level: int | None = None
    start_path: str = "scratch"


class RefillIn(BaseModel):
    cost: int | None = None


class GemsIn(BaseModel):
    amount: int = 100


@app.get("/")
def root():
    return {"service": "duolingo-clone-api", "docs": "/docs"}


@app.get("/health")
@app.get("/api/health")
def health():
    return {"ok": True}


# ---------------------------------------------------------------------------
# Auth
# ---------------------------------------------------------------------------


@app.post("/api/auth/register")
def register(body: RegisterIn):
    name = body.name.strip()
    email = body.email.strip().lower()
    password = body.password

    if not name or len(name) > 40:
        raise HTTPException(status_code=400, detail="Name must be 1-40 characters")
    if not EMAIL_RE.match(email):
        raise HTTPException(status_code=400, detail="Enter a valid email address")
    if len(password) < 6:
        raise HTTPException(
            status_code=400, detail="Password must be at least 6 characters"
        )

    conn = db.connect()
    try:
        if db.find_user_by_email(conn, email) is not None:
            raise HTTPException(
                status_code=400, detail="An account with this email already exists"
            )

        user = db.create_user(conn, name, email, auth.hash_password(password))
        return {
            "token": auth.create_token(user["id"]),
            "state": state_payload(conn, user["id"]),
        }
    finally:
        conn.close()


@app.post("/api/auth/login")
def login(body: LoginIn):
    email = body.email.strip().lower()

    conn = db.connect()
    try:
        user = db.find_user_by_email(conn, email)
        if user is None or not auth.verify_password(body.password, user["password_hash"]):
            raise HTTPException(
                status_code=401, detail="Incorrect email or password"
            )

        return {
            "token": auth.create_token(user["id"]),
            "state": state_payload(conn, user["id"]),
        }
    finally:
        conn.close()


@app.get("/api/auth/me")
def me(user_id: int = Depends(auth.required_user_id)):
    conn = db.connect()
    try:
        return state_payload(conn, user_id)
    finally:
        conn.close()


# ---------------------------------------------------------------------------
# Learner state / content
# ---------------------------------------------------------------------------


@app.get("/api/state")
def state(user_id: int = Depends(auth.current_user_id)):
    conn = db.connect()
    try:
        return state_payload(conn, user_id)
    finally:
        conn.close()


@app.get("/api/course")
def course(user_id: int = Depends(auth.current_user_id)):
    conn = db.connect()
    try:
        return course_payload(conn, user_id)
    finally:
        conn.close()


@app.get("/api/lessons/{lesson_id}")
def lesson(lesson_id: int):
    conn = db.connect()
    try:
        payload = lesson_payload(conn, lesson_id)
        if payload is None:
            raise HTTPException(status_code=404, detail="Lesson not found")
        return payload
    finally:
        conn.close()


@app.get("/api/leaderboard")
def leaderboard(user_id: int = Depends(auth.current_user_id)):
    conn = db.connect()
    try:
        return leaderboard_payload(conn, user_id)
    finally:
        conn.close()


# ---------------------------------------------------------------------------
# Progress
# ---------------------------------------------------------------------------


@app.post("/api/lessons/{lesson_id}/complete")
def complete_lesson(
    lesson_id: int,
    body: CompleteIn,
    user_id: int = Depends(auth.current_user_id),
):
    conn = db.connect()
    try:
        if lesson_payload(conn, lesson_id) is None:
            raise HTTPException(status_code=404, detail="Lesson not found")

        user = db.refresh_user(conn, user_id)
        earned = max(0, min(body.xp, 30))
        today_str = date.today().isoformat()
        yesterday = (date.today() - timedelta(days=1)).isoformat()
        last = user["last_practice"]

        if last == today_str:
            streak = user["streak"] or 1
        elif last == yesterday:
            streak = (user["streak"] or 0) + 1
        else:
            streak = 1

        with conn:
            conn.execute(
                """
                INSERT INTO completions (user_id, lesson_id, completed_at)
                VALUES (?, ?, ?)
                ON CONFLICT(user_id, lesson_id)
                DO UPDATE SET completed_at = excluded.completed_at
                """,
                (user_id, lesson_id, db.now().isoformat()),
            )
            conn.execute(
                """
                UPDATE users
                SET xp = xp + ?, daily_xp = daily_xp + ?, daily_date = ?,
                    streak = ?, last_practice = ?
                WHERE id = ?
                """,
                (earned, earned, today_str, streak, today_str, user_id),
            )

        payload = state_payload(conn, user_id)
        payload["earnedXp"] = earned
        return payload
    finally:
        conn.close()


@app.post("/api/hearts/lose")
def lose_heart(user_id: int = Depends(auth.current_user_id)):
    conn = db.connect()
    try:
        user = db.refresh_user(conn, user_id)
        if user["super"]:
            return state_payload(conn, user_id)

        hearts = int(user["hearts"])
        if hearts > 0:
            with conn:
                conn.execute(
                    "UPDATE users SET hearts = ?, hearts_updated = ? WHERE id = ?",
                    (hearts - 1, db.now().isoformat(), user_id),
                )
        return state_payload(conn, user_id)
    finally:
        conn.close()


@app.post("/api/hearts/refill")
def refill_hearts(body: RefillIn, user_id: int = Depends(auth.current_user_id)):
    conn = db.connect()
    try:
        user = db.refresh_user(conn, user_id)
        cost = body.cost if body.cost is not None else 100
        cost = max(0, min(cost, 500))

        if user["hearts"] >= db.MAX_HEARTS:
            return state_payload(conn, user_id)

        if user["gems"] < cost:
            raise HTTPException(status_code=400, detail="Not enough gems")

        with conn:
            conn.execute(
                "UPDATE users SET hearts = ?, gems = gems - ?, hearts_updated = ? WHERE id = ?",
                (db.MAX_HEARTS, cost, db.now().isoformat(), user_id),
            )
        return state_payload(conn, user_id)
    finally:
        conn.close()


@app.post("/api/shop/gems")
def buy_gems(body: GemsIn, user_id: int = Depends(auth.current_user_id)):
    """Simulated gem purchase (100 gems for ₹20 in the UI)."""
    conn = db.connect()
    try:
        amount = max(0, min(body.amount, 1000))
        with conn:
            conn.execute(
                "UPDATE users SET gems = gems + ? WHERE id = ?",
                (amount, user_id),
            )
        return state_payload(conn, user_id)
    finally:
        conn.close()


@app.post("/api/shop/super")
def activate_super(user_id: int = Depends(auth.current_user_id)):
    """Activate Super (demo free trial) for unlimited hearts."""
    conn = db.connect()
    try:
        with conn:
            conn.execute(
                """UPDATE users
                   SET super = 1, hearts = ?, hearts_updated = ?
                   WHERE id = ?""",
                (db.MAX_HEARTS, db.now().isoformat(), user_id),
            )
        return state_payload(conn, user_id)
    finally:
        conn.close()


@app.post("/api/onboarding")
def onboarding(body: OnboardingIn, user_id: int = Depends(auth.current_user_id)):
    start_path = (
        body.start_path if body.start_path in {"scratch", "level"} else "scratch"
    )
    conn = db.connect()
    try:
        with conn:
            conn.execute(
                "UPDATE users SET level = ?, start_path = ?, onboarded = 1 WHERE id = ?",
                (body.level, start_path, user_id),
            )
        return state_payload(conn, user_id)
    finally:
        conn.close()


@app.post("/api/reset")
def reset(user_id: int = Depends(auth.current_user_id)):
    conn = db.connect()
    try:
        with conn:
            conn.execute("DELETE FROM completions WHERE user_id = ?", (user_id,))
            conn.execute(
                """
                UPDATE users
                SET xp = 0, gems = 500, hearts = 5, hearts_updated = ?,
                    streak = 0, last_practice = NULL, daily_xp = 0, daily_date = ?,
                    super = 0
                WHERE id = ?
                """,
                (db.now().isoformat(), date.today().isoformat(), user_id),
            )
        return state_payload(conn, user_id)
    finally:
        conn.close()
