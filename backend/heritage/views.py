from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from django.db.models import Q
from django.core.mail import send_mail
from django.conf import settings
from django.contrib.auth.models import User
from .models import City, Culture, OliveGrove, AboutUs, Blog, Page, ContentBlock, NewsletterSubscriber, UserProfile, Category, Tag, Comment
from .serializers import CitySerializer, CultureSerializer, OliveGroveSerializer, AboutUsSerializer, BlogListSerializer, BlogDetailSerializer, PageSerializer, ContentBlockSerializer, NewsletterSubscriberSerializer, UserRegistrationSerializer, UserSerializer, UserProfileSerializer, CustomTokenObtainPairSerializer, CategorySerializer, TagSerializer, CommentSerializer
from .permissions import IsAdmin, IsModerator, IsRegularUser, IsBlogAuthorOrReadOnly, IsCommentAuthor

class CityViewSet(viewsets.ModelViewSet):
    queryset = City.objects.all()
    serializer_class = CitySerializer

class CultureViewSet(viewsets.ModelViewSet):
    queryset = Culture.objects.all()
    serializer_class = CultureSerializer

class OliveGroveViewSet(viewsets.ModelViewSet):
    queryset = OliveGrove.objects.all()
    serializer_class = OliveGroveSerializer

class AboutUsViewSet(viewsets.ModelViewSet):
    queryset = AboutUs.objects.all()
    serializer_class = AboutUsSerializer

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

    @action(detail=True, methods=['get'])
    def blogs(self, request, pk=None):
        category = self.get_object()
        blogs = Blog.objects.filter(category=category, is_published=True)
        serializer = BlogListSerializer(blogs, many=True)
        return Response(serializer.data)

class TagViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Tag.objects.all()
    serializer_class = TagSerializer

class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.filter(is_active=True)
    serializer_class = CommentSerializer
    permission_classes = [IsAuthenticated]

    def get_permissions(self):
        if self.action in ['update', 'partial_update', 'destroy']:
            return [IsAuthenticated(), IsCommentAuthor()]
        return super().get_permissions()

class BlogViewSet(viewsets.ModelViewSet):
    queryset = Blog.objects.all()
    serializer_class = BlogListSerializer
    permission_classes = [IsBlogAuthorOrReadOnly]

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return BlogDetailSerializer
        return BlogListSerializer

    def get_queryset(self):
        user = self.request.user

        # Admins and moderators can see all blogs
        if user.groups.filter(name__in=['Admin', 'Moderator']).exists():
            queryset = Blog.objects.all()
        # Regular users can only see published blogs
        else:
            queryset = Blog.objects.filter(is_published=True)

        # New category filtering
        category_id = self.request.query_params.get('category_id', None)
        if category_id:
            queryset = queryset.filter(category_id=category_id)

        # Backward compatibility for old category system
        category = self.request.query_params.get('category', None)
        entity_id = self.request.query_params.get('id', None)
        if category and entity_id:
            if category == 'city':
                queryset = queryset.filter(content_type__model='city', object_id=entity_id)
            elif category == 'culture':
                queryset = queryset.filter(content_type__model='culture', object_id=entity_id)
            elif category == 'olive_grove':
                queryset = queryset.filter(content_type__model='olive_grove', object_id=entity_id)

        tags = self.request.query_params.get('tags', None)
        if tags:
            tag_ids = tags.split(',')
            queryset = queryset.filter(tags__id__in=tag_ids)

        return queryset

    @action(detail=False, methods=['get'])
    def recent(self, request):
        recent_blogs = self.get_queryset().order_by('-created_at')[:5]
        serializer = self.get_serializer(recent_blogs, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def search(self, request):
        q = request.query_params.get('q', '')
        if q:
            queryset = self.get_queryset().filter(
                Q(title__icontains=q) | Q(content__icontains=q) | Q(excerpt__icontains=q)
            )
        else:
            queryset = self.get_queryset().none()
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['get', 'post'])
    def comments(self, request, pk=None):
        blog = self.get_object()
        if request.method == 'GET':
            comments = blog.comments.filter(is_active=True)
            serializer = CommentSerializer(comments, many=True)
            return Response(serializer.data)
        elif request.method == 'POST':
            serializer = CommentSerializer(data=request.data)
            if serializer.is_valid():
                serializer.save(user=request.user, blog=blog)
                return Response(serializer.data, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class PageViewSet(viewsets.ModelViewSet):
    queryset = Page.objects.all()
    serializer_class = PageSerializer

class ContentBlockViewSet(viewsets.ModelViewSet):
    queryset = ContentBlock.objects.filter(is_published=True)
    serializer_class = ContentBlockSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = ContentBlock.objects.filter(is_published=True)
        page = self.request.query_params.get('page', None)
        if page:
            queryset = queryset.filter(page__name=page)
        return queryset

@api_view(['POST'])
@permission_classes([AllowAny])
def newsletter_subscribe(request):
    """
    Subscribe to newsletter and send welcome email
    """
    serializer = NewsletterSubscriberSerializer(data=request.data)
    if serializer.is_valid():
        subscriber = serializer.save()

        # Send welcome email
        try:
            subject = 'Welcome to Palestinian Heritage Newsletter!'
            message = f"""
Dear Subscriber,

Thank you for subscribing to the Palestinian Heritage newsletter!

We're excited to share with you the rich cultural heritage, history, and traditions of Palestine. You'll receive regular updates about:

• Cultural events and festivals
• Historical insights and stories
• Traditional crafts and art
• Community news and updates

Stay connected with Palestine's vibrant heritage!

Best regards,
Palestinian Heritage Team
www.palestineheritage.com
            """

            send_mail(
                subject=subject,
                message=message,
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[subscriber.email],
                fail_silently=False,
            )

            return Response({
                'message': 'Successfully subscribed! Welcome email sent.',
                'subscriber': serializer.data
            }, status=status.HTTP_201_CREATED)

        except Exception as e:
            # If email fails, still save the subscriber but return a warning
            return Response({
                'message': 'Successfully subscribed, but welcome email could not be sent.',
                'subscriber': serializer.data,
                'warning': str(e)
            }, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# Authentication Views

@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    """
    Register a new user account
    """
    serializer = UserRegistrationSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        # Generate tokens
        from rest_framework_simplejwt.tokens import RefreshToken
        refresh = RefreshToken.for_user(user)
        access_token = str(refresh.access_token)

        user_serializer = UserSerializer(user)
        return Response({
            'user': user_serializer.data,
            'tokens': {
                'refresh': str(refresh),
                'access': access_token,
            }
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

@api_view(['POST'])
@permission_classes([AllowAny])
def logout_user(request):
    """
    Logout user by blacklisting the refresh token
    """
    try:
        refresh_token = request.data.get('refresh_token')
        if refresh_token:
            from rest_framework_simplejwt.tokens import RefreshToken
            token = RefreshToken(refresh_token)
            token.blacklist()
        return Response({'message': 'Successfully logged out.'}, status=status.HTTP_200_OK)
    except Exception as e:
        # Even if token blacklisting fails, consider logout successful
        # as the client will remove tokens from storage
        return Response({'message': 'Successfully logged out.'}, status=status.HTTP_200_OK)

@api_view(['GET', 'PUT'])
@permission_classes([IsAuthenticated])
def user_profile(request):
    """
    Get or update authenticated user's profile
    """
    user = request.user

    if request.method == 'GET':
        serializer = UserSerializer(user)
        return Response(serializer.data)

    elif request.method == 'PUT':
        # Handle user data update
        user_data = {}
        profile_data = {}

        allowed_user_fields = ['first_name', 'last_name', 'email']
        allowed_profile_fields = ['bio', 'profile_picture_url']

        for field in allowed_user_fields:
            if field in request.data:
                user_data[field] = request.data[field]

        for field in allowed_profile_fields:
            if field in request.data:
                profile_data[field] = request.data[field]

        # Update user
        if user_data:
            for attr, value in user_data.items():
                setattr(user, attr, value)
            user.save()

        # Update profile
        if profile_data:
            profile, created = UserProfile.objects.get_or_create(user=user)
            for attr, value in profile_data.items():
                setattr(profile, attr, value)
            profile.save()

        serializer = UserSerializer(user)
        return Response(serializer.data, status=status.HTTP_200_OK)