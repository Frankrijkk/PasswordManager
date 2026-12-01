# Password Manager — CTF Web Challenge

A full-stack password manager built as a **deliberately vulnerable web challenge** for a university CTF at PJATK. The app works as a normal password vault. Players have to find and chain its flaws to log in as the admin and read the flag stored in the admin's vault.

**Stack:** Python · FastAPI · SQLAlchemy · PostgreSQL · JWT · bcrypt · React + TypeScript (Vite, Mantine) · nginx · Docker Compose

## Architecture

```
browser ──► nginx (frontend, :80)
              ├── /      → React SPA
              └── /api/  → FastAPI backend (gunicorn + uvicorn workers, :8000) ──► PostgreSQL
```

```
Backend/src/
├── server.py           # FastAPI app, mounts all routers
├── init_script.py      # creates tables and seeds the admin account + flag on startup
├── api/
│   ├── auth.py         # register / login / logout / refresh
│   ├── middleware.py   # JWT + refresh token creation and validation
│   ├── passwords.py    # vault CRUD
│   └── profile.py      # profile picture upload/download, password change
└── database/
    └── database.py     # SQLAlchemy models, session handling, seeding
```

## Backend

**Authentication**
- Passwords are hashed with **bcrypt**.
- Access tokens are **HS256 JWTs** that expire after 1 minute.
- Refresh tokens are random (`secrets.token_urlsafe`). Only their bcrypt hash is stored, there is one per user, and each refresh **rotates** the token.
- Logout invalidates the refresh token on the server.

**Data model:** `users`, `passwords` (service, email, password per user), `refresh_tokens`.

**API.** `{user}` is the base64-encoded username. Every route except the auth routes needs a `Bearer` token.

| Method | Route | Purpose |
|---|---|---|
| POST | `/register`, `/login` | Create account / get access and refresh tokens |
| POST | `/refresh`, `/logout` | Rotate / revoke the refresh token |
| GET | `/passwords/{user}` | List vault entries |
| POST | `/passwords/{user}/add`, `/passwords/{user}/delete` | Add / remove an entry |
| GET, POST | `/profile/{user}/get_profile_picture`, `/profile/{user}/post_profile_picture` | Download / upload avatar |
| POST | `/profile/{user}/change_password` | Change account password |

**Startup:** the container creates the schema, seeds the admin user and flag from environment variables, then starts gunicorn with 4 uvicorn workers.

## Frontend

React + TypeScript SPA with hash routing and private routes. An Axios interceptor attaches the JWT to each request. On a 401 it refreshes the token transparently, sharing one in-flight refresh between parallel requests.

## The challenge

The intended flaws are **reconnaissance → broken access control (IDOR) → account takeover**. An alternative path uses **path traversal** to read, and write, backend files. The full intended solution and the hint locations are in [`SOLUTION.md`](SOLUTION.md) (spoilers).

## Running it

```bash
docker-compose up --build
```

The app is served at `http://localhost`. The repo is ready to run, with credentials and a flag included, so the task can be tried after the CTF.

**Before a real deployment:**
1. Change `FLAG`, `PASS` and `SECRET_KEY` in `docker-compose.yml`.
2. Always use `--build`. The file-write exploit can corrupt the backend image (e.g. overwrite libc), so never reuse an old image.
