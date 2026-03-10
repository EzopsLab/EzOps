from fastapi import APIRouter, Depends
from app.core.security.auth import verify_request
from app.core.security.devices import revoke_device

router = APIRouter()

@router.post("/revoke-device")
async def revoke(
    device_id: str = Depends(verify_request)
):
    revoke_device(device_id)

    return {
        "status": "success",
        "message": "Device revoked successfully"
    }