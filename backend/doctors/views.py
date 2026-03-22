from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from .models import Doctor, Specialization
from .serializers import DoctorSerializer, SpecializationSerializer
from accounts.permissions import IsAdminUserRole
from rest_framework.permissions import IsAuthenticated
from rest_framework.generics import ListAPIView


class DoctorListCreateView(ListCreateAPIView):
    queryset = Doctor.objects.select_related("user").prefetch_related("specializations")
    serializer_class = DoctorSerializer
    permission_classes = [IsAdminUserRole]


class DoctorDetailView(RetrieveUpdateDestroyAPIView):
    queryset = Doctor.objects.select_related("user").prefetch_related("specializations")
    serializer_class = DoctorSerializer
    permission_classes = [IsAdminUserRole]

    def perform_destroy(self, instance):
        instance.user.delete() 


class SpecializationListView(ListAPIView):
    queryset = Specialization.objects.all().order_by('name')
    serializer_class = SpecializationSerializer
    permission_classes = [IsAuthenticated]