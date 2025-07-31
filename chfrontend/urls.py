from django.urls import path
from . import views


urlpatterns = [
    path('', views.placesListMap , name="places_list_map")
]
