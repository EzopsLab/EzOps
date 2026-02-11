from fastapi import FastAPI
from app.api.execute import router as execute_router

app = FastAPI()


@app.get("/ping")
def ping():
    return {"message": "hello from ping endpoint"}


app.include_router(execute_router)
