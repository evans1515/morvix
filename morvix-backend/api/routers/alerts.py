"""
MORVIX — Router: Alerts (alertes prix et nouvelles annonces)
"""

from uuid import UUID
from typing import Optional, List
from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
from datetime import datetime
from enum import Enum

router = APIRouter()


class AlertType(str, Enum):
    price       = "price"
    new_listing = "new_listing"


class AlertCreate(BaseModel):
    type:           AlertType
    listing_type:   Optional[str]   = None
    brand_id:       Optional[int]   = None
    model_keyword:  Optional[str]   = None
    country_code:   Optional[str]   = None
    city:           Optional[str]   = None
    price_max:      Optional[int]   = None
    fuel:           Optional[str]   = None
    year_min:       Optional[int]   = None


class AlertOut(BaseModel):
    id:             UUID
    type:           AlertType
    listing_type:   Optional[str]
    brand_id:       Optional[int]
    model_keyword:  Optional[str]
    country_code:   Optional[str]
    city:           Optional[str]
    price_max:      Optional[int]
    fuel:           Optional[str]
    year_min:       Optional[int]
    is_active:      bool
    triggered_count: int
    last_triggered: Optional[datetime]
    created_at:     datetime

    class Config:
        from_attributes = True


@router.get("", response_model=List[AlertOut], summary="Mes alertes")
async def get_my_alerts():
    """Retourne toutes les alertes du client connecté."""
    raise HTTPException(status_code=501, detail="À implémenter")


@router.post("", response_model=AlertOut, status_code=status.HTTP_201_CREATED,
             summary="Créer une alerte")
async def create_alert(data: AlertCreate):
    """
    Crée une alerte.
    - Type 'price': notifie quand le prix d'un type de véhicule passe sous price_max
    - Type 'new_listing': notifie dès qu'une nouvelle annonce correspond aux critères
    Notification envoyée par push (OneSignal) + WhatsApp si activé.
    """
    raise HTTPException(status_code=501, detail="À implémenter")


@router.patch("/{alert_id}/toggle", summary="Activer / désactiver une alerte")
async def toggle_alert(alert_id: UUID):
    """Bascule l'état actif/inactif d'une alerte."""
    raise HTTPException(status_code=501, detail="À implémenter")


@router.delete("/{alert_id}", status_code=status.HTTP_204_NO_CONTENT,
               summary="Supprimer une alerte")
async def delete_alert(alert_id: UUID):
    """Supprime une alerte définitivement."""
    raise HTTPException(status_code=501, detail="À implémenter")
