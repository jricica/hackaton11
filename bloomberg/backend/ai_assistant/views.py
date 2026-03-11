from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
import os

class ExplainMetricView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        metric = request.data.get('metric')
        user_level = request.user.knowledge_level

        system_prompt = f"Eres un tutor financiero experto. Explica {metric} de forma muy sencilla para un inversionista de nivel {user_level}."
        
        try:
            # client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))
            # response = client.chat.completions.create(
            #     model="gpt-4-turbo",
            #     messages=[{"role": "system", "content": system_prompt}]
            # )
            # explanation = response.choices[0].message.content
            
            # Simulando respuesta para evitar errores de API KEY
            explanation = f"Explicación simulada para la métrica {metric} asumiendo un nivel {user_level}. Es una excelente forma de medir el valor."
            
            return Response({"explanation": explanation})
        except Exception as e:
            return Response({"error": str(e)}, status=500)
