import os
from pathlib import Path


def detect_project_type(path: Path) -> str:
    files = os.listdir(path)

    if "package.json" in files:
        return "node"

    if "requirements.txt" in files:
        return "python"

    return "unknown"
