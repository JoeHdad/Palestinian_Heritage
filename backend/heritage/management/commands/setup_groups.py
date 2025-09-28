from django.core.management.base import BaseCommand
from django.contrib.auth.models import Group, Permission
from django.contrib.contenttypes.models import ContentType
from heritage.models import Blog

class Command(BaseCommand):
    help = 'Create user groups and assign permissions'

    def handle(self, *args, **options):
        # Create groups
        regular_user, created = Group.objects.get_or_create(name='Regular User')
        if created:
            self.stdout.write(f'Created group: {regular_user.name}')

        admin_group, created = Group.objects.get_or_create(name='Admin')
        if created:
            self.stdout.write(f'Created group: {admin_group.name}')

        moderator, created = Group.objects.get_or_create(name='Moderator')
        if created:
            self.stdout.write(f'Created group: {moderator.name}')

        # Get permissions for Blog model
        blog_content_type = ContentType.objects.get_for_model(Blog)
        permissions = Permission.objects.filter(content_type=blog_content_type)

        # Assign permissions
        # Regular users can view blogs
        view_permissions = permissions.filter(codename__startswith='view')
        regular_user.permissions.add(*view_permissions)
        self.stdout.write(f'Assigned {view_permissions.count()} view permissions to Regular User')

        # Moderators can view and change blogs
        mod_permissions = permissions.filter(codename__in=['view_blog', 'change_blog'])
        moderator.permissions.add(*mod_permissions)
        self.stdout.write(f'Assigned {mod_permissions.count()} permissions to Moderator')

        # Admins get all permissions
        admin_group.permissions.add(*permissions)
        self.stdout.write(f'Assigned {permissions.count()} permissions to Admin')

        self.stdout.write(self.style.SUCCESS('Groups and permissions setup completed successfully'))