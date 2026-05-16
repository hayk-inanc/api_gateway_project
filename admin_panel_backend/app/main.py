import requests
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/tasks")
def get_tasks():
    response = requests.get("http://task_service:8000/tasks")
    return response.json()

@app.get("/users")
def get_users():
    response = requests.get("http://user_service:8000/users")
    return response.json()

@app.get("/users/{user_id}")
def get_user(user_id: int):
    response = requests.get(f"http://user_service:8000/users/{user_id}")

    if response.status_code == 404:
        raise HTTPException(status_code=404, detail="User not found")

    return response.json()

@app.post("/users")
def create_user(user: dict):
    response = requests.post(
        "http://user_service:8000/users",
        json=user
    )

    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)

    return response.json()

@app.delete("/users/{user_id}")
def delete_user(user_id: int):
    response = requests.delete(f"http://user_service:8000/users/{user_id}")

    if response.status_code == 404:
        raise HTTPException(status_code=404, detail="User not found")

    return response.json()