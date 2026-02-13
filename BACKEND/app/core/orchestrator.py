from app.core.workflows import containerize_workflow
from app.llm.resolver import resolve_intent




def orchestrate_command(request_data: dict):
    print("ORCHESTRATOR CALLED:", request_data)

    request_type = request_data.get("type")

    # Structured commands
    if request_type == "structured":
        command = request_data.get("command")

        if command == "containerize":
            path = request_data.get("path")
            return containerize_workflow(path)

        return {
            "status": "error",
            "message": f"Unknown structured command: {command}"
        }

    # Natural language (mock)
    elif request_type == "nl":
        instruction = request_data.get("instruction")

        resolved = resolve_intent(instruction)

        if resolved.get("type") == "structured":
            return orchestrate_command({
                "type": "structured",
                "command": resolved.get("command"),
                "path": resolved.get("path")
            })

        return {
            "status": "error",
            "message": "Unable to resolve instruction"
        }


    # System commands
    elif request_type == "system":
        return {
            "status": "ok",
            "message": "System is running"
        }

    return {
        "status": "error",
        "message": "Invalid command type"
    }
