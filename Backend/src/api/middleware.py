import secrets
from datetime import datetime,timedelta,timezone
from jose import jwt
import os
from dotenv import load_dotenv
from ..database.database import RefreshToken,get_db,User
from bcrypt import hashpw, gensalt,checkpw
from sqlalchemy.orm import Session
#auhtorization
load_dotenv()
SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM")
ACCESS_TOKEN_EXPIRE_MINUTES = os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES")

def create_access_token(user_id:int,username:str):
    to_encode:dict = {"sub":user_id,"user":username}
    iat= datetime.now(timezone.utc)
    expire = datetime.now(timezone.utc) + timedelta(minutes=int(ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"iat":iat,"exp":expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def create_refresh_token(user_id:int,db:Session):
    refresh_token_bytes = secrets.token_urlsafe(32).encode()
    n=False
    hashed = hashpw(refresh_token_bytes,gensalt())
    refresh_token = db.query(RefreshToken).filter(RefreshToken.user_id == user_id).first()
    if not refresh_token:
        n=True
    refresh_token=RefreshToken(user_id=user_id,hashed_refresh_token=hashed.decode())
    if n:
        db.add(refresh_token)
    try:
        db.commit()
        db.refresh(refresh_token)
    except:
        db.rollback()
        raise Exception("couldn't refresh token")

    return refresh_token_bytes.decode()

def check_token(access_token):
    pass