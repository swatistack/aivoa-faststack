from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select
from models import Todo, TodoCreate, TodoRead, TodoUpdate
from database import init_db, get_session

app = FastAPI(title="AIVOA Quick Todos API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # dev speed only
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    init_db()

@app.get("/api/health")
def health():
    return {"status": "ok"}

@app.get("/api/todos", response_model=list[TodoRead])
def list_todos(session: Session = Depends(get_session)):
    todos = session.exec(select(Todo).order_by(Todo.id.desc())).all()
    return todos

@app.post("/api/todos", response_model=TodoRead, status_code=201)
def create_todo(todo: TodoCreate, session: Session = Depends(get_session)):
    item = Todo(**todo.model_dump())   # pydantic v2 friendly
    session.add(item)
    session.commit()
    session.refresh(item)
    return item

@app.put("/api/todos/{todo_id}", response_model=TodoRead)
def update_todo(todo_id: int, data: TodoUpdate, session: Session = Depends(get_session)):
    item = session.get(Todo, todo_id)
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    if data.title is not None:
        item.title = data.title
    if data.done is not None:
        item.done = data.done
    session.add(item)
    session.commit()
    session.refresh(item)
    return item

@app.delete("/api/todos/{todo_id}", status_code=204)
def delete_todo(todo_id: int, session: Session = Depends(get_session)):
    item = session.get(Todo, todo_id)
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    session.delete(item)
    session.commit()
    return