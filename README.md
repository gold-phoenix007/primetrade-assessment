# PrimeTrade Trading Watchlist Tracker Platform

A secure, scalable full-stack application built for tracking asset watchlist entries with JWT-based authentication and role-based access control.

## Tech Stack
- **Backend:** Python, FastAPI, SQLAlchemy ORM
- **Database:** PostgreSQL (Cloud-hosted via Neon.tech)
- **Frontend:** React.js, Vite
- **Authentication:** JWT (JSON Web Tokens), Passlib (Bcrypt)

---

## Core Features Implemented
1. **User Authentication:** Secure registration and login endpoints utilizing salted password hashing (`bcrypt`) and expiration-capped JWT tokens.
2. **Role-Based Access Control (RBAC):** Restricts data viewing scopes. Regular accounts CRUD exclusively personal watchlists; `admin` accounts hold elevated permissions to monitor global activity.
3. **Robust CRUD Interface:** Complete creation, reading, updating, and deletion architectures for tracking strategic asset ticker parameters.
4. **Auto-Documented API Spec:** Interactive OpenAPI documentation served directly out-of-the-box via Swagger UI.

---

## Getting Started Locally

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend

2. Create and activate a virtual environment:
   python -m venv venv
   source venv/bin/activate  # On Windows use: .\venv\Scripts\activate 

3. Install dependencies:
   pip install -r requirements.txt

4. Start the application:
   uvicorn main:app --reload

### 2. Frontend Setup 
1. Navigate to the frontend directory:
   cd ../frontend

2. Install client packages:
   npm install

3. Launch the development server:
   npm run dev