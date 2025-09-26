from rest_framework import serializers
from .models import City, Culture, OliveGrove, AboutUs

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