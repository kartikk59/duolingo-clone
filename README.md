# Duolingo Clone

Next.js frontend + FastAPI/SQLite backend. Lessons, XP, hearts, gems, streaks, shop, quests, leaderboard, profile, and JWT auth. Works as a guest before signing in.

## Setup

**Backend** (port 8000):

```powershell
cd Backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app:app --reload --port 8000
```

Docs: http://localhost:8000/docs. `duolingo.db` is created and seeded on first start (delete it to re-seed).

**Frontend** (port 3000):

```powershell
cd duolingo
npm install
npm run dev
```

Open http://localhost:3000. Optional: set `NEXT_PUBLIC_API_URL` (default `http://localhost:8000`). Production: `npm run build && npm start`.

## Architecture

```
Browser → Next.js App Router pages/components (app/)
        → app/lib/api.ts (fetch + JWT in localStorage)
        → FastAPI routes (Backend/app.py)
        → payloads.py (camelCase JSON shaping)
        → database.py (users, progress rules) → schema.py (tables, seeding) → SQLite
```

**Backend files:** `app.py` (HTTP endpoints), `payloads.py` (response builders), `database.py` (connection, users, lazy streak/heart regen), `schema.py` (schema + seed), `seed_data.py` (Spanish content), `auth.py` (PBKDF2 + JWT).

**Frontend files:** `app/<route>/page.tsx` per screen; `app/components/learn/` holds `LearnApp`, `LearningPath` (+ `LessonNode`, `UnitBanner`, `GuidebookModal`), `LessonPlayer` (+ `LessonFooter`, `LessonComplete`, `HeartsModal`, `exercises/*`), `Sidebar`, `MobileNav`, `TopStats`, `RightRail`; shared UI in `app/components/`; `app/lib/api.ts` types + HTTP, `fallback.ts` offline demo data, `sounds.ts` audio.

Layout: sidebar on desktop (≥1024px), fixed bottom tab bar on mobile. Lesson routes and auth/marketing pages hide the bottom nav.

## Database schema

```
users ──< completions >── lessons ──< exercises
                            └── units
```

| Table | Key columns |
| --- | --- |
| `users` | `id` (1 = guest), `name`, `email` UNIQUE, `password_hash`, `course`, `xp`, `gems`, `hearts`, `hearts_updated`, `streak`, `last_practice`, `daily_xp`, `daily_date`, `level`, `start_path`, `onboarded`, `is_demo`, `super`, `created_at` |
| `units` | `id`, `title`, `section`, `unit_number`, `color`, `position` |
| `lessons` | `id`, `unit_id` → units, `title`, `icon`, `xp_reward`, `position` |
| `exercises` | `id`, `lesson_id` → lessons, `type` (`choice`/`translate`/`fill`/`wordbank`/`match`), `prompt`, `question`, `options` (JSON), `answer` (`|` = alternatives), `hint`, `position` |
| `completions` | `(user_id, lesson_id)` PK, `completed_at`, `best_score`; replays refresh the row |

Seed: 3 units × 4 lessons, 67 exercises. Lesson 1 contains all 5 exercise types. Streaks, daily XP resets, and heart regeneration (1 per 4h, max 5) are applied lazily when user state is read.

## API overview

Auth: `Authorization: Bearer <token>`; no token = guest user id `1`. All mutations return the full `{ user, settings }` state.

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create account → `{ token, state }` |
| POST | `/api/auth/login` | Sign in → `{ token, state }` |
| GET | `/api/auth/me` | Current user state |
| GET | `/api/state` | XP, gems, hearts, streak, daily XP, settings |
| GET | `/api/course` | Units + lessons with completion flags |
| GET | `/api/lessons/{id}` | Lesson with exercises |
| GET | `/api/leaderboard` | Bronze league standings |
| POST | `/api/lessons/{id}/complete` | Award XP, save completion, update streak |
| POST | `/api/hearts/lose` | Lose a heart (no-op with Super) |
| POST | `/api/hearts/refill` | Refill hearts for gems |
| POST | `/api/shop/gems` | Simulated gem purchase (+100) |
| POST | `/api/shop/super` | Activate Super (unlimited hearts demo) |
| POST | `/api/onboarding` | Save level + start path |
| POST | `/api/reset` | Reset progress |

Read endpoints are REST-style; mutations are action endpoints (RPC-over-HTTP), which keeps each UI action a single round trip.
