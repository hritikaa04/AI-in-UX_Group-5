from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.routes.generate_plan import router as plan_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # important
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(plan_router)


@app.get("/")
def root():
    return {"message": "Recovery AI backend running"}