import os
import shutil

from bcrypt import gensalt, hashpw
from fastapi import APIRouter, Depends, HTTPException, UploadFile
from fastapi.responses import FileResponse
from fastapi.security import HTTPBearer,HTTPAuthorizationCredentials
import base64

from pydantic import BaseModel
from sqlalchemy.orm import Session

from .middleware import check_token
from ..database.database import get_db,User

UPLOAD_DIR="uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)
class Password(BaseModel):
    username:str
    newPassword: str


profileRouter = APIRouter()
security = HTTPBearer()
@profileRouter.get("/profile/{base64_id}/get_profile_picture")
async def get_picture(base64_id: str,credentials:HTTPAuthorizationCredentials=Depends(security)):
    token:str = credentials.credentials
    username:str=check_token(token)
    decoded_user:str=base64.b64decode(base64_id).decode().strip()
    if username is None:
        raise HTTPException(status_code=401,detail="Invalid token")
    if username!=decoded_user:
        print(f"token: {username}. invalid for this user: {decoded_user}.")
        raise HTTPException(status_code=403,detail="Invalid token")
    path = os.path.join(UPLOAD_DIR,decoded_user)
    if not os.path.exists(path):
        raise HTTPException(status_code=404,detail="File not found")
    if not os.path.isfile(path):
        raise HTTPException(status_code=404,detail="File not found")
    return FileResponse(path)

@profileRouter.post("/profile/{base64_id}/post_profile_picture")
async def upload_image(base64_id:str,file:UploadFile,credentials:HTTPAuthorizationCredentials=Depends(security)):
    token: str = credentials.credentials
    username: str = check_token(token)
    decoded_user: str = base64.b64decode(base64_id).decode().strip()
    if username is None:
        raise HTTPException(status_code=401, detail="Invalid token")
    if username != decoded_user:
        print(f"token: {username}. invalid for this user: {decoded_user}.")
        raise HTTPException(status_code=403, detail="Invalid token")
    path = os.path.join(UPLOAD_DIR, decoded_user)
    if (os.path.isdir(path)):
        raise HTTPException(status_code=400, detail="cannot overwrite dirs")
    with open(path, "wb") as f:
        shutil.copyfileobj(file.file, f)
    return {"status":"uploaded"}

@profileRouter.post("/profile/{base64_id}/change_password")
async def change_password(base64_id:str,newPassword:Password,credentials:HTTPAuthorizationCredentials=Depends(security),db:Session =Depends(get_db)):
    token:str = credentials.credentials
    username:str = newPassword.username
    decoded_password:str = base64.b64decode(newPassword.newPassword).decode().strip()
    username_from_token: str = check_token(token)
    decoded_username_from_params: str = base64.b64decode(username).decode().strip()
    if username_from_token is None:
        raise HTTPException(status_code=401, detail="Invalid token")
    if decoded_username_from_params !=username_from_token:
        raise HTTPException(status_code=403, detail="Invalid token for username")
    decoded_user: str = base64.b64decode(base64_id).decode().strip()
    user :User|None = db.query(User).filter(User.username == decoded_user).first()
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    phash:str = hashpw(decoded_password.encode(),gensalt()).decode()
    user.password_hash= phash
    try:
        db.commit()
        db.refresh(user)
    except Exception as e:
        print("couldn't change password")
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        db.close()
    return "successfully changed password"