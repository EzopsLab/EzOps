import os
from pathlib import Path
from dotenv import load_dotenv
from fastapi import FastAPI
from app.core.orchestrator import orchestrate_command
from app.models.command import CommandRequest

env_path = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=env_path)

app = FastAPI()

@app.get("/ping")
def ping():
    return {"message": "hello from ping endpoint"}


@app.post("/execute")
def execute(command: CommandRequest):
    return orchestrate_command(command.dict())
