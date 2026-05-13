from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import uuid

from app.database import get_db
from app.models.user import User
from app.models.schemas import RegisterRequest, LoginRequest, AuthResponse
from app.services.auth import hash_password, verify_password, create_token

router = APIRouter(prefix="/api/auth", tags=["Auth"])

@router.post("/register", response_model=AuthResponse)
def register(request: RegisterRequest, db: Session = Depends(get_db)):
    """Register a new user."""
    # Check if email already exists
    existing = db.query(User).filter(User.email == request.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    # Create user
    user = User(
        id=str(uuid.uuid4()),
        name=request.name,
        email=request.email,
        hashed_password=hash_password(request.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    # Create token
    token = create_token(user.id, user.email)

    return AuthResponse(
        success=True,
        token=token,
        user={
            "id": user.id,
            "name": user.name,
            "email": user.email,
        }
    )

@router.post("/login", response_model=AuthResponse)
def login(request: LoginRequest, db: Session = Depends(get_db)):
    """Login an existing user."""
    # Find user by email
    user = db.query(User).filter(User.email == request.email).first()
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    # Verify password
    if not verify_password(request.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    # Create token
    token = create_token(user.id, user.email)

    return AuthResponse(
        success=True,
        token=token,
        user={
            "id": user.id,
            "name": user.name,
            "email": user.email,
        }
    )

@router.get("/me")
def get_me(token: str = None, db: Session = Depends(get_db)):
    """Get current user from token."""
    if not token:
        raise HTTPException(status_code=401, detail="Token required")

    from app.services.auth import verify_token
    payload = verify_token(token)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    user = db.query(User).filter(User.id == payload["sub"]).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "created_at": user.created_at.isoformat() if user.created_at else None,
    }