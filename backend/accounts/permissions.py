from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsAdminUserRole(BasePermission):
    """
    Allow access only to ADMIN users
    """

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == "ADMIN"
        )


class IsAdminOrReadOnly(BasePermission):
    """
    Admin → full access
    Others → read only
    """

    def has_permission(self, request, view):

        # Allow read-only methods
        if request.method in SAFE_METHODS:
            return request.user.is_authenticated

        # Write only for admin
        return (
            request.user.is_authenticated
            and request.user.role == "ADMIN"
        )


class IsDoctorUserRole(BasePermission):
    """
    Allow access only to DOCTOR users
    """

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == "DOCTOR"
        )


class IsAuthenticatedUser(BasePermission):
    """
    Allow any logged in user
    """

    def has_permission(self, request, view):
        return request.user.is_authenticated