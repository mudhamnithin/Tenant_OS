
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.v1.auth import router as auth_router


# Initialize FastAPI application
app = FastAPI(
    title=settings.PROJECT_NAME,
    description="TenantOS Authentication API",
    version="1.0.0"
)


# CORS configuration for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register authentication routes
app.include_router(
    auth_router,
    prefix="/api/v1"
)


# Root endpoint
@app.get("/")
def root():
    return {
        "message": "Welcome to TenantOS",
        "status": "running"
    }


# Health check endpoint
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "TenantOS"
    }
