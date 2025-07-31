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
    const addAllPlacesToMap = (json) => {
        let place = L.geoJSON(json, {}).addTo(map)
    }
    fetchGetRequest('/api/places/', addAllPlacesToMap)
}