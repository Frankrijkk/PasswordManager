from sqlalchemy import Column,Integer,String,create_engine
from sqlalchemy.orm import declarative_base,sessionmaker
import os
from dotenv import load_dotenv
load_dotenv()

DATABASE_URL=os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise ValueError("DATABASE_URL not found in environment")
engine = create_engine(DATABASE_URL)
print(f"Connecting to database: {DATABASE_URL.split('@')[1]}")

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()
class User(Base):
    __tablename__ = "users"
    id= Column(Integer,primary_key=True,index=True)
    username = Column(String,nullable=False,unique=True)
    password_hash = Column(String,nullable=False)


class Password(Base):
    __tablename__ = "passwords"
    id= Column(Integer,primary_key=True,index=True)
    userid = Column(Integer,nullable=False)
    service = Column(String,nullable=False)
    email = Column(String,nullable=False)
    password = Column(String,nullable=False)

class RefreshToken(Base):
    __tablename__ = "refresh_tokens"
    user_id= Column(Integer,primary_key=True)
    hashed_refresh_token = Column(String,nullable=False)

def init_db():
    Base.metadata.create_all(bind=engine)
    print("Database initialized")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
