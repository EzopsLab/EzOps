from app.core.workflows import containerize_workflow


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
        return {
            "status": "received",
            "instruction": request_data.get("instruction"),
            "message": "Natural language processing"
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
