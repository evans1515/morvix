"""MORVIX — Router: Users / Profiles"""
from uuid import UUID
from fastapi import APIRouter, HTTPException
router = APIRouter()

@router.get("/me",                    summary="Mon profil")
async def get_me(): raise HTTPException(status_code=501, detail="À implémenter")

@router.patch("/me",                  summary="Modifier mon profil")
async def update_me(data: dict): raise HTTPException(status_code=501, detail="À implémenter")

@router.get("/me/favorites",          summary="Mes favoris")
async def get_favorites(): raise HTTPException(status_code=501, detail="À implémenter")

@router.post("/me/favorites/{id}",    summary="Ajouter un favori")
async def add_favorite(id: UUID): raise HTTPException(status_code=501, detail="À implémenter")

@router.delete("/me/favorites/{id}",  summary="Retirer un favori")
async def remove_favorite(id: UUID): raise HTTPException(status_code=501, detail="À implémenter")

@router.get("/me/notifications",      summary="Mes notifications")
async def get_notifications(): raise HTTPException(status_code=501, detail="À implémenter")

@router.post("/me/notifications/read",summary="Marquer tout comme lu")
async def mark_all_read(): raise HTTPException(status_code=501, detail="À implémenter")

@router.get("/{id}",                  summary="Profil public d'un vendeur")
async def get_public_profile(id: UUID): raise HTTPException(status_code=501, detail="À implémenter")
