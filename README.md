# LiteCopilot Proxy

A minimal Python-based agent/proxy skeleton that uses LiteLLM as a local model client and can proxy requests to an upstream GitHub Copilot-like API using a GitHub Copilot API key.

## Quick start (Windows)

1. Copy `.env.example` to `.env` and fill in your `GITHUB_COPILOT_API_KEY` and `UPSTREAM_URL`.
2. Run PowerShell: `scripts\setup_windows.ps1` to create a venv and install requirements.
3. Start the server: `scripts\run_windows.ps1` (or `python -m src.litecopilot.cli`)

## LiteLLM note

This project uses the `litellm` Python SDK (BerriAI). Use `pip install litellm` or `pip install 'litellm[proxy]'` if you plan to use the AI Gateway features. Verify installation instructions at https://github.com/BerriAI/litellm and https://docs.litellm.ai/docs/.

## Usage

POST to `/proxy` with JSON body and headers (except Authorization). The server will forward the request body to `UPSTREAM_URL` and add `Authorization: Bearer <GITHUB_COPILOT_API_KEY>`.

### Listing available models

Do NOT paste API keys into chat or commit them into source control. Instead add your GitHub Copilot API key to your local `.env` (or export it in your shell):

```env
GITHUB_COPILOT_API_KEY=sk-...your-token...
MODEL_LIST_URL=https://api.example.com/v1/models  # optional: override default
```

Load variables into your current PowerShell session (recommended - does not persist or commit secrets):

```powershell
# Copy example and edit locally (only on your machine)
copy .env.example .env
notepad .env            # add your GITHUB_COPILOT_API_KEY without sharing it

# Load .env into the current session (no secrets are committed)
. .\scripts\load_env.ps1
```

Temporary alternatives:

```powershell
# Set for the current session only
$env:GITHUB_COPILOT_API_KEY = '<your-token>'

# Persist for your user account (Windows) — careful: stored in user registry
[System.Environment]::SetEnvironmentVariable('GITHUB_COPILOT_API_KEY','<your-token>','User')
```

Then run the model listing helper:

```powershell
# first time only
.\scripts\setup_windows.ps1
. .\.venv\Scripts\Activate.ps1
# load env into session (if using .env)
. .\scripts\load_env.ps1
.\scripts\list_models.ps1
```

Or run directly with Python (after setting `GITHUB_COPILOT_API_KEY` in session):

```powershell
python -m src.litecopilot.list_models --url $env:MODEL_LIST_URL
```

The server also exposes a `/models` GET endpoint that will call the configured `MODEL_LIST_URL` (or `UPSTREAM_URL + /models`) using the `GITHUB_COPILOT_API_KEY` from your environment and return JSON.

## Security

Keep your API keys out of source control; use `.env` or OS-level secrets. Rotate keys often and restrict token scopes where possible.
## Quick start (Windows)

1. Copy `.env.example` to `.env` and fill in your `GITHUB_COPILOT_API_KEY` and `UPSTREAM_URL`.
2. Run PowerShell: `scripts\setup_windows.ps1` to create a venv and install requirements.
3. Start the server: `.













Keep your API keys out of source control; use `.env` or OS-level secrets.## SecurityPOST to `/proxy` with JSON body and headers (except Authorization). The server will forward the request body to `UPSTREAM_URL` and add `Authorization: Bearer <GITHUB_COPILOT_API_KEY>`.## UsageThis project references `litellm` as a placeholder pip package. Please verify the exact package name and installation method for LiteLLM in your environment; if needed, install from a GitHub repo (example in `scripts/install_litellm.ps1`).## LiteLLM noteun_windows.ps1` (or `python -m src.litecopilot.cli`)