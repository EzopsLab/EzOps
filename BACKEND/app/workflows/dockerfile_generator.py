import os
from pathlib import Path


def generate_dockerfile(path: Path, project_type: str) -> Path:
    dockerfile_path = path / "Dockerfile"

    if project_type == "python":
        content = """FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
"""

    elif project_type == "node":
        content = """FROM node:20

WORKDIR /app

COPY package.json package-lock.json* ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["node", "index.js"]
"""

    else:
        raise ValueError("Unsupported project type")

    # Write Dockerfile
    with open(dockerfile_path, "w") as f:
        f.write(content)

    # Create .dockerignore
    dockerignore_path = path / ".dockerignore"

    dockerignore_content = """venv
__pycache__
*.pyc
.env
.git
node_modules
"""

    with open(dockerignore_path, "w") as f:
        f.write(dockerignore_content)

    return dockerfile_path
