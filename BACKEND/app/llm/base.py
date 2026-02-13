class BaseLLM:
    def resolve(self, instruction: str) -> str:
        raise NotImplementedError("LLM must implement resolve() method")
