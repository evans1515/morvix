"""MORVIX — Router: Admin"""
from uuid import UUID
from typing import Optional
from fastapi import APIRouter, HTTPException, Query
router = APIRouter()

@router.get("/stats",        summary="Stats globales")
async def global_stats():
    """KPIs: annonces actives, vendeurs, revenus, signalements en attente."""
    raise HTTPException(status_code=501, detail="À implémenter")

@router.get("/listings/pending", summary="Annonces en attente de validation")
async def pending_listings(page: int = Query(1, ge=1)):
    raise HTTPException(status_code=501, detail="À implémenter")

@router.post("/listings/{id}/approve", summary="Approuver une annonce")
async def approve_listing(id: UUID):
    raise HTTPException(status_code=501, detail="À implémenter")

@router.post("/listings/{id}/reject", summary="Rejeter une annonce")
async def reject_listing(id: UUID, reason: str):
    raise HTTPException(status_code=501, detail="À implémenter")

@router.get("/reports",      summary="Signalements")
async def get_reports(page: int = Query(1, ge=1)):
    raise HTTPException(status_code=501, detail="À implémenter")

@router.get("/users",        summary="Liste des utilisateurs")
async def get_users(role: Optional[str]=None, page: int=Query(1,ge=1)):
    raise HTTPException(status_code=501, detail="À implémenter")

@router.post("/users/{id}/ban",   summary="Bannir un utilisateur")
async def ban_user(id: UUID, reason: str):
    raise HTTPException(status_code=501, detail="À implémenter")

@router.post("/users/{id}/unban", summary="Débannir un utilisateur")
async def unban_user(id: UUID):
    raise HTTPException(status_code=501, detail="À implémenter")

@router.post("/message",     summary="Envoyer message groupé ou individuel")
async def send_message(target: str, body: str, channel: str="push"):
    raise HTTPException(status_code=501, detail="À implémenter")

@router.post("/shops/{slug}/sponsor", summary="Sponsoriser une boutique")
async def sponsor_shop(slug: str):
    raise HTTPException(status_code=501, detail="À implémenter")
