from fastapi import FastAPI
from .api import auth,profile
from .database.database  import init_db

init_db()


app = FastAPI()
app.include_router(auth.authRouter)
app.include_router(profile.profileRouter)