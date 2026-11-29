# Coy – Discover tab (SDE Intern Assignment, Part B)

A swipe-based **Discover** tab (like Bumble / Tinder) built as a standalone app.
Bottom tab bar: **Home** (blank placeholder) and **Discover**.

## Features
- 30 seeded profiles (name, age, photo, bio, city, interests). 8 of them already liked you, so matches are easy to demo.
- One card at a time. Swipe right = Like, left = Pass. **Drag** on mobile (and with the mouse), or use the **buttons** on desktop.
- Smooth card animation, **LIKE / NOPE** labels while dragging, buttons locked while a swipe is saving.
- A swiped profile never comes back (saved in the database).
- **"It's a match!"** screen only when both users liked each other.
- **Matches** view with all mutual matches.
- Empty state when no profiles are left. Friendly error message if the server is down (the card stays).

## Privacy promise (who liked you stays hidden)
- `GET /feed` sends only profile fields (id, name, age, photo, bio, city, interests). It never says who liked you.
- `POST /swipe` only returns `matched: true` when it is mutual. Nothing else is revealed.
- A match is created only if the other person's **Like** already exists.

## Tech stack
- Frontend: React (Vite), plain CSS, mobile-first
- Backend: Node.js + Express (CommonJS), MVC (routes -> controllers -> models)
- Database: MySQL with Sequelize
- No login: one logged-in user (`CURRENT_USER_ID`, default `1`)

## Run it

### 1. Backend
```bash
cd coy_app/backend
npm install
cp .env.example .env        # then fill in your database details
npm run seed:reset          # creates tables + 31 users (1 you + 30 profiles)
npm run dev                 # or: node server.js
```
Backend runs on http://localhost:8000.

> `npm run seed:reset` deletes ALL users, swipes and matches, then adds fresh data.
> If the logged-in user's id is not 1, set `CURRENT_USER_ID` in `.env`.

### 2. Frontend
```bash
cd coy_app/frontend
npm install
npm run dev
```
Open the link Vite prints. To use another backend address, set `VITE_API_URL` in `frontend/.env`.

## API

| Method | URL | What it does |
|---|---|---|
| GET | `/feed` | Profiles the user has not swiped on yet |
| POST | `/swipe` | Body `{ "to_user_id": 5, "action": "Like" }` (or `"Pass"`). Returns `{ matched: true/false }` |
| GET | `/matches` | Mutual matches (newest first) |

Errors: `400` bad input, `404` user not found, `409` already swiped, `500` server error.

## Postman tests
1. `GET http://localhost:8000/feed` -> 30 profiles, none of them you.
2. `POST http://localhost:8000/swipe` with `{ "to_user_id": 2, "action": "Like" }` -> `matched: true` (Aanya already liked you).
3. Send the same request again -> `409`.
4. `GET http://localhost:8000/matches` -> Aanya is listed.
5. `GET /feed` again -> Aanya is gone.

## How the swipe works (easy explanation)
1. The card position is one React state: `offsetX`. The card style is `translateX(offsetX)` + a small rotate.
2. While dragging, `offsetX` follows the finger. On release, if it moved more than 100px it calls `handleSwipe`.
3. `handleSwipe` first calls `POST /swipe`. **Only after the database saved it**, the card flies off the screen.
4. If the request fails, the card goes back to the center and an error is shown.
5. `isSwiping` stops double clicks while the request is running.
6. After 400ms the first profile is removed from the list, so the next one shows.

## Folder map
```
coy_app/
  backend/
    config/       db.js, currentUser.js, profileFields.js
    models/       User, Swipe, Match (+ Association.js)
    controllers/  feedController, swipeController, matchController
    routes/       feedRoutes, swipeRoutes, matchRoutes
    seed/         seedUsers.js
  frontend/src/
    App.jsx                  tab bar + tabs
    api.js                   all backend calls
    components/              TabBar, Discover, SwipeDeck, ProfileCard,
                             MatchPopup, Matches, Avatar
```

Part A (two feature ideas) is in `PART_A_FEATURES.md`.
