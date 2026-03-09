import os
import shutil

from fastapi import APIRouter, Depends, HTTPException, UploadFile
from fastapi.responses import FileResponse
from fastapi.security import HTTPBearer,HTTPAuthorizationCredentials
import base64
from .middleware import check_token
UPLOAD_DIR="uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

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
    with open(path, "wb") as f:
        shutil.copyfileobj(file.file, f)
    return {"status":"uploaded"}
