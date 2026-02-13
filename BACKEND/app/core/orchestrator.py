from app.llm.resolver import resolve_intent
from app.core.workflows import containerize_workflow


def orchestrate_command(request_data: dict):
    request_type = request_data.get("type")

    # Structured
    if request_type == "structured":
        command = request_data.get("command")

        if command == "containerize":
            path = request_data.get("path")
            return containerize_workflow(path=path,
                build=request_data.get("build", False),
                tag=request_data.get("tag"),
                push=request_data.get("push", False))

        return {
            "status": "error",
            "message": f"Unknown structured command: {command}"
        }

    # Natural Language
    elif request_type == "nl":
        instruction = request_data.get("instruction")

        resolved = resolve_intent(instruction)

        if resolved.get("type") == "structured":
            return orchestrate_command({
                "type": "structured",
                "command": resolved.get("command"),
                "path": request_data.get("path", ".")  # default current folder
            })

        return {
            "status": "error",
            "message": "Unable to resolve instruction"
        }

    # System
    elif request_type == "system":
        return {
            "status": "ok",
            "message": "System is running"
        }

    return {
        "status": "error",
        "message": "Invalid command type"
    }
