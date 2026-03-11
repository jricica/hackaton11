import yfinance as yf
import vertexai
from vertexai.generative_models import GenerativeModel
import os
import json
from dotenv import load_dotenv

def test_yahoo_finance():
    print("--- Testing Yahoo Finance ---")
    try:
        ticker = yf.Ticker("AAPL")
        info = ticker.info
        price = info.get('regularMarketPrice') or info.get('currentPrice')
        print(f"SUCCESS: AAPL Price is {price}")
        return True
    except Exception as e:
        print(f"FAILED: Yahoo Finance error: {e}")
        return False

def test_vertex_ai():
    print("\n--- Testing Vertex AI (Gemini) ---")
    load_dotenv()
    
    project_id = os.getenv("GOOGLE_CLOUD_PROJECT", "fluent-imprint-489918-f5")
    location = os.getenv("GOOGLE_CLOUD_LOCATION", "us-central1")
    
    cred_path = os.path.join(os.path.dirname(__file__), "gcp-credentials.json")
    if os.path.exists(cred_path):
        os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = cred_path
    
    try:
        vertexai.init(project=project_id, location=location)
        # Usamos flash o pro? El usuario configuró 2.5 pro, pero flash es más rápido para tests
        model = GenerativeModel("gemini-1.5-flash") 
        response = model.generate_content("Hola, dame un resumen de 5 palabras sobre por qué invertir es bueno.")
        print(f"SUCCESS: Vertex response: {response.text.strip()}")
        return True
    except Exception as e:
        print(f"FAILED: Vertex AI error: {e}")
        return False

if __name__ == "__main__":
    y_ok = test_yahoo_finance()
    v_ok = test_vertex_ai()
    
    print("\n" + "="*30)
    if y_ok and v_ok:
        print("ALL SYSTEMS OPERATIONAL 🚀")
    else:
        print("SOME SYSTEMS FAILED ❌")
    print("="*30)
