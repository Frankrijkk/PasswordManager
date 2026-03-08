from fastapi import Depends,HTTPException,APIRouter
from sqlalchemy.orm import Session
from bcrypt import hashpw,gensalt,checkpw

from .middleware import create_access_token, create_refresh_token
from ..database.database  import get_db,User

from pydantic import BaseModel
from dotenv import load_dotenv
import os

authRouter = APIRouter()

load_dotenv()
ACCESS_TOKEN_EXPIRE_MINUTES = os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES")

class LoginRequest(BaseModel):
    username:str
    password:str

class AuthResponse(BaseModel):
    access_token: str
    refresh_token: str
    expires_in: int

@authRouter.post("/register")
async def register(login_data:LoginRequest,db:Session = Depends(get_db)):
    hashed_password = hashpw(login_data.password.encode(),gensalt())
    new_user = User(username=login_data.username,password_hash=hashed_password.decode())
    db.add(new_user)
    try:
        db.commit()
        db.refresh(new_user)
    except Exception as e:
        db.rollback()
        print(f"Error: {e}")
        raise HTTPException(status_code=400,detail="User_already_exists")
    return None
@authRouter.post("/login",response_model=AuthResponse)
async def login(login_data:LoginRequest,db:Session = Depends(get_db)):
    user:User|None = db.query(User).filter(User.username==login_data.username).first()
    if user is None or not checkpw(login_data.password.encode(),user.password_hash.encode()):
        raise HTTPException(status_code=401,detail="Incorrect username or password")

    access_token = create_access_token(user_id=user.id,username=user.username)
    try:
        refresh_token=create_refresh_token(user_id=int(user.id),db=db)
    except Exception as e:
        raise HTTPException(status_code=400,detail="Couldnt create refresh token")
    return AuthResponse(access_token=access_token,refresh_token=refresh_token,expires_in=int(ACCESS_TOKEN_EXPIRE_MINUTES))

