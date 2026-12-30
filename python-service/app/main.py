from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic_settings import BaseSettings
import os
from dotenv import load_dotenv
from app.api import optimize, predict

load_dotenv()

class Settings(BaseSettings):
    API_PORT: int = 8000
    BACKEND_URL: str = "http://localhost:5000"

settings = Settings()

app = FastAPI(
    title="ShiftSync Optimization Service",
    description="Python service for scheduling optimization and ML models",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(optimize.router, prefix="/api/optimize", tags=["optimization"])
app.include_router(predict.router, prefix="/api/predict", tags=["prediction"])

@app.get("/health")
async def health_check():
    return {
        "status": "ok",
        "service": "workforce-optimization",
        "version": "1.0.0"
    }

@app.get("/")
async def root():
    return {
        "message": "ShiftSync Optimization Service",
        "endpoints": {
            "health": "/health",
            "optimize": "/api/optimize/schedule",
            "predict": "/api/predict/duration",
            "predict": "/api/predict/deadline-risk"
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=settings.API_PORT)
