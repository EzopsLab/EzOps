from pydantic import BaseModel
from typing import Optional


class CommandRequest(BaseModel):
    source: str
    type: str
    instruction: Optional[str] = None
    command: Optional[str] = None
    path: Optional[str] = "."
    build: Optional[bool] = False
    tag: Optional[str] = None
    push: Optional[bool] = False
