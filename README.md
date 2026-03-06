# Login Application

A full-stack login application built with **React** (frontend) and **Node.js + Express** (backend).

---

## Features

- Login form with username & password fields
- Client-side field validation with inline error messages
- Show / hide password toggle
- "Remember my username" (persisted via `localStorage`)
- API integration with proper HTTP status codes (`200`, `400`, `401`)
- Welcome page on successful login, error banner on failure
- Sign-out returns to the login page

**Credentials:** `admin` / `admin`

---

## Project Structure

```
login-app/
├── backend/
│   ├── server.js          # Express API server
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api.js                       # Fetch wrapper for /login
    │   ├── App.js                       # Root component (routing via state)
    │   ├── index.js                     # React entry point
    │   ├── index.css                    # Global CSS variables & animations
    │   ├── hooks/
    │   │   └── useAuth.js               # Auth state + remember-me logic
    │   └── components/
    │       ├── LoginPage.jsx            # Login form
    │       ├── LoginPage.module.css
    │       ├── WelcomePage.jsx          # Post-login screen
    │       └── WelcomePage.module.css
    └── package.json
```

---

## Getting Started

### 1. Start the Backend

```bash
cd backend
npm install
npm start
# Server runs at http://localhost:3001
```

### 2. Start the Frontend

```bash
cd frontend
npm install
npm start
# App opens at http://localhost:3000
```

---

## API Reference

### `POST /login`

**Request body**
```json
{ "username": "admin", "password": "admin" }
```

**Responses**

| Status | Body |
|--------|------|
| `200 OK` | `{ "success": true, "message": "Login successful.", "user": { "username": "admin" } }` |
| `400 Bad Request` | `{ "success": false, "message": "Username and password are required." }` |
| `401 Unauthorized` | `{ "success": false, "message": "Invalid username or password. Please try again." }` |

### `GET /health`
Returns `{ "status": "ok" }` — useful for liveness checks.

---

## Technical Decisions

| Concern | Choice | Reason |
|---------|--------|--------|
| Auth state | React state (not Redux) | Simple single-screen app; no prop drilling needed |
| Remember username | `localStorage` | Survives browser refresh; username only (no password) |
| CSS | CSS Modules | Scoped styles, no extra dependencies |
| HTTP errors | Status codes + JSON body | Enables precise client-side error handling |
| Validation | Client + server | Client UX; server is source of truth |
