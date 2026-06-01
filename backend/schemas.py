from pydantic import BaseModel, EmailStr
from typing import Optional
from models import UserRole

# Auth Schemas
class UserRegister(BaseModel):
    email: EmailStr
    password: str
    role: Optional[UserRole] = UserRole.USER

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class UserOut(BaseModel):
    id: int
    email: EmailStr
    role: UserRole

    class Config:
        from_attributes = True

# Watchlist Schemas
class WatchlistBase(BaseModel):
    asset_symbol: str
    target_price: float
    notes: Optional[str] = None

class WatchlistCreate(WatchlistBase):
    pass

class WatchlistUpdate(BaseModel):
    asset_symbol: Optional[str] = None
    target_price: Optional[float] = None
    notes: Optional[str] = None

class WatchlistOut(WatchlistBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True