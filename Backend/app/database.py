from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings

class Database:
    client: AsyncIOMotorClient = None

db = Database()

def get_database():
    return db.client[settings.effective_db_name]

async def connect_to_mongo():
    try:
        db.client = AsyncIOMotorClient(settings.effective_mongo_uri)
        # Verify the connection
        await db.client.admin.command('ping')
        print("Connected to MongoDB")
    except Exception as e:
        print(f"Error connecting to MongoDB: {e}")

async def close_mongo_connection():
    if db.client:
        db.client.close()
        print("Disconnected from MongoDB")
