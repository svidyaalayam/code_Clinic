from rest_framework import serializers
from .models import Patient
from accounts.models import User


class PatientSerializer(serializers.ModelSerializer):
    first_name = serializers.CharField(source="user.first_name")
    last_name = serializers.CharField(source="user.last_name")
    email = serializers.CharField(source="user.email")

    class Meta:
        model = Patient
        fields = [
            "id",
            "first_name",
            "last_name",
            "email",
            "gender",
            "date_of_birth",
            "phone",
            "profession",
            "blood_group",
            "emergency_contact_name",
            "emergency_contact_number",
            "address",
            "allergies",
            "medical_history"
        ]

    def create(self, validated_data):
        user_data = validated_data.pop("user")
        
        # Create linked User object
        user = User.objects.create(
            username=user_data["email"],
            first_name=user_data["first_name"],
            last_name=user_data["last_name"],
            email=user_data["email"],
            role="PATIENT"
        )

        # Set default password (you can change policy later)
        user.set_password("Patient@123")
        user.save()

        # Create Patient instance
        patient = Patient.objects.create(user=user, **validated_data)
        return patient

    def update(self, instance, validated_data):
        user_data = validated_data.pop("user", None)

        if user_data:
            instance.user.first_name = user_data.get("first_name", instance.user.first_name)
            instance.user.last_name = user_data.get("last_name", instance.user.last_name)
            instance.user.email = user_data.get("email", instance.user.email)
            instance.user.username = user_data.get("email", instance.user.username)
            instance.user.save()

        # Update patient fields
        instance.gender = validated_data.get("gender", instance.gender)
        instance.date_of_birth = validated_data.get("date_of_birth", instance.date_of_birth)
        instance.phone = validated_data.get("phone", instance.phone)
        instance.profession = validated_data.get("profession", instance.profession)
        instance.blood_group = validated_data.get("blood_group", instance.blood_group)
        instance.emergency_contact_name = validated_data.get(
            "emergency_contact_name", instance.emergency_contact_name
        )
        instance.emergency_contact_number = validated_data.get(
            "emergency_contact_number", instance.emergency_contact_number
        )
        instance.address = validated_data.get("address", instance.address)
        instance.allergies = validated_data.get("allergies", instance.allergies)
        instance.medical_history = validated_data.get("medical_history", instance.medical_history)

        instance.save()
        return instance