from django.urls import path
from .views import DoctorListCreateView, DoctorDetailView, SpecializationListView   

urlpatterns = [
    path('', DoctorListCreateView.as_view(), name="doctor-list"),
    path('<int:pk>/', DoctorDetailView.as_view(), name="doctor-detail"),
    path('specializations/', SpecializationListView.as_view(), name="specialization-list"),
]