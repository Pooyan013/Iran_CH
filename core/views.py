from django.shortcuts import render
from .models import Place, City, Category
from .serializers import CategorySerializer, PlaceSerializer, CitySerializer
from rest_framework import generics

from django.http import Http404
from django.contrib.gis.db.models.functions import Distance
from django.shortcuts import get_object_or_404

from rest_framework.permissions import IsAuthenticated


class CategoryList(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    name = 'category-list'

class CategoryDetail(generics.RetrieveAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    name = 'category-detail'

class PlaceList(generics.ListAPIView):
    queryset = Place.objects.filter(active = True)
    serializer_class = PlaceSerializer
    name = 'places-list'

class PlaceDetail(generics.RetrieveAPIView):
    queryset = Place.objects.filter(active = True)
    serializer_class = PlaceSerializer
    name = 'place-detail'

class CityList(generics.ListAPIView):
    serializer_class = CitySerializer
    name = 'cities-list' 

    def get_queryset(self):
        placeID = self.request.query_params.get('placeid')
        if placeID is None:
            raise Http404
        selectedplacegeom = get_object_or_404(Place, pk=placeID).point_geom
        neatestCities = City.objects.annotate(distance = Distance('point_geom', selectedplacegeom)).order_by('distance')[:3]
        return neatestCities