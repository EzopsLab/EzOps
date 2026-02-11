from pydantic import BaseModel
from typing import Optional


class CommandRequest(BaseModel):
    source: str
    type: str
    command: Optional[str] = None
    instruction: Optional[str] = None
    path: Optional[str] = None
