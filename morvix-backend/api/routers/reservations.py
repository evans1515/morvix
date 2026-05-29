"""
MORVIX — Router: Reservations
Formulaires de réservation (vente / location / outil)
"""

from uuid import UUID
from typing import Optional
from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, validator
from datetime import date, datetime
from enum import Enum

router = APIRouter()


class ReservationCreate(BaseModel):
    listing_id:     UUID
    client_name:    str
    client_phone:   str
    client_message: Optional[str]  = None
    # Vente
    visit_date:     Optional[date] = None
    # Location
    rent_start:     Optional[date] = None
    rent_end:       Optional[date] = None
    with_driver:    Optional[bool] = None
    # Outil
    quantity:       Optional[int]  = 1

    @validator('rent_end')
    def end_after_start(cls, v, values):
        if v and values.get('rent_start') and v <= values['rent_start']:
            raise ValueError('rent_end doit être après rent_start')
        return v


class ReservationOut(BaseModel):
    id:             UUID
    listing_id:     UUID
    status:         str
    client_name:    str
    client_phone:   str
    visit_date:     Optional[date]
    rent_start:     Optional[date]
    rent_end:       Optional[date]
    rent_days:      Optional[int]
    with_driver:    Optional[bool]
    total_price:    Optional[int]
    quantity:       Optional[int]
    whatsapp_sent:  bool
    created_at:     datetime

    class Config:
        from_attributes = True


@router.post("", response_model=ReservationOut, status_code=status.HTTP_201_CREATED,
             summary="Créer une réservation")
async def create_reservation(data: ReservationCreate):
    """
    Crée une réservation pour une annonce de boutique.
    1. Vérifie que le vendeur a une boutique active (PREMIUM/PRO/ULTRA)
    2. Calcule le total (location: jours × prix/jour)
    3. Enregistre en BDD
    4. Envoie automatiquement une fiche WhatsApp au vendeur (via Twilio)
    5. Envoie un email de confirmation au client (via Resend)
    Accessible sans être connecté (client_name + client_phone suffisent).
    """
    raise HTTPException(status_code=501, detail="À implémenter")


@router.get("/{reservation_id}", response_model=ReservationOut,
            summary="Détail d'une réservation")
async def get_reservation(reservation_id: UUID):
    """Retourne une réservation (vendeur ou client concerné uniquement)."""
    raise HTTPException(status_code=501, detail="À implémenter")


@router.patch("/{reservation_id}/confirm", summary="Confirmer une réservation")
async def confirm_reservation(reservation_id: UUID):
    """Le vendeur confirme une réservation en attente."""
    raise HTTPException(status_code=501, detail="À implémenter")


@router.patch("/{reservation_id}/cancel", summary="Annuler une réservation")
async def cancel_reservation(reservation_id: UUID):
    """Le vendeur ou le client annule une réservation."""
    raise HTTPException(status_code=501, detail="À implémenter")


@router.patch("/{reservation_id}/complete", summary="Clôturer une réservation")
async def complete_reservation(reservation_id: UUID):
    """Le vendeur marque la réservation comme terminée."""
    raise HTTPException(status_code=501, detail="À implémenter")
