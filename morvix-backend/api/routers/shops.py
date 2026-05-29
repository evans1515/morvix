"""
MORVIX — Router: Shops (boutiques)
Gestion des boutiques PREMIUM / PRO / ULTRA
"""

from uuid import UUID
from typing import Optional, List
from fastapi import APIRouter, HTTPException, Query, status
from pydantic import BaseModel
from datetime import datetime, time
from enum import Enum

router = APIRouter()


class ShopPlan(str, Enum):
    PREMIUM = "PREMIUM"
    PRO     = "PRO"
    ULTRA   = "ULTRA"


class ShopCreate(BaseModel):
    slug:           str
    name:           str
    description:    Optional[str]   = None
    welcome_msg:    Optional[str]   = None
    country_code:   str
    city:           str
    address:        Optional[str]   = None
    phone_whatsapp: Optional[str]   = None
    plan:           ShopPlan
    opens_at:       Optional[time]  = None
    closes_at:      Optional[time]  = None
    open_days:      Optional[List[int]] = [1,2,3,4,5,6]


class ShopOut(BaseModel):
    id:             UUID
    slug:           str
    name:           str
    description:    Optional[str]
    welcome_msg:    Optional[str]
    cover_url:      Optional[str]
    logo_url:       Optional[str]
    country_code:   str
    city:           str
    plan:           ShopPlan
    status:         str
    is_verified:    bool
    is_sponsored:   bool
    rating_avg:     Optional[float]
    rating_count:   int
    total_listings: int
    total_leads:    int
    opens_at:       Optional[time]
    closes_at:      Optional[time]
    open_days:      Optional[List[int]]
    created_at:     datetime

    class Config:
        from_attributes = True


# ─── ENDPOINTS PUBLICS ────────────────────────────────────────

@router.get("/{slug}", response_model=ShopOut, summary="Détail d'une boutique")
async def get_shop(slug: str):
    """
    Retourne la boutique publique par son slug.
    URL: morvix.com/boutique/{slug}
    """
    raise HTTPException(status_code=501, detail="À implémenter")


@router.get("/{slug}/listings", summary="Annonces d'une boutique")
async def get_shop_listings(
    slug: str,
    category: Optional[str] = None,
    page: int = Query(1, ge=1),
    per_page: int = Query(20, ge=1, le=50),
):
    """Retourne toutes les annonces actives d'une boutique, filtrables par catégorie."""
    raise HTTPException(status_code=501, detail="À implémenter")


@router.get("/{slug}/reviews", summary="Avis d'une boutique")
async def get_shop_reviews(slug: str, page: int = Query(1, ge=1)):
    """Retourne les avis clients d'une boutique (les plus récents d'abord)."""
    raise HTTPException(status_code=501, detail="À implémenter")


# ─── ENDPOINTS PRIVÉS (propriétaire boutique) ─────────────────

@router.post("", status_code=status.HTTP_201_CREATED, response_model=ShopOut,
             summary="Créer une boutique")
async def create_shop(data: ShopCreate):
    """
    Crée une boutique après paiement de l'abonnement.
    Slug unique, généré automatiquement si non fourni.
    """
    raise HTTPException(status_code=501, detail="À implémenter")


@router.patch("/{slug}", response_model=ShopOut, summary="Modifier la boutique")
async def update_shop(slug: str, data: dict):
    """Met à jour les infos de la boutique (propriétaire uniquement)."""
    raise HTTPException(status_code=501, detail="À implémenter")


@router.get("/{slug}/orders", summary="Commandes reçues (PREMIUM+)")
async def get_shop_orders(
    slug: str,
    status_filter: Optional[str] = None,
    page: int = Query(1, ge=1),
):
    """
    Retourne les réservations reçues par la boutique.
    Réservé aux boutiques PREMIUM / PRO / ULTRA.
    """
    raise HTTPException(status_code=501, detail="À implémenter")


@router.get("/{slug}/stats", summary="Statistiques boutique (PRO+)")
async def get_shop_stats(slug: str, period: str = Query("30", regex="^(30|60|90)$")):
    """
    Retourne les stats de la boutique sur 30/60/90 jours.
    Réservé aux boutiques PRO et ULTRA.
    """
    raise HTTPException(status_code=501, detail="À implémenter")


@router.post("/{slug}/share-link", summary="Générer lien de partage")
async def get_share_link(slug: str):
    """Retourne le lien de partage de la boutique."""
    return {"url": f"https://morvix.com/boutique/{slug}"}
