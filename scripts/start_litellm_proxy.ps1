# Start LiteLLM proxy with the provided config.yaml
# Ensure you have litellm installed and a valid GITHUB_TOKEN or perform device auth
.
# Usage: .\scripts\start_litellm_proxy.ps1

if (-not (Test-Path config.yaml)) {
    Write-Error "config.yaml not found in project root"
    exit 1
}

Write-Host "Starting LiteLLM proxy (requires litellm CLI)"
# Launch in background; you can stop with Stop-Process -Id <pid> or close the terminal
Start-Process -NoNewWindow -FilePath litellm -ArgumentList "--config config.yaml" -WorkingDirectory "$(Get-Location)"
Write-Host "LiteLLM proxy started (check logs for details)."