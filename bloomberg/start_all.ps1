$ErrorActionPreference = "Stop"

Write-Host "Starting Bloomberg for Dummies" -ForegroundColor Green

# Start Redis locally (Assuming redis-server is available, if not show warning)
# Start Backend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd C:\hackaton11\bloomberg\backend; .\venv\Scripts\activate; python manage.py runserver" -WindowStyle Normal

# Start Frontend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd C:\hackaton11\bloomberg\frontend; npm run dev" -WindowStyle Normal

# Start WebSocket market stream in background
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd C:\hackaton11\bloomberg\backend; .\venv\Scripts\activate; python manage.py run_market_stream" -WindowStyle Normal

Write-Host "Services started in separate windows." -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host "Backend (Django) : http://localhost:8000" -ForegroundColor Cyan
Write-Host "Note: Ensure Redis is running on localhost:6379 natively or via Docker for WebSockets to work." -ForegroundColor Yellow
