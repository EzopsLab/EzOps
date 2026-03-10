from fastapi import APIRouter
from app.core.security.devices import register_device
import secrets

router = APIRouter()

@router.post("/register-device")
async def register():
    #  Generate secure random values
    device_id = secrets.token_hex(8)
    device_secret = secrets.token_hex(32)

    #  Store in DB
    register_device(device_id, device_secret)

    return {
        "deviceId": device_id,
        "deviceSecret": device_secret
    }