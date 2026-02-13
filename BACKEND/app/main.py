import os
from pathlib import Path
from dotenv import load_dotenv
from fastapi import FastAPI
from app.core.orchestrator import orchestrate_command
from app.models.command import CommandRequest
from fastapi.responses import StreamingResponse





env_path = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=env_path)

app = FastAPI()

@app.get("/ping")
def ping():
    return {"message": "hello from ping endpoint"}


# @app.post("/execute")
# def execute(command: CommandRequest):
#     return orchestrate_command(command.dict())

@app.post("/execute")
def execute(command: CommandRequest):
    result = orchestrate_command(command.dict())

    # If streaming build
    if isinstance(result, dict):
        return result

    return StreamingResponse(result, media_type="text/plain")
