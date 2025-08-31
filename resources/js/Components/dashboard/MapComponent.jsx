// resources/js/Components/dashboard/MapComponent.jsx
import React, { useEffect } from 'react';

const MapComponent = ({ locations }) => {
    useEffect(() => {
        // Ensure the Leaflet script is loaded before initializing the map
        if (typeof L !== 'undefined') {
            // Fix for default marker icons
            delete L.Icon.Default.prototype._getIconUrl;
            L.Icon.Default.mergeOptions({
                iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
                iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
                shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
            });

            // Initialize the map
            const map = L.map('map').setView([51.505, -0.09], 13); // Default center (London) and zoom level

            // Add a tile layer (OpenStreetMap)
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(map);

            // Add markers for each location
            locations.forEach(location => {
                L.marker([location.latitude, location.longitude]).addTo(map)
                    .bindPopup(`
                        <b>${location.name}</b><br>
                        Lat: ${location.latitude}, Long: ${location.longitude}
                    `);
            });
        }
    }, [locations]); // Re-run effect if `locations` changes

    return (
        <div id="map" style={{ height: '500px', width: '100%' }}></div>
    );
};

export default MapComponent;