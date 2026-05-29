"""
MORVIX — Router: Boosts & Paiements
Achat de boosts unitaires et abonnements boutique
"""

from uuid import UUID
from typing import Optional
from fastapi import APIRouter, HTTPException, Request, status
from pydantic import BaseModel
from datetime import datetime
from enum import Enum

router = APIRouter()


class BoostDuration(int, Enum):
    three_days   = 3
    seven_days   = 7
    thirty_days  = 30


BOOST_PRICES_USD = {3: 0.80, 7: 1.60, 30: 4.80}

PLAN_PRICES_USD = {
    "PREMIUM": 9.00,
    "PRO":    16.00,
    "ULTRA":  48.00,
}

PLAN_BOOSTS_PER_MONTH = {
    "PREMIUM": 1,
    "PRO":     5,
    "ULTRA":  15,
}

PLAN_MAX_LISTINGS = {
    "PREMIUM": 15,
    "PRO":     50,
    "ULTRA":   999999,  # illimité
}


class BoostPurchase(BaseModel):
    listing_id:     UUID
    duration_days:  BoostDuration
    payment_method: str     # stripe | pawapay


class SubscriptionCreate(BaseModel):
    plan:           str     # PREMIUM | PRO | ULTRA
    payment_method: str     # stripe | pawapay


class PaymentOut(BaseModel):
    checkout_url:   str     # URL de paiement (Stripe Checkout ou PawaPay)
    payment_ref:    str
    amount_usd:     float
    expires_at:     Optional[datetime]


# ─── BOOSTS UNITAIRES ────────────────────────────────────────

@router.post("/boost", response_model=PaymentOut, status_code=status.HTTP_201_CREATED,
             summary="Acheter un boost unitaire")
async def purchase_boost(data: BoostPurchase):
    """
    Génère une session de paiement pour un boost unitaire.
    Disponible pour tous les vendeurs (simple + boutique).
    Durées: 3j ($0.80) | 7j ($1.60) | 30j ($4.80)
    """
    price = BOOST_PRICES_USD[data.duration_days]
    # TODO: Créer session Stripe ou PawaPay selon payment_method
    raise HTTPException(status_code=501, detail="À implémenter")


@router.post("/subscription", response_model=PaymentOut, status_code=status.HTTP_201_CREATED,
             summary="S'abonner à un plan boutique")
async def create_subscription(data: SubscriptionCreate):
    """
    Génère une session de paiement pour un abonnement mensuel.
    PREMIUM: $9 | PRO: $16 | ULTRA: $48 (via Stripe ou PawaPay)
    """
    if data.plan not in PLAN_PRICES_USD:
        raise HTTPException(status_code=400, detail="Plan invalide")
    price = PLAN_PRICES_USD[data.plan]
    raise HTTPException(status_code=501, detail="À implémenter")


# ─── WEBHOOKS ─────────────────────────────────────────────────

@router.post("/webhook/stripe", summary="Webhook Stripe")
async def stripe_webhook(request: Request):
    """
    Reçoit les événements Stripe (paiement confirmé, abonnement expiré...).
    SÉCURITÉ: Vérifie la signature Stripe avant traitement.
    """
    # Vérifier stripe-signature header
    # Traiter: checkout.session.completed, payment_intent.payment_failed
    raise HTTPException(status_code=501, detail="À implémenter")


@router.post("/webhook/pawapay", summary="Webhook PawaPay")
async def pawapay_webhook(request: Request):
    """
    Reçoit les callbacks PawaPay (Mobile Money Afrique).
    Traite: COMPLETED, FAILED, REVERSED
    """
    raise HTTPException(status_code=501, detail="À implémenter")
