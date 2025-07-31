from django.shortcuts import render

def placesListMap(request):
    return render(request, 'chfrontend/place_base.html')