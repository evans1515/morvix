"""
MORVIX — Router: Listings (annonces)
Endpoints publics et privés pour la gestion des annonces
"""

from uuid import UUID
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query, status, Request
from pydantic import BaseModel, Field
from datetime import datetime
from enum import Enum

router = APIRouter()


# ─── SCHEMAS ─────────────────────────────────────────────────

class ListingType(str, Enum):
    sale = "sale"
    rent = "rent"
    tool = "tool"

class ListingStatus(str, Enum):
    active   = "active"
    pending  = "pending"
    paused   = "paused"
    sold     = "sold"
    reserved = "reserved"
    rejected = "rejected"

class FuelType(str, Enum):
    essence  = "essence"
    diesel   = "diesel"
    hybride  = "hybride"
    electrique = "electrique"
    gpl      = "gpl"

class ListingCreate(BaseModel):
    type:           ListingType
    brand_id:       Optional[int]     = None
    brand_name:     Optional[str]     = None
    model:          Optional[str]     = None
    year:           Optional[int]     = None
    mileage:        Optional[int]     = None
    fuel:           Optional[FuelType]= None
    transmission:   Optional[str]     = None
    color:          Optional[str]     = None
    price:          int               = Field(..., ge=0)
    currency:       str               = "XOF"
    is_negotiable:  bool              = False
    rent_per_day:   Optional[int]     = None
    rent_deposit:   Optional[int]     = None
    with_driver:    Optional[bool]    = None
    country_code:   str
    city:           str
    district:       Optional[str]     = None
    description:    Optional[str]     = None
    allow_whatsapp: bool              = True
    allow_call:     bool              = True
    allow_reserve:  bool              = False

class ListingOut(BaseModel):
    id:             UUID
    type:           ListingType
    status:         ListingStatus
    title:          str
    slug:           str
    brand_name:     Optional[str]
    model:          Optional[str]
    year:           Optional[int]
    mileage:        Optional[int]
    fuel:           Optional[FuelType]
    transmission:   Optional[str]
    color:          Optional[str]
    price:          int
    currency:       str
    is_negotiable:  bool
    rent_per_day:   Optional[int]
    rent_deposit:   Optional[int]
    with_driver:    Optional[bool]
    country_code:   str
    city:           str
    district:       Optional[str]
    description:    Optional[str]
    views_count:    int
    leads_count:    int
    likes_count:    int
    is_boosted:     bool
    is_pinned:      bool
    boost_expires_at: Optional[datetime]
    published_at:   Optional[datetime]
    created_at:     datetime
    images:         List[str] = []      # URLs des images
    seller_plan:    Optional[str]       # PREMIUM | PRO | ULTRA | null
    shop_slug:      Optional[str]

    class Config:
        from_attributes = True

class ListingsResponse(BaseModel):
    total:    int
    page:     int
    per_page: int
    results:  List[ListingOut]


# ─── ENDPOINTS PUBLICS ────────────────────────────────────────

@router.get("", response_model=ListingsResponse, summary="Liste des annonces actives")
async def get_listings(
    # Filtres principaux
    type:         Optional[ListingType] = None,
    country_code: Optional[str]         = Query(None, max_length=2),
    city:         Optional[str]         = None,
    brand_id:     Optional[int]         = None,
    # Filtres prix
    price_min:    Optional[int]         = Query(None, ge=0),
    price_max:    Optional[int]         = Query(None, ge=0),
    # Filtres véhicule
    fuel:         Optional[FuelType]    = None,
    year_min:     Optional[int]         = Query(None, ge=1950),
    year_max:     Optional[int]         = Query(None, le=2030),
    mileage_max:  Optional[int]         = Query(None, ge=0),
    transmission: Optional[str]         = None,
    # Recherche texte
    q:            Optional[str]         = Query(None, max_length=100),
    # Tri
    sort:         str                   = Query("recent", regex="^(recent|price_asc|price_desc|popular)$"),
    # Pagination
    page:         int                   = Query(1, ge=1),
    per_page:     int                   = Query(20, ge=1, le=50),
):
    """
    Retourne les annonces actives avec filtres, tri et pagination.
    Les annonces boostées/épinglées apparaissent en premier.
    """
    # TODO: Implémenter avec Supabase client
    # Logique de tri:
    # 1. is_pinned DESC (annonces épinglées ULTRA en premier)
    # 2. is_boosted DESC (annonces boostées ensuite)
    # 3. refreshed_at DESC (fraîcheur)
    raise HTTPException(status_code=501, detail="À implémenter avec Supabase")


@router.get("/{listing_id}", response_model=ListingOut, summary="Détail d'une annonce")
async def get_listing(listing_id: UUID, request: Request):
    """
    Retourne le détail d'une annonce.
    Incrémente le compteur de vues de façon asynchrone.
    """
    raise HTTPException(status_code=501, detail="À implémenter avec Supabase")


@router.get("/{listing_id}/similar", response_model=List[ListingOut], summary="Annonces similaires")
async def get_similar_listings(listing_id: UUID, limit: int = Query(6, ge=1, le=12)):
    """
    Retourne des annonces similaires (même marque, catégorie, fourchette de prix ±20%).
    Utilisé pour la section "Véhicules similaires" sur la fiche.
    """
    raise HTTPException(status_code=501, detail="À implémenter avec Supabase")


# ─── ENDPOINTS PRIVÉS (vendeur connecté) ─────────────────────

@router.post("", response_model=ListingOut, status_code=status.HTTP_201_CREATED,
             summary="Créer une annonce")
async def create_listing(data: ListingCreate):
    """
    Crée une nouvelle annonce.
    - Vendeur simple: max 3 annonces actives
    - PREMIUM: max 15 | PRO: max 50 | ULTRA: illimité
    - Passe en statut 'pending' (validation admin sous 24h)
    """
    raise HTTPException(status_code=501, detail="À implémenter avec Supabase")


@router.patch("/{listing_id}", response_model=ListingOut, summary="Modifier une annonce")
async def update_listing(listing_id: UUID, data: dict):
    """Modifie une annonce existante (propriétaire uniquement)."""
    raise HTTPException(status_code=501, detail="À implémenter avec Supabase")


@router.delete("/{listing_id}", status_code=status.HTTP_204_NO_CONTENT,
               summary="Supprimer une annonce")
async def delete_listing(listing_id: UUID):
    """Supprime une annonce (propriétaire uniquement)."""
    raise HTTPException(status_code=501, detail="À implémenter avec Supabase")


@router.post("/{listing_id}/pause", summary="Mettre en pause / réactiver")
async def toggle_pause_listing(listing_id: UUID):
    """Bascule le statut d'une annonce entre 'active' et 'paused'."""
    raise HTTPException(status_code=501, detail="À implémenter avec Supabase")


@router.post("/{listing_id}/refresh", summary="Remonter une annonce")
async def refresh_listing(listing_id: UUID):
    """
    Remet l'annonce en tête des résultats (refreshed_at = NOW()).
    Utilise un boost si disponible sur le plan, sinon achat unitaire requis.
    """
    raise HTTPException(status_code=501, detail="À implémenter avec Supabase")


@router.post("/{listing_id}/report", status_code=status.HTTP_201_CREATED,
             summary="Signaler une annonce")
async def report_listing(
    listing_id: UUID,
    reason: str = Query(..., max_length=60),
    details: Optional[str] = None,
):
    """Signale une annonce à l'équipe de modération."""
    raise HTTPException(status_code=501, detail="À implémenter avec Supabase")
