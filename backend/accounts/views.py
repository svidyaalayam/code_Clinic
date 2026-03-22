from rest_framework import generics, permissions
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import UserSerializer, CustomTokenSerializer
from rest_framework.views import APIView

User = get_user_model()

class CustomTokenView(TokenObtainPairView):
    serializer_class = CustomTokenSerializer


# ------------------------------
# Admin-only user creation API
# ------------------------------
class CreateUserView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAdminUser]  # ✅ Only admin can create users


# ------------------------------
# Public / private test endpoints
# ------------------------------


class PublicTestView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        return Response({"message": "This is a public API"}, status=status.HTTP_200_OK)


class PrivateTestView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response({
            "message": f"Hello {request.user.username}, this is a private API"
        }, status=status.HTTP_200_OK)