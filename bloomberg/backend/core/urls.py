from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from users.views import RegisterView, ProfileView
from portfolios.views import PortfolioViewSet
from assets.views import AssetViewSet
from ai_assistant.views import ExplainMetricView
from analytics.views import SignalsView
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register(r'portfolio', PortfolioViewSet, basename='portfolio')
router.register(r'assets', AssetViewSet, basename='assets')

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # Auth
    path('api/auth/register', RegisterView.as_view(), name='register'),
    path('api/auth/login', TokenObtainPairView.as_view(), name='login'),
    path('api/auth/refresh', TokenRefreshView.as_view(), name='refresh'),
    path('api/auth/profile', ProfileView.as_view(), name='profile'),
    
    # AI Assistant
    path('api/ai/explain-metric', ExplainMetricView.as_view(), name='explain-metric'),
    path('api/analytics/signals', SignalsView.as_view(), name='signals'),
    
    # Custom Router
    path('api/', include(router.urls)),
]
