# Quiz App Backend API

REST API backend specification for a multi-round quiz application with server-authoritative gameplay sessions, streak/point scoring, and real-time or asynchronous ranking and leaderboard updates.

- **Base URL:** `/api/v1`
- **HTTP Conventions:** `POST` for actions and creations, `GET` for reads, `PATCH`/`PUT` for updates, `DELETE` for removals.

---

## Architecture & Integrity Principles

- **Never trust client scores:** The server validates answers, checks response timestamps against round timers, computes points, streak bonuses, and rank deltas, and returns authoritative state from `POST /sessions/:sessionId/answers` and `POST /sessions/:sessionId/complete`.
- **No answer leakage during discovery:** Quiz and round discovery endpoints expose metadata, rules, and round structure without leaking answer keys or point solutions prior to gameplay.
- **Idempotency:** Answer submissions enforce idempotency via an `Idempotency-Key` / `idempotencyKey` or `(sessionId, questionId)` uniqueness check so network retries never double-count points or advance state twice.
- **Atomic rank updates:** Completing a round (`POST /sessions/:sessionId/complete`) locks the session score and updates user XP/rating and leaderboard standings within a single database transaction (or via a deduplicated event/queue consumer).

---

## API Endpoint Reference

### 1. Authentication & User Profile

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Create a new user account and initialize starting rank/rating. |
| `POST` | `/api/v1/auth/login` | Authenticate user credentials and issue access and refresh tokens. |
| `POST` | `/api/v1/auth/refresh` | Rotate or refresh an expired access token. |
| `GET` | `/api/v1/users/me` | Fetch the current authenticated user's profile, stats, current rank, and rating/XP. |
| `GET` | `/api/v1/users/:userId/stats` | View public player stats, win/completion rate, and rank history. |

### 2. Quizzes & Rounds Discovery

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/quizzes` | List available quizzes with filters for category, difficulty, or round type. |
| `GET` | `/api/v1/quizzes/:quizId` | Fetch quiz metadata and round structure without leaking correct answers. |
| `GET` | `/api/v1/quizzes/:quizId/rounds` | List rounds inside a quiz (e.g., Warm-up, Rapid Fire, Sudden Death). |

### 3. Playing a Quiz Round (Session & Gameplay)

Server-side session tracking prevents replay tampering, duplicate answer submissions, and timer manipulation.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/rounds/:roundId/sessions` | Start a new round attempt; returns `sessionId`, round rules/timer, and initial question(s). |
| `GET` | `/api/v1/sessions/:sessionId` | Resume or inspect an active round session (remaining time, question index, current score). |
| `POST` | `/api/v1/sessions/:sessionId/answers` | Submit an answer for a question; server validates answer and timestamp, calculates points/streak bonus, and returns feedback or next question. |
| `POST` | `/api/v1/sessions/:sessionId/complete` | Complete and submit the round; locks final round score, awards XP/points, and triggers ranking recalculation. |
| `POST` | `/api/v1/sessions/:sessionId/abandon` | Cancel or forfeit an in-progress round session. |

### 4. Ranking & Leaderboard

Supports global, quiz-scoped, and round-scoped standings across XP, Elo, or seasonal points, along with user-relative rank views and recalculation hooks.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/leaderboards/global` | Fetch global player rankings with pagination (`limit`, `offset`) and time windows (`daily`, `weekly`, `all-time`). |
| `GET` | `/api/v1/leaderboards/quizzes/:quizId` | Fetch rankings specific to a quiz (or round-specific via `/api/v1/leaderboards/rounds/:roundId`). |
| `GET` | `/api/v1/rankings/me` | Fetch the logged-in user's current rank position, nearby rivals, and recent rank delta (e.g., `+12` or `-3`). |
| `POST` | `/api/v1/rankings/recalculate` | Internal, admin, cron, or post-round hook to recompute or sync leaderboard standings and tiers after asynchronous score or Elo updates. |

### 5. Admin / Content Management (Optional)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/quizzes` | Create a new quiz. |
| `POST` | `/api/v1/quizzes/:quizId/rounds` | Add a round to an existing quiz. |
| `POST` | `/api/v1/rounds/:roundId/questions` | Add questions, answer options, point weights, and answer keys to a round. |

---

## Suggested Project Layout

```text
src/
├── routes/
│   ├── auth.routes.ts
│   ├── users.routes.ts
│   ├── quizzes.routes.ts
│   ├── sessions.routes.ts
│   ├── leaderboards.routes.ts
│   └── admin.routes.ts 
├── controllers/
├── services/
│   ├── session.service.ts
│   ├── scoring.service.ts
│   └── ranking.service.ts
├── middleware/
│   ├── auth.middleware.ts
│   └── idempotency.middleware.ts
└── models/