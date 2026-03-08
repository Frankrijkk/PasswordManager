from fastapi import APIRouter, Depends, HTTPException

from fastapi.security import HTTPBearer,HTTPAuthorizationCredentials
import base64
from .middleware import check_token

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
    return "amogus"
