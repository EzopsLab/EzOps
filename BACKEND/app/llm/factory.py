import os
from app.llm.gemini import GeminiLLM


def get_llm():
    provider = os.getenv("LLM_PROVIDER", "gemini")

    if provider == "gemini":
        return GeminiLLM()

    raise ValueError(f"Unsupported LLM provider: {provider}")
