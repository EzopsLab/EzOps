import json
import re
from app.llm.gemini import GeminiLLM


def extract_json(text: str) -> str:
    match = re.search(r"\{.*\}", text, re.DOTALL)
    return match.group(0) if match else text


def resolve_intent(instruction: str) -> dict:
    try:
        llm = GeminiLLM()

        raw_response = llm.resolve(instruction)

        print("RAW LLM RESPONSE:\n", raw_response)

        json_text = extract_json(raw_response)

        parsed = json.loads(json_text)

        return parsed

    except Exception as e:
        print("LLM ERROR:", str(e))
        return {
            "type": "error",
            "message": "LLM failed to resolve instruction"
        }
