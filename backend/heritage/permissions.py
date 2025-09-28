from rest_framework.permissions import BasePermission
from django.contrib.auth.models import Group

class IsAdmin(BasePermission):
    """
    Custom permission to only allow admin users to access.
    """
    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        return request.user.groups.filter(name='Admin').exists()

class IsModerator(BasePermission):
    """
    Custom permission to only allow moderators and admins to access.
    """
    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        return request.user.groups.filter(name__in=['Admin', 'Moderator']).exists()

class IsRegularUser(BasePermission):
    """
    Custom permission to only allow regular users, moderators, and admins to access.
    """
    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        return request.user.groups.filter(name__in=['Admin', 'Moderator', 'Regular User']).exists()

class IsBlogAuthorOrReadOnly(BasePermission):
    """
    Custom permission to only allow authors of a blog to edit it.
    """
    def has_object_permission(self, request, view, obj):
        # Read permissions are allowed to any authenticated user
        if request.method in ['GET', 'HEAD', 'OPTIONS']:
            return request.user and request.user.is_authenticated

        # Write permissions are only allowed to the author or admin/moderator
        return (obj.author == request.user) or request.user.groups.filter(name__in=['Admin', 'Moderator']).exists()