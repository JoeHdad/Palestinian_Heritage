from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.contrib.auth.models import User, Group
from ckeditor.widgets import CKEditorWidget
from django import forms
from .models import City, Culture, OliveGrove, AboutUs, Blog, Page, ContentBlock, UserProfile

@admin.register(City)
class CityAdmin(admin.ModelAdmin):
    list_display = ('name', 'population', 'latitude', 'longitude')

@admin.register(Culture)
class CultureAdmin(admin.ModelAdmin):
    list_display = ('name', 'description')

@admin.register(OliveGrove)
class OliveGroveAdmin(admin.ModelAdmin):
    list_display = ('title', 'description')

@admin.register(AboutUs)
class AboutUsAdmin(admin.ModelAdmin):
    list_display = ('mission',)

class BlogAdminForm(forms.ModelForm):
    content = forms.CharField(widget=CKEditorWidget())

    class Meta:
        model = Blog
        fields = '__all__'

@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    form = BlogAdminForm
    list_display = ('title', 'category', 'author', 'created_at', 'is_published', 'related_entity_display')
    list_filter = ('category', 'author', 'is_published', 'created_at')
    search_fields = ('title', 'content')
    ordering = ('-created_at',)
    readonly_fields = ('created_at', 'updated_at')

    def related_entity_display(self, obj):
        if obj.related_entity:
            return str(obj.related_entity)
        return "None"
    related_entity_display.short_description = "Related Entity"

    # Bulk actions
    actions = ['publish_blogs', 'unpublish_blogs']

    def publish_blogs(self, request, queryset):
        queryset.update(is_published=True)
        self.message_user(request, f"{queryset.count()} blog(s) published.")
    publish_blogs.short_description = "Publish selected blogs"

    def unpublish_blogs(self, request, queryset):
        queryset.update(is_published=False)
        self.message_user(request, f"{queryset.count()} blog(s) unpublished.")
    unpublish_blogs.short_description = "Unpublish selected blogs"

@admin.register(Page)
class PageAdmin(admin.ModelAdmin):
    list_display = ('name', 'created_at', 'updated_at')

@admin.register(ContentBlock)
class ContentBlockAdmin(admin.ModelAdmin):
    list_display = ('page', 'block_type', 'title', 'order', 'is_published', 'version')
    list_filter = ('page', 'block_type', 'is_published')
    search_fields = ('title', 'content')
    ordering = ('page', 'order')
    readonly_fields = ('created_at', 'updated_at')

    # Bulk actions for publish/unpublish
    actions = ['publish_blocks', 'unpublish_blocks']

    def publish_blocks(self, request, queryset):
        queryset.update(is_published=True)
        self.message_user(request, f"{queryset.count()} content block(s) published.")
    publish_blocks.short_description = "Publish selected content blocks"

    def unpublish_blocks(self, request, queryset):
        queryset.update(is_published=False)
        self.message_user(request, f"{queryset.count()} content block(s) unpublished.")
    unpublish_blocks.short_description = "Unpublish selected content blocks"

# Custom User Admin
class CustomUserAdmin(UserAdmin):
    list_display = ('username', 'email', 'first_name', 'last_name', 'get_groups', 'is_staff', 'is_active', 'date_joined')
    list_filter = ('groups', 'is_staff', 'is_active', 'date_joined')
    search_fields = ('username', 'email', 'first_name', 'last_name')
    ordering = ('-date_joined',)

    def get_groups(self, obj):
        return ", ".join([group.name for group in obj.groups.all()])
    get_groups.short_description = 'Groups'

    # Bulk actions for role management
    actions = ['assign_regular_user', 'assign_moderator', 'assign_admin', 'remove_from_groups']

    def assign_regular_user(self, request, queryset):
        regular_user_group = Group.objects.get(name='Regular User')
        for user in queryset:
            user.groups.clear()
            user.groups.add(regular_user_group)
        self.message_user(request, f"{queryset.count()} user(s) assigned to Regular User group.")
    assign_regular_user.short_description = "Assign to Regular User group"

    def assign_moderator(self, request, queryset):
        moderator_group = Group.objects.get(name='Moderator')
        for user in queryset:
            user.groups.clear()
            user.groups.add(moderator_group)
        self.message_user(request, f"{queryset.count()} user(s) assigned to Moderator group.")
    assign_moderator.short_description = "Assign to Moderator group"

    def assign_admin(self, request, queryset):
        admin_group = Group.objects.get(name='Admin')
        for user in queryset:
            user.groups.clear()
            user.groups.add(admin_group)
            user.is_staff = True
            user.save()
        self.message_user(request, f"{queryset.count()} user(s) assigned to Admin group.")
    assign_admin.short_description = "Assign to Admin group"

    def remove_from_groups(self, request, queryset):
        for user in queryset:
            user.groups.clear()
        self.message_user(request, f"{queryset.count()} user(s) removed from all groups.")
    remove_from_groups.short_description = "Remove from all groups"

# Register custom admin
admin.site.unregister(User)
admin.site.register(User, CustomUserAdmin)

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'bio', 'profile_picture_url', 'created_at')
    list_filter = ('created_at', 'updated_at')
    search_fields = ('user__username', 'user__email', 'bio')
    readonly_fields = ('created_at', 'updated_at')