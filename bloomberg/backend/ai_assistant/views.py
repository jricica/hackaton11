from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
import os
import vertexai
from vertexai.generative_models import GenerativeModel

class ExplainMetricView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        metric = request.data.get('metric')
        user_level = getattr(request.user, 'knowledge_level', 'principiante')

        system_prompt = f"Eres un tutor financiero experto. Explica '{metric}' de forma muy sencilla para un inversionista de nivel {user_level}."
        
        try:
            # Configuración de Vertex AI
            import os
            from django.conf import settings
            
            os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = str(settings.BASE_DIR / "gcp-credentials.json")
            project_id = "fluent-imprint-489918-f5"
            location = "us-central1"
            
            # 1. Inicializar sesión de Vertex AI
            vertexai.init(project=project_id, location=location)
            
            # 2. Cargar el modelo Gemini 2.5 Pro con las instrucciones del sistema
            model = GenerativeModel(
                "gemini-2.5-pro",
                system_instruction=[system_prompt]
            )
            
            # 3. Generar la respuesta
            response = model.generate_content(f"Por favor, dame la explicación para la métrica: {metric}")
            explanation = response.text
            
            return Response({"explanation": explanation})
        except Exception as e:
            # Simulando respuesta en caso de faltar credenciales/setup local para que la UI no falle
            print(f"Vertex AI Error: {e}")
            explanation = f"Explicación simulada para la métrica {metric} asumiendo un nivel {user_level}. Configura las credenciales de Google Cloud (GOOGLE_APPLICATION_CREDENTIALS) para ver la respuesta real de Gemini 2.5."
            return Response({"explanation": explanation, "error": str(e)}, status=200)  # Status 200 en fallback para mostrar info simulated
