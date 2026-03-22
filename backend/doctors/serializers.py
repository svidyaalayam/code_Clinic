from rest_framework import serializers
from .models import Doctor, Specialization
from accounts.models import User


class SpecializationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Specialization
        fields = "__all__"


class DoctorSerializer(serializers.ModelSerializer):
    first_name = serializers.CharField(source="user.first_name")
    last_name = serializers.CharField(source="user.last_name")
    email = serializers.CharField(source="user.email")

    specializations = serializers.PrimaryKeyRelatedField(
        queryset=Specialization.objects.all(),
        many=True,
        required=False
    )

    class Meta:
        model = Doctor
        fields = [
            "id",
            "first_name",
            "last_name",
            "email",
            "gender",
            "qualification",
            "specializations"
        ]

    def create(self, validated_data):
        user_data = validated_data.pop("user")
        specializations = validated_data.pop("specializations", [])

        user = User.objects.create(
            username=user_data["email"],
            first_name=user_data["first_name"],
            last_name=user_data["last_name"],
            email=user_data["email"],
            role="DOCTOR"
        )

        user.set_password("Doctor@123")
        user.save()

        doctor = Doctor.objects.create(user=user, **validated_data)
        if specializations:
            doctor.specializations.set(specializations)
        return doctor

    def update(self, instance, validated_data):
        user_data = validated_data.pop("user", None)
        specializations = validated_data.pop("specializations", None)

        if user_data:
            instance.user.first_name = user_data.get("first_name")
            instance.user.last_name = user_data.get("last_name")
            instance.user.email = user_data.get("email")
            instance.user.save()

        instance.gender = validated_data.get("gender", instance.gender)
        instance.qualification = validated_data.get("qualification", instance.qualification)
        if specializations is not None:
            instance.specializations.set(specializations)

        instance.save()
        return instance