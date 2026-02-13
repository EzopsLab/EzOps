import os
from google import genai
from app.llm.base import BaseLLM


class GeminiLLM(BaseLLM):
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY")
        model_name = os.getenv("LLM_MODEL", "gemini-2.5-flash")

        if not api_key:
            raise ValueError("GEMINI_API_KEY not found")

        self.client = genai.Client(api_key=api_key)
        self.model_name = model_name

    def resolve(self, instruction: str) -> str:
        prompt = f"""You are a DevOps assistant.

Convert this instruction into strict JSON format:

{{
  "type": "structured",
  "command": "containerize"
}}

Do NOT include path.
Do NOT include explanation.
Return ONLY valid JSON.

Instruction: {instruction}"""

        response = self.client.models.generate_content(
            model=self.model_name,
            contents=prompt,
        )

        return response.text.strip()
