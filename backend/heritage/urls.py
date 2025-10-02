from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

router = DefaultRouter()
router.register(r'cities', views.CityViewSet)
router.register(r'cultures', views.CultureViewSet)
router.register(r'olive-groves', views.OliveGroveViewSet)
router.register(r'about-us', views.AboutUsViewSet)
router.register(r'blogs', views.BlogViewSet)
router.register(r'pages', views.PageViewSet)
router.register(r'content-blocks', views.ContentBlockViewSet)
router.register(r'categories', views.CategoryViewSet)
router.register(r'tags', views.TagViewSet)
router.register(r'comments', views.CommentViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('newsletter/subscribe/', views.newsletter_subscribe, name='newsletter-subscribe'),

    # Authentication endpoints
    path('auth/register/', views.register_user, name='auth-register'),
    path('auth/login/', views.CustomTokenObtainPairView.as_view(), name='auth-login'),
    path('auth/logout/', views.logout_user, name='auth-logout'),
    path('auth/profile/', views.user_profile, name='auth-profile'),
    path('auth/token/refresh/', TokenRefreshView.as_view(), name='token-refresh'),
]