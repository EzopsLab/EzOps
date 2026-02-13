def resolve_intent(instruction: str):
    """
    Mock LLM resolver.
    Converts natural language to structured command.
    """

    instruction = instruction.lower()

    if "containerize" in instruction:
        return {
            "type": "structured",
            "command": "containerize",
            "path": "./backend"
        }

    return {
        "type": "unknown",
        "message": "Could not understand instruction"
    }
