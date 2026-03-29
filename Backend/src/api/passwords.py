import base64

from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..api.middleware import check_token
from ..database.database import get_db, User, Password

passwordsRouter = APIRouter()
security = HTTPBearer()


class PasswordInfo(BaseModel):
    service: str
    email: str
    password: str

class ToDelete(BaseModel):
    service:str
    email:str

@passwordsRouter.post("/passwords/{base64_id}/add")
async def add_password(base64_id:str,password_info:PasswordInfo,credentials:HTTPAuthorizationCredentials = Depends(security),db:Session = Depends(get_db)):
    token:str = credentials.credentials
    username:str = check_token(token)
    decoded_username = base64.b64decode(base64_id).decode().strip()
    if username is None:
        raise HTTPException(status_code=401,detail="Invalid token")
    if username!=decoded_username:
        raise HTTPException(status_code=403,detail="Username doesnt match token")
    user:User|None = db.query(User).filter(User.username==username).first()
    if user is None:
        raise HTTPException(status_code=404,detail="User not found")
    p:Password|None = db.query(Password).filter(Password.userid == user.id and Password.service==password_info.service and Password.email==password_info.email).first()
    if p is not None:
        raise HTTPException(status_code=409,detail="Password already exists")
    password:Password = Password(userid=user.id,service=password_info.service,email=password_info.email,password=password_info.password)
    db.add(password)
    try:
        db.commit()
        db.refresh(password)
    except Exception as e:
        db.rollback()
        print(e)
        raise HTTPException(status_code=500,detail="Couldn't add password")
    return None

@passwordsRouter.post("/passwords/{base64_id}/delete")
async def remove_password(base64_id:str,to_delete:ToDelete,credentials:HTTPAuthorizationCredentials = Depends(security),db:Session = Depends(get_db)):
    service = to_delete.service
    email = to_delete.email
    token: str = credentials.credentials
    username: str = check_token(token)
    decoded_username = base64.b64decode(base64_id).decode().strip()
    if username is None:
        raise HTTPException(status_code=401, detail="Invalid token")
    if username != decoded_username:
        raise HTTPException(status_code=403, detail="Username doesnt match token")
    user: User | None = db.query(User).filter(User.username == username).first()
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    password: Password | None = db.query(Password).filter(Password.userid == user.id and Password.service == service and email==email).first()
    if password is None:
        raise HTTPException(status_code=404, detail="Password not found")
    db.delete(password)
    try:
        db.commit()
    except Exception as e:
        db.rollback()
        print(e)
        raise HTTPException(status_code=500, detail="Couldn't delete password")
@passwordsRouter.get("/passwords/{base64_id}")
async def get_password(base64_id:str,credentials:HTTPAuthorizationCredentials = Depends(security),db:Session = Depends(get_db)):
    token: str = credentials.credentials
    username: str = check_token(token)
    decoded_username = base64.b64decode(base64_id).decode().strip()
    if username is None:
        raise HTTPException(status_code=401, detail="Invalid token")
    if username != decoded_username:
        raise HTTPException(status_code=403, detail="Username doesnt match token")
    user: User | None = db.query(User).filter(User.username == username).first()
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    passwords:list = db.query(Password).filter(Password.userid == user.id).all()
    if passwords is None:
        return None
    response:dict[str,str]={}
    for p in passwords:
        key = p.service +"|||"+ p.email
        response[key] = p.password
    return response
