from rest_framework import viewsets
from .models import City, Culture, OliveGrove, AboutUs
from .serializers import CitySerializer, CultureSerializer, OliveGroveSerializer, AboutUsSerializer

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