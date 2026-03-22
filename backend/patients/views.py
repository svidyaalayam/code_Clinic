from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView, ListAPIView
from .models import Patient
from .serializers import PatientSerializer
from accounts.permissions import IsAdminUserRole
from rest_framework.permissions import IsAuthenticated


class PatientListCreateView(ListCreateAPIView):
    """
    List all patients (admin only) or create a new patient (admin only)
    """
    queryset = Patient.objects.select_related("user")
    serializer_class = PatientSerializer
    permission_classes = [IsAdminUserRole]


class PatientDetailView(RetrieveUpdateDestroyAPIView):
    """
    Retrieve, update, or delete a patient (admin only)
    """
    queryset = Patient.objects.select_related("user")
    serializer_class = PatientSerializer
    permission_classes = [IsAdminUserRole]

    def perform_destroy(self, instance):
        """
        Also delete the associated User when a Patient is deleted
        """
        instance.user.delete()


class PatientListView(ListAPIView):
    """
    List all patients (read-only, authenticated users)
    """
    queryset = Patient.objects.select_related("user").order_by("user__first_name")
    serializer_class = PatientSerializer
    permission_classes = [IsAuthenticated]