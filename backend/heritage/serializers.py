from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import City, Culture, OliveGrove, AboutUs, Blog, Page, ContentBlock, NewsletterSubscriber, UserProfile, Category, Tag, Comment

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

class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = '__all__'

class BlogListSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.username', read_only=True)
    related_entity_name = serializers.SerializerMethodField()
    featured_image_url = serializers.ImageField(source='featured_image', read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    tags = TagSerializer(many=True, read_only=True)

    class Meta:
        model = Blog
        fields = ['id', 'title', 'excerpt', 'category_name', 'tags', 'author_name', 'created_at', 'related_entity_name', 'featured_image_url']
        read_only_fields = ['author']

    def create(self, validated_data):
        validated_data['author'] = self.context['request'].user
        return super().create(validated_data)

    def get_related_entity_name(self, obj):
        if obj.related_entity:
            return str(obj.related_entity)
        return None

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = ['bio', 'profile_picture_url', 'created_at', 'updated_at']

class UserSerializer(serializers.ModelSerializer):
    profile = UserProfileSerializer(read_only=True)
    blog_count = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'date_joined', 'profile', 'blog_count']

    def get_blog_count(self, obj):
        return obj.blog_set.count()

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password_confirm = serializers.CharField(write_only=True, required=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password_confirm', 'first_name', 'last_name']

    def validate(self, attrs):
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError({"password_confirm": "Password fields didn't match."})
        return attrs

    def create(self, validated_data):
        validated_data.pop('password_confirm')
        user = User.objects.create_user(**validated_data)
        # Create profile
        UserProfile.objects.create(user=user)
        # Assign to Regular User group
        from django.contrib.auth.models import Group
        regular_user_group = Group.objects.get(name='Regular User')
        user.groups.add(regular_user_group)
        return user

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        # Add custom claims
        token['username'] = user.username
        token['email'] = user.email
        return token

    def validate(self, attrs):
        # Handle username field - try username first, then email
        username = attrs.get('username')
        if username:
            from django.contrib.auth import authenticate
            user = None

            # Try username first
            user = authenticate(username=username, password=attrs.get('password'))
            if not user:
                # Try email
                try:
                    from django.contrib.auth.models import User
                    user_obj = User.objects.get(email=username)
                    user = authenticate(username=user_obj.username, password=attrs.get('password'))
                except User.DoesNotExist:
                    pass

            if user:
                attrs['username'] = user.username
            else:
                raise serializers.ValidationError('No active account found with the given credentials')

        data = super().validate(attrs)
        # Add user data to response
        user_serializer = UserSerializer(self.user)
        data['user'] = user_serializer.data
        return data

class PageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Page
        fields = '__all__'

class ContentBlockSerializer(serializers.ModelSerializer):
    media_url = serializers.ImageField(source='media', read_only=True)

    class Meta:
        model = ContentBlock
        fields = '__all__'

class NewsletterSubscriberSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsletterSubscriber
        fields = ['email']
        extra_kwargs = {
            'email': {'required': True}
        }

    def create(self, validated_data):
        # Check if subscriber already exists
        email = validated_data['email']
        subscriber, created = NewsletterSubscriber.objects.get_or_create(
            email=email,
            defaults={'is_active': True}
        )

        # If subscriber exists but was inactive, reactivate them
        if not created and not subscriber.is_active:
            subscriber.is_active = True
            subscriber.unsubscribed_at = None
            subscriber.save()

        return subscriber

class BlogDetailSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.username', read_only=True)
    related_entity_name = serializers.SerializerMethodField()
    featured_image_url = serializers.ImageField(source='featured_image', read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    tags = TagSerializer(many=True, read_only=True)

    class Meta:
        model = Blog
        fields = ['id', 'title', 'content', 'excerpt', 'category_name', 'tags', 'author_name', 'created_at', 'updated_at', 'related_entity_name', 'featured_image_url', 'is_published']
        read_only_fields = ['author']

    def create(self, validated_data):
        validated_data['author'] = self.context['request'].user
        return super().create(validated_data)

    def get_related_entity_name(self, obj):
        if obj.related_entity:
            return str(obj.related_entity)
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

class CommentSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Comment
        fields = ['id', 'content', 'user', 'user_name', 'blog', 'created_at', 'updated_at', 'is_active']
        read_only_fields = ['user', 'blog']