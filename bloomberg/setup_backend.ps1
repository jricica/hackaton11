$ErrorActionPreference = "Stop"

cd C:\hackaton11\bloomberg
mkdir backend
cd backend

python -m venv venv
.\venv\Scripts\activate

pip install django djangorestframework django-cors-headers djangorestframework-simplejwt yfinance channels[daphne] redis celery psycopg2-binary httpx openai google-cloud-aiplatform

django-admin startproject core .

python manage.py startapp users
python manage.py startapp assets
python manage.py startapp portfolios
python manage.py startapp analytics
python manage.py startapp ai_assistant
python manage.py startapp subscriptions
python manage.py startapp market_stream

echo "Backend setup complete"
