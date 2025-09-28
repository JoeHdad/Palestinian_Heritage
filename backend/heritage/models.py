from django.db import models
from django.contrib.auth.models import User
from django.contrib.contenttypes.fields import GenericForeignKey
from django.contrib.contenttypes.models import ContentType
import uuid

class UserProfileManager(models.Manager):
    def get_queryset(self):
        return super().get_queryset().select_related('user')

    def with_blog_count(self):
        return self.get_queryset().annotate(
            blog_count=models.Count('user__blog')
        )

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    bio = models.TextField(blank=True, null=True)
    profile_picture_url = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = UserProfileManager()

    def __str__(self):
        return f"{self.user.username}'s profile"

class City(models.Model):
    name = models.CharField(max_length=100)
    population = models.IntegerField()
    history = models.TextField()
    culture = models.TextField()
    latitude = models.FloatField()
    longitude = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

class Culture(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    aspects = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

class OliveGrove(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    significance = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

class Blog(models.Model):
    CATEGORY_CHOICES = [
        ('city', 'City'),
        ('culture', 'Culture'),
        ('olive_grove', 'Olive Grove'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=200)
    content = models.TextField()  # Rich text
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    author = models.ForeignKey(User, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    # GenericForeignKey fields
    content_type = models.ForeignKey(ContentType, on_delete=models.CASCADE, null=True, blank=True)
    object_id = models.PositiveIntegerField(null=True, blank=True)
    related_entity = GenericForeignKey('content_type', 'object_id')
    is_published = models.BooleanField(default=True)
    featured_image = models.ImageField(upload_to='blog_images/', null=True, blank=True)
    excerpt = models.TextField(max_length=300, blank=True)

    class Meta:
        ordering = ['-created_at']
        permissions = [
            ('can_publish_blog', 'Can publish blog posts'),
        ]

    def __str__(self):
        return self.title

    def get_absolute_url(self):
        return f'/blogs/{self.id}/'

    def get_content_preview(self):
        """Return a preview of the content (first 200 characters)"""
        if self.excerpt:
            return self.excerpt
        return self.content[:200] + '...' if len(self.content) > 200 else self.content

class AboutUs(models.Model):
    team_info = models.JSONField()
    mission = models.TextField()
    goals = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return "About Us"

class Page(models.Model):
    PAGE_CHOICES = [
        ('home', 'Home'),
        ('about', 'About'),
        ('gaza', 'Gaza'),
        ('culture', 'Culture'),
        ('olives', 'Olives'),
    ]
    name = models.CharField(max_length=50, choices=PAGE_CHOICES, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.get_name_display()

class ContentBlock(models.Model):
    BLOCK_TYPES = [
        ('hero', 'Hero'),
        ('section', 'Section'),
        ('media', 'Media'),
    ]
    page = models.ForeignKey(Page, on_delete=models.CASCADE, related_name='blocks')
    block_type = models.CharField(max_length=20, choices=BLOCK_TYPES)
    title = models.CharField(max_length=200, blank=True)
    content = models.JSONField()  # Flexible content storage
    media = models.ImageField(upload_to='page_media/', blank=True, null=True)
    order = models.PositiveIntegerField(default=0)
    is_published = models.BooleanField(default=False)
    version = models.PositiveIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.page.name} - {self.block_type} - {self.title or 'Untitled'}"

class NewsletterSubscriber(models.Model):
    email = models.EmailField(unique=True)
    is_active = models.BooleanField(default=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)
    unsubscribed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ['-subscribed_at']

    def __str__(self):
        return self.email