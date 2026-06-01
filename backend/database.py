import os
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# Replace with your local PostgreSQL credentials or environment variable
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://neondb_owner:npg_yEQK6nJ0FbHm@ep-mute-tree-aodtro8o.c-2.ap-southeast-1.aws.neon.tech/neondb?sslmode=require")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()