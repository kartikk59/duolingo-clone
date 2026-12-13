# Duolingo Clone API (FastAPI + SQLite)

## Run

From this `Backend` folder:

```powershell
.\venv\Scripts\Activate.ps1
uvicorn app:app --reload --port 8000
```

- API root: http://localhost:8000
- Docs: http://localhost:8000/docs
- SQLite database: `Backend/duolingo.db` (created/seeded automatically)

## Auth

Accounts are stored per user and progress (XP, gems, hearts, streak,
completions) belongs to that account. Requests authenticate with a JWT in the
`Authorization: Bearer <token>` header. Without a token the API falls back to
the shared guest learner (id `1`), so the demo still works before signing in.

| Method | Path | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Create an account, returns `{ token, state }` |
| POST | `/api/auth/login` | Sign in, returns `{ token, state }` |
| GET | `/api/auth/me` | Current signed-in user's state |

Passwords are salted PBKDF2-SHA256 hashes. Tokens are HS256 JWTs valid for 7
days. Set `DUOLINGO_JWT_SECRET` in production.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/state` | Learner XP, gems, hearts, streak, daily XP |
| GET | `/api/course` | Units + lessons with completion state |
| GET | `/api/lessons/{id}` | One lesson with its exercises |
| GET | `/api/leaderboard` | Seeded Bronze league standings |
| POST | `/api/lessons/{id}/complete` | Award XP, save completion, update streak |
| POST | `/api/hearts/lose` | Lose one heart (no-op with Super) |
| POST | `/api/hearts/refill` | Refill hearts for gems |
| POST | `/api/shop/gems` | Simulated gem purchase (+100 gems) |
| POST | `/api/shop/super` | Activate Super (unlimited hearts demo) |
| POST | `/api/onboarding` | Save level + start path |
| POST | `/api/reset` | Reset this account's progress |

## Streak rules

- Completing any lesson records today as the last practice date.
- Practicing yesterday and again today increments the streak by 1.
- Extra lessons on the same day keep the streak unchanged.
- If a whole day is missed, the streak resets to 0 on the next state load,
  and the next completed lesson starts a fresh 1-day streak.

## Content

Seeded Spanish course:

- Unit 1 — Order at a café (4 lessons)
- Unit 2 — Get around town (4 lessons)
- Unit 3 — Talk about family (4 lessons)
- 67 exercises (`choice`, `translate`, `fill`, `wordbank`, `match`)

To re-seed from scratch, stop the server and delete `duolingo.db`, then restart.
