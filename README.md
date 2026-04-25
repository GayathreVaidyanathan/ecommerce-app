# 🛍️ E-commerce Store

A full stack e-commerce application with product listings, shopping cart, and order management.

## Features
- 🔐 User authentication (register/login with JWT)
- 🛍️ Product listings with search and category filter
- 🛒 Shopping cart (add, remove, update quantity)
- 💳 Checkout and order placement
- 📦 Order history per user
- 🌱 Auto-seeded product data on startup

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite + React Router |
| Backend | Python + FastAPI |
| Database | SQLite + SQLAlchemy |
| Auth | JWT + Passlib/Bcrypt |

## Getting Started

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Docs
FastAPI auto-generates interactive API documentation.
Visit `http://localhost:8000/docs` after starting the backend!