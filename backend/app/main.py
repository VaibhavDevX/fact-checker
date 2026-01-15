from fastapi import FastAPI
from app.core.database import Base, engine

# models import is IMPORTANT for table creation
from app.models import user, fact_check

from app.routes import auth, fact_check as fact_routes

app = FastAPI(title="AI Fact Checking Backend")

# 🔹 Create DB tables
Base.metadata.create_all(bind=engine)

# 🔹 Routes
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(fact_routes.router, tags=["Fact Check"])
# ⚠️ prefix yahan MAT lagana kyunki router me already hai

# 🔹 Health check
@app.get("/api/health")
def health():
    return {"status": "ok"}
