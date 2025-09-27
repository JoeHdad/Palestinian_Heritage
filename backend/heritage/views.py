from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from .models import City, Culture, OliveGrove, AboutUs, Blog, Page, ContentBlock
from .serializers import CitySerializer, CultureSerializer, OliveGroveSerializer, AboutUsSerializer, BlogListSerializer, BlogDetailSerializer, PageSerializer, ContentBlockSerializer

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

class BlogViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Blog.objects.filter(is_published=True)
    serializer_class = BlogListSerializer

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return BlogDetailSerializer
        return BlogListSerializer

    def get_queryset(self):
        queryset = Blog.objects.filter(is_published=True)
        category = self.request.query_params.get('category', None)
        entity_id = self.request.query_params.get('id', None)

        if category and entity_id:
            if category == 'city':
                queryset = queryset.filter(content_type__model='city', object_id=entity_id)
            elif category == 'culture':
                queryset = queryset.filter(content_type__model='culture', object_id=entity_id)
            elif category == 'olive_grove':
                queryset = queryset.filter(content_type__model='olive_grove', object_id=entity_id)

        return queryset

    @action(detail=False, methods=['get'])
    def recent(self, request):
        recent_blogs = self.get_queryset().order_by('-created_at')[:5]
        serializer = self.get_serializer(recent_blogs, many=True)
        return Response(serializer.data)

class PageViewSet(viewsets.ModelViewSet):
    queryset = Page.objects.all()
    serializer_class = PageSerializer

class ContentBlockViewSet(viewsets.ModelViewSet):
    queryset = ContentBlock.objects.filter(is_published=True)
    serializer_class = ContentBlockSerializer

    def get_queryset(self):
        queryset = ContentBlock.objects.filter(is_published=True)
        page = self.request.query_params.get('page', None)
        if page:
            queryset = queryset.filter(page__name=page)
        return queryset