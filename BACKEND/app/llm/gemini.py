import os
from google import genai


class GeminiLLM:
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY")

        if not api_key:
            raise ValueError("GEMINI_API_KEY not found")

        self.client = genai.Client(api_key=api_key)

        # Use stable flash model
        self.model_name = "gemini-2.5-flash"

    def resolve(self, instruction: str) -> str:
        prompt = f"""
You are a DevOps assistant.

Convert this instruction into strict JSON format:

{{
  "type": "structured",
  "command": "containerize",
  "path": "./backend"
}}

Instruction:
"{instruction}"

Return ONLY valid JSON.
"""

        response = self.client.models.generate_content(
            model=self.model_name,
            contents=prompt,
        )

        return response.text.strip()
