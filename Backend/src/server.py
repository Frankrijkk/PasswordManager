from fastapi import FastAPI
from .database.database import init_db, init_data
from .api import auth,profile,passwords

app = FastAPI()
app.include_router(auth.authRouter)
app.include_router(profile.profileRouter)
app.include_router(passwords.passwordsRouter)