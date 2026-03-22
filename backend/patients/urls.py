from django.urls import path
from .views import PatientListCreateView, PatientDetailView, PatientListView

urlpatterns = [
    # List all patients (admin) and create new patient (admin)
    path('', PatientListCreateView.as_view(), name="patient-list-create"),

    # Retrieve, update, or delete a specific patient (admin)
    path('<int:pk>/', PatientDetailView.as_view(), name="patient-detail"),

    # Read-only list of patients (authenticated users)
    path('all/', PatientListView.as_view(), name="patient-list"),
]