<#
Load environment variables from a `.env` file into the CURRENT PowerShell session.

Usage:
  .\scripts\load_env.ps1       # loads .env in current folder
  .\scripts\load_env.ps1 .env.prod  # load a specific file

Security: Do NOT commit your `.env` file. Ensure `.env` is in `.gitignore`.
#>
param(
    [string]$EnvFile = ".env"
)

if (-not (Test-Path $EnvFile)) {
    Write-Error "Env file '$EnvFile' not found. Copy .env.example -> .env and add your secrets locally."
    exit 1
}

Get-Content $EnvFile | ForEach-Object {
    $line = $_.Trim()
    if ($line -eq '' -or $line -match '^[#;]') { return }
    if ($line -match '^[ \t]*([^=]+)=(.*)$') {
        $name = $matches[1].Trim()
        $rawValue = $matches[2].Trim()
        # Remove surrounding quotes if present
        if ($rawValue -match '^"(.*)"$' -or $rawValue -match "^'(.*)'$") { $value = $matches[1] } else { $value = $rawValue }

        # Set for the current session only
        Write-Host "Setting environment variable for session: $name"
        Set-Item -Path "Env:$name" -Value $value
    }
}

Write-Host "Loaded environment variables from $EnvFile into the current session."