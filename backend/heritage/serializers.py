from rest_framework import serializers
from .models import City, Culture, OliveGrove, AboutUs, Blog, Page, ContentBlock

class CitySerializer(serializers.ModelSerializer):
    class Meta:
        model = City
        fields = '__all__'

class CultureSerializer(serializers.ModelSerializer):
    class Meta:
        model = Culture
        fields = '__all__'

class OliveGroveSerializer(serializers.ModelSerializer):
    class Meta:
        model = OliveGrove
        fields = '__all__'

class AboutUsSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutUs
        fields = '__all__'

class BlogListSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.username', read_only=True)
    related_entity_name = serializers.SerializerMethodField()
    featured_image_url = serializers.ImageField(source='featured_image', read_only=True)

    class Meta:
        model = Blog
        fields = ['id', 'title', 'excerpt', 'category', 'author_name', 'created_at', 'related_entity_name', 'featured_image_url']

    def get_related_entity_name(self, obj):
        if obj.related_entity:
            return str(obj.related_entity)
        return None

class PageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Page
        fields = '__all__'

class ContentBlockSerializer(serializers.ModelSerializer):
    media_url = serializers.ImageField(source='media', read_only=True)

    class Meta:
        model = ContentBlock
        fields = '__all__'

class BlogDetailSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.username', read_only=True)
    related_entity_name = serializers.SerializerMethodField()
    featured_image_url = serializers.ImageField(source='featured_image', read_only=True)

    class Meta:
        model = Blog
        fields = ['id', 'title', 'content', 'excerpt', 'category', 'author_name', 'created_at', 'updated_at', 'related_entity_name', 'featured_image_url', 'is_published']

    def get_related_entity_name(self, obj):
        if obj.related_entity:
            return str(obj.related_entity)
        return None