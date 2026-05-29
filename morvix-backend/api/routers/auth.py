"""MORVIX — Router: Auth (délégué à Supabase Auth)"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
router = APIRouter()

class RegisterIn(BaseModel):
    email: Optional[str] = None
    phone: Optional[str] = None
    password: str
    full_name: str
    country_code: str = "CI"
    preferred_lang: str = "fr"

@router.post("/register", summary="Inscription")
async def register(data: RegisterIn):
    """Crée un compte via Supabase Auth. Envoie OTP si inscription par téléphone."""
    raise HTTPException(status_code=501, detail="À implémenter")

@router.post("/login",    summary="Connexion email/téléphone")
async def login(identifier: str, password: str):
    raise HTTPException(status_code=501, detail="À implémenter")

@router.post("/google",   summary="Connexion Google OAuth2")
async def google_auth(token: str):
    raise HTTPException(status_code=501, detail="À implémenter")

@router.post("/verify-otp", summary="Vérifier OTP téléphone")
async def verify_otp(phone: str, otp: str):
    raise HTTPException(status_code=501, detail="À implémenter")

@router.post("/logout",   summary="Déconnexion")
async def logout():
    raise HTTPException(status_code=501, detail="À implémenter")

@router.post("/refresh",  summary="Rafraîchir le token JWT")
async def refresh_token(refresh_token: str):
    raise HTTPException(status_code=501, detail="À implémenter")
