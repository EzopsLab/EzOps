from pathlib import Path
import subprocess
from app.workflows.detect import detect_project_type
from app.workflows.dockerfile_generator import generate_dockerfile
from app.utils.docker_check import is_docker_installed, is_docker_running


def containerize_workflow(path: str):
    try:
        abs_path = Path(path).resolve()

        if not abs_path.exists():
            return {
                "status": "error",
                "message": f"Path does not exist: {abs_path}"
            }

        # Check Docker installed
        if not is_docker_installed():
            return {
                "status": "error",
                "message": (
                    "Docker is not installed.\n"
                    "Please install Docker Desktop:\n"
                    "https://www.docker.com/products/docker-desktop/"
                )
            }

        # Check Docker running
        if not is_docker_running():
            return {
                "status": "error",
                "message": (
                    "Docker is installed but not running.\n"
                    "Please start Docker Desktop and try again."
                )
            }

        project_type = detect_project_type(abs_path)

        if project_type == "unknown":
            return {
                "status": "error",
                "message": "Could not detect project type"
            }

        dockerfile_path = generate_dockerfile(abs_path, project_type)

        subprocess.run(
            ["docker", "build", "-t", "devops-genie-app", str(abs_path)],
            check=True
        )

        return {
            "status": "success",
            "workflow": "containerize",
            "project_type": project_type,
            "dockerfile_created_at": str(dockerfile_path),
            "message": "Docker image built successfully"
        }

    except subprocess.CalledProcessError:
        return {
            "status": "error",
            "message": "Docker build failed. Please check Docker logs."
        }

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }
