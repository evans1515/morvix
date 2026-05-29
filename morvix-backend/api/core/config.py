"""
MORVIX — Configuration centralisée
Toutes les variables d'environnement sont lues depuis .env
JAMAIS de valeurs sensibles dans le code
"""

from pydantic_settings import BaseSettings
from functools import lru_cache
from typing import List


class Settings(BaseSettings):
    # ─── APP ─────────────────────────────────────────────
    APP_NAME: str = "MORVIX API"
    DEBUG: bool = False
    SECRET_KEY: str                             # JWT secret — OBLIGATOIRE

    ALLOWED_ORIGINS: List[str] = [
        "https://morvix.com",
        "https://www.morvix.com",
        "https://admin.morvix.com",
    ]
    ALLOWED_HOSTS: List[str] = [
        "morvix.com",
        "www.morvix.com",
        "api.morvix.com",
        "admin.morvix.com",
    ]

    # ─── SUPABASE ────────────────────────────────────────
    SUPABASE_URL: str
    SUPABASE_ANON_KEY: str
    SUPABASE_SERVICE_ROLE_KEY: str              # Utilisé uniquement côté serveur
    DATABASE_URL: str                           # PostgreSQL direct (pour SQLAlchemy)

    # ─── TWILIO (WhatsApp + Proxy) ───────────────────────
    TWILIO_ACCOUNT_SID: str
    TWILIO_AUTH_TOKEN: str
    TWILIO_WHATSAPP_FROM: str                   # whatsapp:+14155238886
    TWILIO_PROXY_SERVICE_SID: str

    # ─── PAIEMENTS ───────────────────────────────────────
    STRIPE_SECRET_KEY: str
    STRIPE_WEBHOOK_SECRET: str
    PAWAPAY_API_KEY: str
    PAWAPAY_BASE_URL: str = "https://api.pawapay.io"

    # ─── STOCKAGE ────────────────────────────────────────
    CLOUDINARY_CLOUD_NAME: str
    CLOUDINARY_API_KEY: str
    CLOUDINARY_API_SECRET: str
    CLOUDFLARE_R2_BUCKET: str
    CLOUDFLARE_R2_ENDPOINT: str
    CLOUDFLARE_R2_ACCESS_KEY: str
    CLOUDFLARE_R2_SECRET_KEY: str

    # ─── NOTIFICATIONS ───────────────────────────────────
    ONESIGNAL_APP_ID: str
    ONESIGNAL_REST_KEY: str

    # ─── EMAILS ──────────────────────────────────────────
    RESEND_API_KEY: str
    EMAIL_FROM: str = "noreply@morvix.com"
    EMAIL_FROM_NAME: str = "MORVIX"

    # ─── SMS (Africa's Talking) ───────────────────────────
    AT_API_KEY: str
    AT_USERNAME: str
    AT_SENDER_ID: str = "MORVIX"

    # ─── CACHE (Upstash Redis) ────────────────────────────
    REDIS_URL: str

    # ─── AI ──────────────────────────────────────────────
    DEEPSEEK_API_KEY: str
    GEMINI_API_KEY: str

    # ─── RATE LIMITING ───────────────────────────────────
    RATE_LIMIT_CONTACT: int = 10       # contacts / heure / IP
    RATE_LIMIT_REGISTER: int = 5       # inscriptions / heure / IP
    RATE_LIMIT_SEARCH: int = 100       # recherches / minute / IP

    class Config:
        env_file = ".env"
        case_sensitive = True


@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
