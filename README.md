# Coy – Discover Tab

This project is my implementation of the Discover tab for the Coy SDE Intern assignment.

I built it as a standalone application where users can discover profiles, Like or Pass on them, and get a match when both users Like each other.

## Features

- 30 mock profiles with name, age, photo, bio, city and interests.
- One profile is displayed at a time.
- Swipe right to Like and left to Pass.
- Drag cards using a mouse or mobile touch.
- Like and Pass buttons for desktop users.
- A profile does not appear again after being swiped.
- A match is created only when both users Like each other.
- Separate Matches screen to view mutual matches.
- Empty state when there are no more profiles.
- Error handling if the backend is unavailable.

## Privacy

I have kept incoming Likes private.

- `GET /feed` returns only the profiles available to discover.
- It does not reveal who has already liked the logged-in user.
- `POST /swipe` returns whether a mutual match was created.
- A match is created only when both users have liked each other.

## Tech Stack

**Frontend**
- React
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- Sequelize ORM

**Database**
- MySQL

## Project Structure

```text
coy_app/
│
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   ├── currentUser.js
│   │   └── profileFields.js
│   │
│   ├── controllers/
│   │   ├── feedController.js
│   │   ├── swipeController.js
│   │   └── matchController.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── swipes.js
│   │   ├── Match.js
│   │   └── Association.js
│   │
│   ├── routes/
│   │   ├── feedRoutes.js
│   │   ├── swipeRoutes.js
│   │   └── matchRoutes.js
│   │
│   ├── seed/
│   │   └── seedUsers.js
│   │
│   └── server.js
│
└── frontend/
    └── src/
        ├── components/
        ├── App.jsx
        ├── api.js
        ├── config.js
        └── swipe.css
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone <your-github-repository-link>
cd coy_app
```

### 2. Start the backend

```bash
cd backend
npm install
```

Create your own `.env` file inside the backend folder using the required environment variable names from `.env.example`.

Configure your own MySQL database details in that file.

Run the seed script:

```bash
npm run seed:reset
```

Start the backend:

```bash
npm run dev
```

The backend runs on port `8000`.

**Note:** The reset seed command clears the existing users, swipes and matches before inserting fresh demo data.

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite.

If your backend is running at a different address, update the API URL in `frontend/src/config.js`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/feed` | Fetch profiles that have not been swiped on |
| POST | `/swipe` | Like or Pass on a profile |
| GET | `/matches` | Fetch mutual matches |

### POST /swipe

Request body:

```json
{
  "to_user_id": 4,
  "action": "Like"
}
```

The action can be either `Like` or `Pass`.

Example response:

```json
{
  "success": true,
  "message": "It's a match!",
  "matched": true
}
```

## Testing the APIs

After running the seed script with the default logged-in user ID (`1`), you can test the following:

1. Call `GET /feed` to get the available profiles.
2. Send a `POST /swipe` request with `to_user_id: 4` and `action: "Like"`. Meera has already liked the demo user, so this should create a match.
3. Send the same swipe again. It should return `409` because the profile has already been swiped on.
4. Call `GET /matches` to see the mutual match.
5. Call `GET /feed` again. Meera should no longer appear.

## How the Swipe Functionality Works

1. The frontend displays one profile card at a time.
2. When the user drags the card, its position changes according to the drag movement.
3. Moving the card to the right means Like; moving it to the left means Pass.
4. The frontend sends the swipe action to the backend.
5. The backend saves the swipe in MySQL.
6. If the other user has already liked the current user, the backend creates a match.
7. After a successful response, the card moves away and the next profile appears.

I have used database persistence so that already-swiped profiles do not appear again after refreshing the application.

## Part A

My two feature suggestions for Part A are included in `PART_A_FEATURES.md`.