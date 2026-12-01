# Quiz App

A timed, multi-round quiz app. Users register, pick a quiz, and answer questions round by round while the server tracks the clock and the score. Admins create quizzes, rounds and questions. A leaderboard ranks players by their highest score.

- **Backend:** Node.js, Express 5, MongoDB (Mongoose), JWT in httpOnly cookies
- **Frontend:** single-file vanilla JS app in `client/index.html`

## How a quiz works

1. The player logs in. The server sets an httpOnly `refreshToken` cookie.
2. `GET /sessions/start/:quizId` creates a `QuizAttempt` and sets a signed session cookie. The quiz has an overall time limit and each round has its own.
3. The player fetches the current round's questions (answers are never sent), then submits one answer per question.
4. The server checks the answer, adds the points and returns the new score. When a round's timer runs out, the next round opens automatically on the next request.
5. `GET /sessions/end-session` (or running out of time or rounds) finalizes the attempt and updates the user's `highestScore`.

## Setup

```bash
npm install
cp _env .env        # then fill in the values below
npm run dev
```

### Environment variables

| Variable | Purpose |
| :--- | :--- |
| `PORT` | Port the server listens on |
| `MONGODB_URI` | MongoDB connection string |
| `REFRESH_TOKEN_SECRET` | Signs the login token |
| `REFRESH_TOKEN_EXPIRY` | Login token lifetime, e.g. `7d` |
| `SESSION_TOKEN_SECRET` | Signs the quiz session token |
| `NODE_ENV` | Set to `production` to mark cookies `secure` |

`src/constant.js` must export `DB_NAME` and `COOKIE_NAME`. `COOKIE_NAME` must be `quizSession`, because `session.middleware.js` reads that exact cookie name.

### Running the frontend

Easiest: let Express serve it, so cookies and API share one origin.

```js
// in app.js
app.use(express.static("client"));
```

Open `http://localhost:<PORT>/`. If you host the frontend elsewhere, set `API_BASE` at the top of `client/index.html` and enable CORS with credentials:

```js
app.use(cors({ origin: "http://your-frontend-origin", credentials: true }));
```

## API reference

Base path assumed: `/api/v1`. Check the `app.use(...)` lines in your `app.js` and adjust `API_BASE` in the frontend if yours differ.

Responses use `{ statusCode, data, message }`. Cookie auth is required wherever "Auth" is marked.

### Users — `/users`

| Method | Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| POST | `/register` | – | Body: `userName`, `email`, `password` |
| POST | `/login` | – | Body: `email`, `password`. Sets the `refreshToken` cookie |
| GET | `/logout` | Yes | Clears the cookie |
| GET | `/currentUser` | Yes | Current profile, including `highestScore` |
| POST | `/changePassword` | Yes | Body: `updatePassword` |
| PATCH | `/updateUser` | Yes | Body: `userName` |

### Quizzes — `/quizzes`

| Method | Path | Description |
| :--- | :--- | :--- |
| GET | `/listQuizzes?category=&difficulty=&page=&limit=` | List quizzes without rounds |
| GET | `/listQuizzesRounds/:quizId` | Quiz with its rounds, without questions |
| GET | `/listQuizzesRoundsQuestion/:quizId/round?roundName=` | Questions for a round, without answer keys |

### Sessions — `/sessions`

| Method | Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| GET | `/start/:quizId` | Yes | Start an attempt and set the session cookie |
| GET | `/current-round` | Yes + session | Questions for the active round and the deadlines |
| POST | `/submit-answer` | Yes + session | Body: `questionId`, `selectedOptionId`. Returns `isCorrect`, `pointsEarned`, `currentScore` |
| GET | `/end-session` | Yes + session | Finish the attempt and update `highestScore` |

### Leaderboard — `/leaderboard`

| Method | Path | Description |
| :--- | :--- | :--- |
| GET | `/` | All users sorted by `highestScore`, descending |

### Admin — `/admin` (role must be `Admin`)

| Method | Path | Description |
| :--- | :--- | :--- |
| POST | `/` | Create a quiz: `quizName`, `category`, `difficulty`, `durationSec` |
| POST | `/:quizId/rounds` | Add a round: `roundName`, `durationSec` |
| POST | `/:quizId/rounds/:roundId/questions` | Add a question: `questionText`, `options[{ text, isCorrect }]`, `points` |

Categories: Science, Literature, Sports, History, Geography, Others. Difficulties: Easy, Medium, Hard.

## Project layout

```text
src/
├── controllers/   admin, quiz, ranking, session, user
├── middlewares/   auth, adminauth, session
├── models/        quiz, quizAttempt, user
├── routes/        admin, quiz, ranking, session, user
├── db/index.js
└── index.js
client/
└── index.html
```

## Known issues to fix before deploying

These come from the code review and affect correctness or security:

- Registration accepts `role` from the request body, so anyone can create an admin.
- `generateRefreshToken` in the user model is `async`, so a Promise is saved as the token.
- The session token's `expiresIn` mixes milliseconds and seconds.
- A question can be answered repeatedly; the `answered` check in `submitAnswer` is never enforced.
- The refresh token is used as the access token and is not checked against the stored value.
- `console.log(user)` in login prints the password hash.
