from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, Base
from app.routers import auth
from app.models.user import User  # Import all models so tables get created



app = FastAPI(
    title="Execute Flow API",
    version="0.1.0",
    description="Backend API for Execute Flow platform",
)
@app.on_event("startup")
def startup():
    # Create all database tables
    Base.metadata.create_all(bind=engine)


# Allow Next.js frontend to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js runs here
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(auth.router)

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "execute-flow-api", "version": "0.1.0"}