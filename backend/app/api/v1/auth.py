
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.schemas.login import LoginRequest, TokenResponse
from app.services.login_service import authenticate_user


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post("/login", response_model=TokenResponse)
def login(
    login_data: LoginRequest,
    db: Session = Depends(get_db)
):
    return authenticate_user(
        db=db,
        email=login_data.email,
        password=login_data.password
    )
