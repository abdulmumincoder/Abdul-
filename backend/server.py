from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import bcrypt
import jwt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# JWT Configuration
JWT_SECRET = os.environ.get('JWT_SECRET', 'your-secret-key-change-in-production')
JWT_ALGORITHM = 'HS256'

# Security
security = HTTPBearer()

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# ============ MODELS ============

class AdminLogin(BaseModel):
    username: str
    password: str

class AdminToken(BaseModel):
    token: str
    username: str

class Bundle(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    network: str  # 'mtn', 'telecel', 'airteltigo'
    data_size: str  # e.g. '500MB', '1GB', '2GB'
    price: float
    validity: str  # e.g. '7 days', '30 days'
    enabled: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class BundleCreate(BaseModel):
    network: str
    data_size: str
    price: float
    validity: str
    enabled: bool = True

class BundleUpdate(BaseModel):
    data_size: Optional[str] = None
    price: Optional[float] = None
    validity: Optional[str] = None
    enabled: Optional[bool] = None

class Transaction(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    bundle_id: str
    network: str
    data_size: str
    price: float
    phone_number: str
    payment_method: str  # 'mtn_momo', 'telecel_cash', 'airteltigo_money'
    status: str = 'pending'  # 'pending', 'completed', 'failed'
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class TransactionCreate(BaseModel):
    bundle_id: str
    phone_number: str
    payment_method: str

class TransactionUpdateStatus(BaseModel):
    status: str

class Settings(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = 'settings'
    support_phone: str = '+233 20 000 0000'
    whatsapp_link: str = 'https://wa.me/233200000000'
    facebook_url: str = ''
    twitter_url: str = ''
    notice: str = ''
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class SettingsUpdate(BaseModel):
    support_phone: Optional[str] = None
    whatsapp_link: Optional[str] = None
    facebook_url: Optional[str] = None
    twitter_url: Optional[str] = None
    notice: Optional[str] = None

class DashboardStats(BaseModel):
    total_sales: float
    today_sales: float
    total_transactions: int
    today_transactions: int
    network_sales: dict

# ============ AUTH MIDDLEWARE ============

async def verify_admin(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

# ============ ROUTES ============

@api_router.post("/auth/login", response_model=AdminToken)
async def admin_login(login: AdminLogin):
    # Check credentials (hardcoded for demo)
    if login.username == 'abdul' and login.password == 'abdul534':
        token = jwt.encode(
            {'username': login.username, 'exp': datetime.now(timezone.utc) + timedelta(days=7)},
            JWT_SECRET,
            algorithm=JWT_ALGORITHM
        )
        return AdminToken(token=token, username=login.username)
    raise HTTPException(status_code=401, detail="Invalid credentials")

@api_router.get("/auth/verify")
async def verify_token(admin = Depends(verify_admin)):
    return {"valid": True, "username": admin['username']}

# ============ BUNDLES ============

@api_router.get("/bundles", response_model=List[Bundle])
async def get_bundles(network: Optional[str] = None, enabled_only: bool = False):
    query = {}
    if network:
        query['network'] = network
    if enabled_only:
        query['enabled'] = True
    
    bundles = await db.bundles.find(query, {"_id": 0}).to_list(1000)
    for bundle in bundles:
        if isinstance(bundle['created_at'], str):
            bundle['created_at'] = datetime.fromisoformat(bundle['created_at'])
    return bundles

@api_router.post("/bundles", response_model=Bundle)
async def create_bundle(bundle: BundleCreate, admin = Depends(verify_admin)):
    bundle_obj = Bundle(**bundle.model_dump())
    doc = bundle_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.bundles.insert_one(doc)
    return bundle_obj

@api_router.patch("/bundles/{bundle_id}", response_model=Bundle)
async def update_bundle(bundle_id: str, update: BundleUpdate, admin = Depends(verify_admin)):
    update_data = {k: v for k, v in update.model_dump().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="No update data provided")
    
    result = await db.bundles.update_one({"id": bundle_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Bundle not found")
    
    bundle = await db.bundles.find_one({"id": bundle_id}, {"_id": 0})
    if isinstance(bundle['created_at'], str):
        bundle['created_at'] = datetime.fromisoformat(bundle['created_at'])
    return Bundle(**bundle)

@api_router.delete("/bundles/{bundle_id}")
async def delete_bundle(bundle_id: str, admin = Depends(verify_admin)):
    result = await db.bundles.delete_one({"id": bundle_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Bundle not found")
    return {"message": "Bundle deleted"}

# ============ TRANSACTIONS ============

@api_router.post("/transactions", response_model=Transaction)
async def create_transaction(trans: TransactionCreate):
    # Get bundle details
    bundle = await db.bundles.find_one({"id": trans.bundle_id, "enabled": True}, {"_id": 0})
    if not bundle:
        raise HTTPException(status_code=404, detail="Bundle not found or disabled")
    
    # Create transaction
    transaction_obj = Transaction(
        bundle_id=trans.bundle_id,
        network=bundle['network'],
        data_size=bundle['data_size'],
        price=bundle['price'],
        phone_number=trans.phone_number,
        payment_method=trans.payment_method,
        status='pending'
    )
    
    doc = transaction_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.transactions.insert_one(doc)
    
    # Mock payment processing - automatically set to completed for demo
    await db.transactions.update_one(
        {"id": transaction_obj.id},
        {"$set": {"status": "completed"}}
    )
    transaction_obj.status = "completed"
    
    return transaction_obj

@api_router.get("/transactions", response_model=List[Transaction])
async def get_transactions(network: Optional[str] = None, admin = Depends(verify_admin)):
    query = {}
    if network:
        query['network'] = network
    
    transactions = await db.transactions.find(query, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for trans in transactions:
        if isinstance(trans['created_at'], str):
            trans['created_at'] = datetime.fromisoformat(trans['created_at'])
    return transactions

@api_router.patch("/transactions/{transaction_id}", response_model=Transaction)
async def update_transaction_status(transaction_id: str, update: TransactionUpdateStatus, admin = Depends(verify_admin)):
    result = await db.transactions.update_one({"id": transaction_id}, {"$set": {"status": update.status}})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Transaction not found")
    
    trans = await db.transactions.find_one({"id": transaction_id}, {"_id": 0})
    if isinstance(trans['created_at'], str):
        trans['created_at'] = datetime.fromisoformat(trans['created_at'])
    return Transaction(**trans)

# ============ DASHBOARD STATS ============

@api_router.get("/dashboard/stats", response_model=DashboardStats)
async def get_dashboard_stats(admin = Depends(verify_admin)):
    all_transactions = await db.transactions.find({"status": "completed"}, {"_id": 0}).to_list(10000)
    
    total_sales = sum(t['price'] for t in all_transactions)
    total_transactions = len(all_transactions)
    
    # Today's transactions
    today_start = datetime.now(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0)
    today_transactions = [
        t for t in all_transactions 
        if datetime.fromisoformat(t['created_at']) >= today_start
    ]
    today_sales = sum(t['price'] for t in today_transactions)
    
    # Network-wise sales
    network_sales = {}
    for t in all_transactions:
        network = t['network']
        if network not in network_sales:
            network_sales[network] = 0
        network_sales[network] += t['price']
    
    return DashboardStats(
        total_sales=total_sales,
        today_sales=today_sales,
        total_transactions=total_transactions,
        today_transactions=len(today_transactions),
        network_sales=network_sales
    )

# ============ SETTINGS ============

@api_router.get("/settings", response_model=Settings)
async def get_settings():
    settings = await db.settings.find_one({"id": "settings"}, {"_id": 0})
    if not settings:
        # Return default settings
        default_settings = Settings()
        doc = default_settings.model_dump()
        doc['updated_at'] = doc['updated_at'].isoformat()
        await db.settings.insert_one(doc)
        return default_settings
    
    if isinstance(settings['updated_at'], str):
        settings['updated_at'] = datetime.fromisoformat(settings['updated_at'])
    return Settings(**settings)

@api_router.patch("/settings", response_model=Settings)
async def update_settings(update: SettingsUpdate, admin = Depends(verify_admin)):
    update_data = {k: v for k, v in update.model_dump().items() if v is not None}
    update_data['updated_at'] = datetime.now(timezone.utc).isoformat()
    
    await db.settings.update_one(
        {"id": "settings"},
        {"$set": update_data},
        upsert=True
    )
    
    settings = await db.settings.find_one({"id": "settings"}, {"_id": 0})
    if isinstance(settings['updated_at'], str):
        settings['updated_at'] = datetime.fromisoformat(settings['updated_at'])
    return Settings(**settings)

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
