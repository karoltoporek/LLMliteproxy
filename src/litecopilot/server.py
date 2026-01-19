from fastapi import FastAPI, Request, HTTPException
import httpx
import os
from dotenv import load_dotenv
import logging

load_dotenv()

logger = logging.getLogger("litecopilot")
logging.basicConfig(level=logging.INFO)

app = FastAPI(title="LiteCopilot Proxy")

UPSTREAM_URL = os.getenv("UPSTREAM_URL")
GITHUB_COPILOT_API_KEY = os.getenv("GITHUB_COPILOT_API_KEY")

if not UPSTREAM_URL:
    logger.warning("UPSTREAM_URL not set; /proxy will fail until configured.")

if not GITHUB_COPILOT_API_KEY:
    logger.warning("GITHUB_COPILOT_API_KEY not set; authorization will be missing.")


@app.post("/proxy")
async def proxy(request: Request):
    if not UPSTREAM_URL:
        raise HTTPException(status_code=500, detail="UPSTREAM_URL not configured")

    try:
        payload = await request.body()
        headers = {k: v for k, v in request.headers.items() if k.lower() != "authorization"}
        headers["Authorization"] = f"Bearer {GITHUB_COPILOT_API_KEY}" if GITHUB_COPILOT_API_KEY else ""

        async with httpx.AsyncClient() as client:
            resp = await client.post(UPSTREAM_URL, content=payload, headers=headers, timeout=30.0)

        return {
            "status_code": resp.status_code,
            "headers": dict(resp.headers),
            "body": resp.text,
        }

    except httpx.HTTPError as e:
        logger.exception("Upstream request failed")
        raise HTTPException(status_code=502, detail=str(e))


@app.get("/models")
async def list_models(url: str | None = None):
    """List available models from the configured upstream or `MODEL_LIST_URL`.

    - `url` (optional): override the model listing URL for this request.
    - Uses `GITHUB_COPILOT_API_KEY` from environment for the Authorization header.
    """
    model_list_url = url or os.getenv("MODEL_LIST_URL") or (UPSTREAM_URL.rstrip("/") + "/models" if UPSTREAM_URL else None)
    if not model_list_url:
        raise HTTPException(status_code=500, detail="MODEL_LIST_URL or UPSTREAM_URL required to list models")

    headers = {k: v for k, v in {"Authorization": f"Bearer {GITHUB_COPILOT_API_KEY}" if GITHUB_COPILOT_API_KEY else ""}.items() if v}

    try:
        async with httpx.AsyncClient() as client:
            resp = await client.get(model_list_url, headers=headers, timeout=30.0)
        resp.raise_for_status()
        return resp.json()
    except httpx.HTTPError as e:
        logger.exception("Failed to fetch models from upstream")
        raise HTTPException(status_code=502, detail=str(e))


@app.get("/health")
async def health():
    return {"status": "ok"}
