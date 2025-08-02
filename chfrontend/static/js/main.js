document.addEventListener("DOMContentLoaded", init)

function init() {
    // Leaflet map
    const map = L.map('map').setView([32, 54.0], 4)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map)

    // Fetch Api - GET Request
    const fetchGetRequest = async (url, func) => {
        try {
            const response = await fetch(url)
            const json = await response.json()
            return func(json)
        } catch (error) {
            console.log(error.message)
        }
    }
    const pointStyle = {
        stroke: true,
        radius: 11,
        color: 'black',
        weight: 2,
        opacity: 1,
        fillColor: 'green',
        fillOpacity: 1,
    }
    const selectedPointStyle = {
        stroke: true,
        radius: 11,
        color: 'black',
        weight: 2,
        opacity: 1,
        fillColor: 'white',
        fillOpacity: 1,
    }
    var nearByCitiesGeoJSONLayer;

    const addNeatbyCities = (geojson) => {
        if (nearByCitiesGeoJSONLayer) {
            map.removeLayer(nearByCitiesGeoJSONLayer)
        }
        nearByCitiesGeoJSONLayer = L.geoJSON(geojson, {
            onEachFeature: (feature, layer) => {
                let cityName = feature.properties.name;
                let proximity = feature.properties.proximity;
                layer.bindPopup(`City Name: ${cityName}, <br/> Proximity:${proximity}`)
            }
        }).addTo(map)
    }

    const addNeatbyCitiesLogic = (id) => {
        let url = `/api/cities/?placeid=${id}`
        fetchGetRequest(url, addNeatbyCities)
    }

    const placeImageElement = document.getElementById('placeimage')
    const menuTitleElement = document.getElementById('menu_title')
    const menuTextElement = document.getElementById('menu-text')

    const onEachFeatureHandeler = (feature, layer) => {
        let placeName = feature.properties.place_name
        layer.bindPopup(`Place Name is <br/> <center><b>${placeName}</b></center>`)

        let noImageAvailable = './media/place_images/noimage.webp'

        layer.on('click', (e) => {
            let featureImage = feature.properties.image ? feature.properties.image : noImageAvailable
            let featureDescription = feature.properties.description

            menuTitleElement.innerHTML = `Cultural Heritage PlaceName: ${placeName}`
            placeImageElement.setAttribute('src', featureImage)
            menuTextElement.innerHTML = featureDescription

            let featureID = feature.properties.pk;
            addNeatbyCitiesLogic(featureID)
        })
    }
    const addAllPlacesToMap = (json) => {
        let place = L.geoJSON(json, {
            // change default marker to circle marker
            pointToLayer: function (feature, latlng) {
                return L.circleMarker(latlng, pointStyle)
            },
            onEachFeature: (feature, layer) => {
                onEachFeatureHandeler(feature, layer)
            }
        }).addTo(map)


        let lastClickFeature;
        place.on('click', (e) => {
            if (lastClickFeature) {
                place.resetStyle(lastClickFeature)
            }
            lastClickFeature = e.layer;
            e.layer.setStyle(selectedPointStyle)
        })
    }
    fetchGetRequest('/api/places/', addAllPlacesToMap)
} 