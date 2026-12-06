# Notes App API

A REST API for a personal notes app where users can register, log in and manage their own notes (create, read, update, delete, search and pin). Built with Node.js, Express and MongoDB (Mongoose), with access and refresh token authentication.

## Features

- User registration and login with access and refresh tokens (stored in `httpOnly` cookies)
- Passwords hashed with bcrypt (inside a Mongoose `pre("save")` hook)
- Logout (clears cookies and removes the refresh token from the database)
- Full CRUD for notes
- Each user can only see and change their own notes (other users' notes return 404)
- Search notes by title or content
- Pin and unpin notes (pinned notes come first)
- Centralized error handling with a custom `ApiError` class, `asyncHandler` wrapper and error middleware

## Tech Stack

- Node.js
- Express
- MongoDB + Mongoose
- bcrypt
- jsonwebtoken
- cookie-parser
- dotenv

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create a `.env` file

```env
PORT=8000
MONGO_URI=mongodb://localhost:27017
ACCESS_TOKEN_SECRET=your_access_secret
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRY=10d
```

For MongoDB Atlas, use your connection string instead:
`mongodb+srv://<username>:<password>@<cluster-url>`

The database name (`Notes_DB`) is added automatically in the code, so do not put it in `MONGO_URI`.

### 3. Run the server

```bash
node src/index.js
```

The server starts at `http://localhost:8000`.

## Project Structure

```
backend/
├── src/
│   ├── controllers/
│   │   ├── user.controller.js
│   │   └── notes.controller.js
│   ├── db/
│   │   └── db.js
│   ├── middlewares/
│   │   ├── user.middleware.js
│   │   └── error.middleware.js
│   ├── models/
│   │   ├── user.model.js
│   │   └── notes.model.js
│   ├── routes/
│   │   ├── user.routes.js
│   │   └── notes.routes.js
│   ├── utils/
│   │   ├── apiError.js
│   │   └── asyncHandler.js
│   ├── app.js
│   ├── constants.js
│   └── index.js
├── .env
├── .gitignore
└── package.json
```

## API Endpoints

### Auth

Base URL: `/api/v1/auth`

| Method | Endpoint                | Description                   | Protected |
| ------ | ----------------------- | ----------------------------- | --------- |
| POST   | `/api/v1/auth/register` | Register a new user           | No        |
| POST   | `/api/v1/auth/login`    | Login and receive tokens      | No        |
| POST   | `/api/v1/auth/logout`   | Logout                        | Yes       |
| GET    | `/api/v1/auth/me`       | Get the logged-in user's data | Yes       |

### Notes

Base URL: `/api/v1/notes` (all routes are protected)

| Method | Endpoint                  | Description                            |
| ------ | ------------------------- | -------------------------------------- |
| POST   | `/api/v1/notes`           | Create a note                          |
| GET    | `/api/v1/notes`           | Get all your notes (supports search)   |
| GET    | `/api/v1/notes/:id`       | Get a single note                      |
| PATCH  | `/api/v1/notes/:id`       | Update a note (only the fields sent)   |
| PATCH  | `/api/v1/notes/:id/pin`   | Pin or unpin a note                    |
| DELETE | `/api/v1/notes/:id`       | Delete a note                          |

### Search

`GET /api/v1/notes` accepts an optional query parameter:

| Param    | Description                                  | Example                      |
| -------- | -------------------------------------------- | ---------------------------- |
| `search` | Search in title and content (not case sensitive) | `/api/v1/notes?search=node` |

Pinned notes always come first, then the newest notes.

### Authentication

After login, the access token is set in a cookie automatically. For protected routes you can also send it in the header:

```
Authorization: Bearer <accessToken>
```

## Schemas

### User

| Field        | Type   | Required | Rules                      |
| ------------ | ------ | -------- | -------------------------- |
| name         | String | Yes      | lowercase, trimmed         |
| email        | String | Yes      | unique, lowercase, trimmed |
| password     | String | Yes      | stored as a bcrypt hash    |
| refreshToken | String | No       | removed on logout          |

### Note

| Field    | Type     | Required | Rules                       |
| -------- | -------- | -------- | --------------------------- |
| user     | ObjectId | Yes      | reference to User           |
| title    | String   | Yes      | trimmed, max 100 characters |
| content  | String   | Yes      | trimmed                     |
| isPinned | Boolean  | No       | default `false`             |

## Example Requests

### Register

`POST /api/v1/auth/register`

```json
{
  "name": "waleed",
  "email": "waleed@example.com",
  "password": "123456"
}
```

### Create a note

`POST /api/v1/notes`

```json
{
  "title": "Learn Express",
  "content": "Finish the routing chapter"
}
```

Response (200):

```json
{
  "message": "Notes created successfully",
  "data": {
    "_id": "6650f1c2a1b2c3d4e5f67890",
    "user": "6650f1c2a1b2c3d4e5f67111",
    "title": "Learn Express",
    "content": "Finish the routing chapter",
    "isPinned": false
  }
}
```

### Pin a note

`PATCH /api/v1/notes/:id/pin`

Flips `isPinned` (false to true, or true to false). No request body needed.

### Error response

Reading someone else's note (or a note that does not exist):

`GET /api/v1/notes/:id`

Response (404):

```json
{
  "success": false,
  "message": "Note not found"
}
```

## Status Codes

| Code | Meaning                                         |
| ---- | ----------------------------------------------- |
| 200  | Request successful                              |
| 201  | User registered                                 |
| 400  | Missing or invalid field, or invalid id         |
| 401  | Wrong password, or missing or invalid token     |
| 404  | Note not found (also for other users' notes)    |
| 409  | User with this name or email already exists     |
| 500  | Server or database error                        |

## Error Handling

- `ApiError`: custom error class that carries a status code
- `asyncHandler`: wraps controllers so async errors are passed to the error middleware
- `errorHandler`: one middleware that sends every error response in the same format (Mongoose validation errors are returned as 400)

## Testing

Tested with Postman using two users: auth flow, CRUD, search, pin, and checks that one user can never read, change or delete another user's notes.

## Author

**Waleed Khan**