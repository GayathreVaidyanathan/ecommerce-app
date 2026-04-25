from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routers import users, products, orders
from models.models import Product
from sqlalchemy.orm import Session

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables
Base.metadata.create_all(bind=engine)

# Seed products on startup
@app.on_event("startup")
def seed_products():
    db = Session(engine)
    if db.query(Product).count() == 0:
        products_data = [
            Product(name="Wireless Headphones", description="Premium sound quality", price=59.99, category="Electronics", image_url="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300", stock=15),
            Product(name="Running Shoes", description="Lightweight and comfortable", price=89.99, category="Sports", image_url="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300", stock=20),
            Product(name="Coffee Maker", description="Brew perfect coffee every time", price=49.99, category="Kitchen", image_url="https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=300", stock=10),
            Product(name="Python Programming Book", description="Learn Python from scratch", price=29.99, category="Books", image_url="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300", stock=25),
            Product(name="Yoga Mat", description="Non-slip premium yoga mat", price=34.99, category="Sports", image_url="https://images.unsplash.com/photo-1601925228158-c9225c27e2f0?w=300", stock=18),
            Product(name="Bluetooth Speaker", description="360 degree surround sound", price=79.99, category="Electronics", image_url="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300", stock=12),
            Product(name="Cooking Pan Set", description="Non-stick premium pans", price=44.99, category="Kitchen", image_url="https://images.unsplash.com/photo-1585515320310-259814833e62?w=300", stock=8),
            Product(name="Novel - The Alchemist", description="A journey of self-discovery", price=14.99, category="Books", image_url="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300", stock=30),
        ]
        db.add_all(products_data)
        db.commit()
    db.close()

app.include_router(users.router, prefix="/users", tags=["users"])
app.include_router(products.router, prefix="/products", tags=["products"])
app.include_router(orders.router, prefix="/orders", tags=["orders"])

@app.get("/")
def root():
    return {"message": "E-commerce API is running!"}