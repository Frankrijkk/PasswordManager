from bcrypt import hashpw, gensalt
from fastapi import Depends
from sqlalchemy import Column,Integer,String,create_engine
from sqlalchemy.orm import declarative_base, sessionmaker, Session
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
def init_data():
    db = SessionLocal()
    FLAG = os.getenv("FLAG")
    username = "67base64andgekonlover"
    ADMINPASS = os.getenv("PASS")
    passwd = hashpw(ADMINPASS.encode(),gensalt()).decode()
    user:User|None = db.query(User).filter(User.username==username).first()
    if user is not None:
        return
    try:
        admin:User = User(username=username,password_hash=passwd)
        db.add(admin)
        db.commit()
        db.refresh(admin)
        print("Admin user created")
        password = Password(userid=admin.id,service="flag",email="67base64andgekonlover@gmail.com",password=FLAG)
        db.add(password)
        db.commit()
        db.refresh(password)
        print("Flag added to database")
    except Exception as e:
        print(e)
        raise Exception("couldn't create admin user")
    finally:
        db.close()
