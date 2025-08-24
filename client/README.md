🚀 Tech Stack

Frontend: React + Vite + Axios

Backend: FastAPI + Uvicorn

Database: SQLite (via SQLAlchemy)

Language: Python & JavaScript

📂 Project Structure
aivoa-faststack/
│
├── server/                # Backend (FastAPI)
│   ├── main.py            # Entry point
│   ├── models.py          # Database models
│   └── database.py        # DB connection
│
├── client/                # Frontend (React + Vite)
│   ├── src/
│   │   ├── App.jsx        # Main UI
│   │   └── components/    # Reusable components
│   └── package.json
│
└── README.md

⚡ Features

➕ Add tasks

❌ Delete tasks

✅ Persistent storage with SQLite

🔄 Full CRUD APIs (FastAPI)

🎨 Simple and responsive UI (React)

▶️ Run Locally
1️⃣ Clone the repo
git clone <your-repo-link>
cd aivoa-faststack

2️⃣ Backend Setup
cd server
python -m venv .venv
.venv\Scripts\activate   # (Windows)
pip install -r requirements.txt
uvicorn main:app --reload


Backend runs at 👉 http://127.0.0.1:8000

3️⃣ Frontend Setup
cd ../client
npm install
npm run dev


Frontend runs at 👉 http://localhost:5173

📌 API Endpoints

GET /api/health → Health check

GET /api/todos → Get all todos

POST /api/todos → Add new todo

DELETE /api/todos/{id} → Delete a todo

🎯 Demo Screenshot

✨ Author

👩 Swati Chauhan

💻 Passionate Fullstack Developer

🌱 Currently learning MERN & React

