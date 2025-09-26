from django.contrib import admin
from .models import City, Culture, OliveGrove, AboutUs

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