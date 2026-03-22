from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import CreateUserView, PublicTestView, PrivateTestView, CustomTokenView

urlpatterns = [
    # JWT token endpoints
    path('token/', CustomTokenView.as_view(), name='token_obtain_pair'),
    path('refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # Admin-only user creation
    path('users/create/', CreateUserView.as_view(), name='create_user'),

    # Public / private test APIs
    path('test/public/', PublicTestView.as_view(), name='public_test'),
    path('test/private/', PrivateTestView.as_view(), name='private_test'),

]