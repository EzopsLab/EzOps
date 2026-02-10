from fastapi import FastAPI,Request

app = FastAPI()

@app.get("/")
def root():
    return{"mesage":"Root endpoint"}

@app.get("/ping")
def ping():
    return{"message":"hello from ping endpoint"}

@app.post("/execute")
async def execute(request: Request):
    body = await request.json()

    return{
        "status":"recieved",
        "message":"at execute endpoint",
        "request":{
            "body":body
        }
    }
