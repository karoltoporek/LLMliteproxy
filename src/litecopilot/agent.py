"""LiteLLM client wrapper using the `litellm` Python SDK (BerriAI).

This example uses the synchronous `completion` helper from the `litellm` SDK.
See https://github.com/BerriAI/litellm and https://docs.litellm.ai/docs/ for details.
"""
import os
from typing import Optional, Any, Dict

from litellm import completion  # requires `pip install litellm`

LITELLMM_MODEL = os.getenv("LITELLMM_MODEL", "openai/gpt-4o")
LITELLMM_BASE_URL = os.getenv("LITELLMM_BASE_URL")  # optional proxy base URL
LITELLMM_API_KEY = os.getenv("LITELLMM_API_KEY")


class LiteAgent:
    """Small wrapper around `litellm` completion API."""

    def __init__(self, model: Optional[str] = None):
        self.model = model or LITELLMM_MODEL

    def generate(self, prompt: str, messages: Optional[list] = None, **kwargs) -> str:
        """Generate text from a prompt or messages.

        - If `messages` is provided, it will be forwarded to the `completion` call.
        - Returns a string (first choice content) or the raw result string as fallback.
        """
        if messages is None:
            messages = [{"role": "user", "content": prompt}]

        resp = completion(model=self.model, messages=messages, base_url=LITELLMM_BASE_URL, api_key=LITELLMM_API_KEY, **kwargs)

        # Parse response safely (litellm responses may vary by endpoint/version)
        try:
            # Common shape: resp.choices[0].message.content
            return resp.choices[0].message.content
        except Exception:
            try:
                return str(resp)
            except Exception:
                return ""

    async def agenerate(self, prompt: str, messages: Optional[list] = None, **kwargs) -> str:
        """Async variant using the acompletion helper if available."""
        try:
            from litellm import acompletion
        except Exception:
            raise RuntimeError("`litellm` async API not available")

        if messages is None:
            messages = [{"role": "user", "content": prompt}]

        resp = await acompletion(model=self.model, messages=messages, base_url=LITELLMM_BASE_URL, api_key=LITELLMM_API_KEY, **kwargs)
        try:
            return resp.choices[0].message.content
        except Exception:
            return str(resp)
