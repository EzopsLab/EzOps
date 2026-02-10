from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def root():
    return{"mesage":"Root endpoint"}

@app.get("/ping")
def ping():
    return{"message":"hello from ping endpoint"}