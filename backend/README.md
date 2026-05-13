backend/
├── venv/
├── app/
│   ├── __init__.py
│   ├── main.py              ← FastAPI entry point
│   ├── database.py          ← SQLite connection
│   ├── models/
│   │   ├── user.py          ← User table model
│   │   └── schemas.py       ← Pydantic validation schemas
│   ├── services/
│   │   └── auth.py          ← Password hashing + JWT logic
│   └── routers/
│       └── auth.py          ← /register and /login endpoints