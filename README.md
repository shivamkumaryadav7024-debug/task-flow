# TaskFlow

A full-stack task management app built with Node.js, Express, PostgreSQL, React, and Tailwind CSS.

---
## Project Structure

```
task/
├── backend/
│   ├── server.js                  
│   ├── db.js                      
│   ├── .env                       
│   ├── migrations/
│   │   └── init.sql               
│   ├── middlewares/
│   │   └── authMiddleware.js      
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── tasksRoutes.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── tasksController.js
│   ├── services/
│   │   ├── authService.js
│   │   └── tasksService.js
│   └── models/
│       ├── usersModel.js
│       └── tasksModel.js
│
└── frontend/
    ├── index.html
    ├── src/
    │   ├── main.jsx
    │   ├── App.jsx                
    │   ├── api/
    │   │   └── axiosInstance.js
    │   ├── context/
    │   │   └── AuthContext.jsx    
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   └── TasksPage.jsx
    │   └── components/
    │       ├── Navbar.jsx
    │       ├── TaskTable.jsx
    │       ├── TaskRow.jsx
    │       ├── NewTaskForm.jsx
    │       └── Pagination.jsx
```

---

## Getting Started

### Prerequisites

- Node.js 20+


### 1. Database

- Create these tables.

```sql
-- backend/migrations/init.sql
CREATE TABLE IF NOT EXISTS "Users" (
  "ID"        SERIAL PRIMARY KEY,
  email       VARCHAR(255) UNIQUE NOT NULL,
  full_name   VARCHAR(255) NOT NULL,
  password    VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS "Tasks" (
  id          SERIAL PRIMARY KEY,
  user_id     INT NOT NULL REFERENCES "Users"("ID") ON DELETE CASCADE,
  title       VARCHAR(255) NOT NULL,
  description TEXT,
  status      VARCHAR(20) NOT NULL DEFAULT 'OPEN'
                CHECK (status IN ('OPEN', 'IN_PROGRESS', 'DONE')),
  created_at  TIMESTAMP NOT NULL DEFAULT NOW()
);
```

### 2. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=4000
DATABASE_URL=postgresql://postgres.[ref]:[password]@[host]:5432/postgres
JWT_SECRET=your-secret-here
FRONTEND_URL=http://localhost:5173
```

You can Get `DATABASE_URL` from Supabase Dashboard → Project Settings → Database → Connection string (URI). URL-encode any special characters in the password (`+` → `%2B`, `/` → `%2F`).

Start the server:

```bash
npm start          
npm run dev        
```

### 3. Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:4000
```

Start the dev server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).
