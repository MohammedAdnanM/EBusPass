# E-Bus Pass Portal

Simple static frontend + small Node.js backend (no external dependencies).

## Run

```bash
node server.js
```

Then open: `http://localhost:3000/login.html`

## Demo logins

- Student: `STU2024891` / `student123`
- Admin: `admin` / `admin123` (any depot code)

## What the backend does

- Serves the site files (`server.js` static file server)
- `POST /api/login` - student/admin login (session cookie)
- `POST /api/logout` - logout
- `GET /api/me` - current session user
- `GET/POST /api/profile` - read/update profile (logged-in user)
- `GET/POST /api/language` - get/set language preference (persisted for logged-in users; localStorage still used on frontend)
- `POST /api/applications` - submit Apply & Pay form
- `GET /api/applications` - list current user's applications
- `POST /api/feedback` - submit feedback
- `POST /api/contact` - submit contact message

Data is stored in `data/db.json` (auto-created on first run).

## Notes

- This is a simple demo backend for local/dev use (plaintext passwords, JSON file storage).
- Frontend still works as static pages, but login/apply/feedback now call the backend when the server is running.
