from fastapi import FastAPI
from .api import auth
from .database.database import init_db

init_db()


app = FastAPI()
app.include_router(auth.router)