from django.contrib import admin
from ckeditor.widgets import CKEditorWidget
from django import forms
from .models import City, Culture, OliveGrove, AboutUs, Blog, Page, ContentBlock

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