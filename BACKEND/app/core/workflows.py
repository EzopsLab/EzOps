from pathlib import Path
import subprocess
from app.workflows.detect import detect_project_type
from app.workflows.dockerfile_generator import generate_dockerfile
from app.utils.docker_check import is_docker_installed, is_docker_running


def containerize_workflow(
    path: str,
    build: bool = False,
    tag: str = None,
    push: bool = False,
):
    try:
        abs_path = Path(path).resolve()

        if not abs_path.exists():
            return {
                "status": "error",
                "message": f"Path does not exist: {abs_path}"
            }

        # Detect project type
        project_type = detect_project_type(abs_path)

        if project_type == "unknown":
            return {
                "status": "error",
                "message": "Could not detect project type"
            }

        # Generate Dockerfile
        dockerfile_path = generate_dockerfile(abs_path, project_type)

        # If build flag not provided → stop here
        if not build:
            return {
                "status": "success",
                "workflow": "containerize",
                "project_type": project_type,
                "dockerfile_created_at": str(dockerfile_path),
                "message": "Dockerfile generated successfully (build skipped)"
            }

        # Docker checks
        if not is_docker_installed():
            return {
                "status": "error",
                "message": "Docker is not installed. Please install Docker Desktop."
            }

        if not is_docker_running():
            return {
                "status": "error",
                "message": "Docker is installed but not running. Please start Docker Desktop."
            }

        image_tag = tag if tag else "devops-genie-app:latest"

        # Streaming generator
        def stream_process():
            yield f"\n🚀 Building Docker image: {image_tag}\n\n"

            build_process = subprocess.Popen(
                ["docker", "build", "-t", image_tag, str(abs_path)],
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=True,
            )

            for line in build_process.stdout:
                yield line

            build_process.wait()

            if build_process.returncode != 0:
                yield "\n❌ Docker build failed.\n"
                return

            yield f"\n✅ Build successful: {image_tag}\n"

            # If push flag is enabled
            if push:
                yield f"\n📦 Pushing image to Docker Hub: {image_tag}\n\n"

                push_process = subprocess.Popen(
                    ["docker", "push", image_tag],
                    stdout=subprocess.PIPE,
                    stderr=subprocess.STDOUT,
                    text=True,
                )

                for line in push_process.stdout:
                    yield line

                push_process.wait()

                if push_process.returncode != 0:
                    yield "\n❌ Docker push failed. Are you logged in? (docker login)\n"
                    return

                yield f"\n🎉 Image pushed successfully: {image_tag}\n"

        return stream_process()

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }
