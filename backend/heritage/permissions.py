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
    Allows public read access for GET requests.
    """
    def has_permission(self, request, view):
        # Allow public read access
        if request.method in ['GET', 'HEAD', 'OPTIONS']:
            return True
        # Require authentication for write operations
        return request.user and request.user.is_authenticated

    def has_object_permission(self, request, view, obj):
        # Read permissions are allowed to anyone
        if request.method in ['GET', 'HEAD', 'OPTIONS']:
            return True

        # For comments action, allow any authenticated user to comment
        if getattr(view, 'action', None) == 'comments' and request.method == 'POST':
            return request.user and request.user.is_authenticated

        # Write permissions are only allowed to the author or admin/moderator
        if not request.user or not request.user.is_authenticated:
            return False
        return obj.author == request.user or request.user.groups.filter(name__in=['Admin', 'Moderator']).exists()
class IsCommentAuthor(BasePermission):
    """
    Custom permission to only allow authors of a comment to edit it.
    """
    def has_object_permission(self, request, view, obj):
        return obj.user == request.user or request.user.groups.filter(name__in=['Admin', 'Moderator']).exists()
        return (obj.author == request.user) or request.user.groups.filter(name__in=['Admin', 'Moderator']).exists()