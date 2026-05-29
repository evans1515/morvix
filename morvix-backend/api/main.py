"""
MORVIX — FastAPI Backend
Point d'entrée principal de l'API
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware

from api.core.config import settings
from api.core.database import engine
from api.routers import listings, shops, auth, users, alerts, reservations, boosts, admin


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Cycle de vie de l'application (démarrage / arrêt)."""
    print("🚀 MORVIX API démarrée")
    yield
    print("🛑 MORVIX API arrêtée")


app = FastAPI(
    title="MORVIX API",
    description="Marketplace automobile panafricaine — API REST",
    version="1.0.0",
    docs_url="/api/docs" if settings.DEBUG else None,      # Swagger désactivé en prod
    redoc_url="/api/redoc" if settings.DEBUG else None,
    openapi_url="/api/openapi.json" if settings.DEBUG else None,
    lifespan=lifespan,
)

# ─── MIDDLEWARE ───────────────────────────────────────────────

# CORS — uniquement les domaines MORVIX autorisés
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["*"],
)

# Trusted hosts — protection anti-host-header injection
app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=settings.ALLOWED_HOSTS,
)

# ─── ROUTERS ─────────────────────────────────────────────────
app.include_router(auth.router,         prefix="/api/v1/auth",         tags=["Auth"])
app.include_router(users.router,        prefix="/api/v1/users",        tags=["Users"])
app.include_router(listings.router,     prefix="/api/v1/listings",     tags=["Listings"])
app.include_router(shops.router,        prefix="/api/v1/shops",        tags=["Shops"])
app.include_router(alerts.router,       prefix="/api/v1/alerts",       tags=["Alerts"])
app.include_router(reservations.router, prefix="/api/v1/reservations", tags=["Reservations"])
app.include_router(boosts.router,       prefix="/api/v1/boosts",       tags=["Boosts"])
app.include_router(admin.router,        prefix="/api/v1/admin",        tags=["Admin"])


@app.get("/api/health", tags=["Health"])
async def health_check():
    return {"status": "ok", "version": "1.0.0", "service": "morvix-api"}
