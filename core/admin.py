from django.contrib.gis import admin
from .models import Place, Category, City

admin.site.register(Category)


class CustomGeoAdmin(admin.GISModelAdmin):
    gis_widget_kwargs = {
        "attrs" : {
            'default_zoom':6,
            "default_lon":54.0,
            "default_lat":32,

        }
    }

@admin.register(Place)
class PlaceAdmin(CustomGeoAdmin):
    pass

@admin.register(City)
class CityAdmin(CustomGeoAdmin):
    pass