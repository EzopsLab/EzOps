from fastapi import FastAPI, Request
from app.core.orchestrator import orchestrate_command

app = FastAPI()


@app.get("/ping")
def ping():
    return {"message": "hello from ping endpoint"}


@app.post("/execute")
async def execute(request: Request):
    data = await request.json()
    return orchestrate_command(data)
