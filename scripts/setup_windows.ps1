# Create venv and install requirements
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install --upgrade pip
pip install -r requirements.txt

Write-Host "Setup complete. Activate the venv with `. .venv\Scripts\Activate.ps1` and run `.\run_windows.ps1` to start the server."