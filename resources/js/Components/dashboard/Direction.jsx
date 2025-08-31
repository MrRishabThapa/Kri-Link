import React, { useEffect, useRef } from 'react';
const Directions = ({ locations }) => {
    const mapRef = useRef(null); // Ref to store the map instance
    const routingControlsRef = useRef([]); // Ref to store routing controls for cleanup

    useEffect(() => {
        // Ensure Leaflet is loaded from the CDN
        if (typeof L !== 'undefined' && !mapRef.current) {
            // Fix for default marker icons
            delete L.Icon.Default.prototype._getIconUrl;
            L.Icon.Default.mergeOptions({
                iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
                iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
                shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
            });

            // Initialize the map
            const map = L.map('map').setView([0, 0], 13); // Default center (will be updated to user's location)
            mapRef.current = map; // Store the map instance in the ref

            // Add a tile layer (OpenStreetMap)
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(map);

            // Get the user's current location
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const { latitude, longitude } = position.coords;

                        // Update the map view to the user's location
                        map.setView([latitude, longitude], 13);

                        // Add a marker for the current location
                        L.marker([latitude, longitude], {
                            icon: L.icon({
                                iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
                                iconSize: [25, 41],
                                iconAnchor: [12, 41],
                                popupAnchor: [1, -34],
                            }),
                        }).addTo(map)
                            .bindPopup('Your Current Location')
                            .openPopup();

                        // Add markers, routes, and paths for each location
                        locations.forEach((location, index) => {
                            const { lat, lng, distance } = location;

                            // Calculate a new destination point at the given distance
                            const destination = calculateDestination(latitude, longitude, distance);

                            // Add a marker for the destination with a custom color
                            const marker = L.marker([destination.lat, destination.lng], {
                                icon: L.icon({
                                    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${getColor(index)}.png`,
                                    iconSize: [25, 41],
                                    iconAnchor: [12, 41],
                                    popupAnchor: [1, -34],
                                }),
                            }).addTo(map)
                                .bindPopup(`Destination ${index + 1} (${distance} km)`);

                            // Add a path (polyline) from the current location to the destination
                            const path = L.polyline(
                                [
                                    [latitude, longitude], // Start (current location)
                                    [destination.lat, destination.lng], // Destination
                                ],
                                { color: getColor(index), weight: 3 } // Custom path color
                            ).addTo(map);

                            // Add routing control to the map
                            const routingControl = L.Routing.control({
                                waypoints: [
                                    L.latLng(latitude, longitude), // Start (current location)
                                    L.latLng(destination.lat, destination.lng), // Destination
                                ],
                                routeWhileDragging: true,
                                show: false, // Hide the default routing control UI
                                addWaypoints: false,
                                draggableWaypoints: false,
                                fitSelectedRoutes: true,
                                lineOptions: {
                                    styles: [{ color: getColor(index), weight: 5 }], // Custom route color
                                },
                            }).addTo(map);

                            // Store the routing control for cleanup
                            routingControlsRef.current.push(routingControl);
                        });
                    },
                    (error) => {
                        console.error('Error getting current location:', error);
                    }
                );
            } else {
                console.error('Geolocation is not supported by this browser.');
            }

            // Cleanup the map and routing controls when the component unmounts
            return () => {
                if (mapRef.current) {
                    // Remove all routing controls
                    routingControlsRef.current.forEach((control) => {
                        mapRef.current.removeControl(control);
                    });
                    routingControlsRef.current = [];

                    // Remove the map instance
                    mapRef.current.remove();
                    mapRef.current = null;
                }
            };
        }
    }, [locations]); // Re-run effect if `locations` changes

    /**
     * Calculate a destination point at a given distance and bearing from a starting point.
     * @param {number} lat - Starting latitude.
     * @param {number} lng - Starting longitude.
     * @param {number} distance - Distance in kilometers.
     * @param {number} bearing - Bearing in degrees (default: 90 degrees east).
     * @returns {Object} - Destination point with `lat` and `lng`.
     */
    const calculateDestination = (lat, lng, distance, bearing = 90) => {
        const radius = 6371; // Earth's radius in kilometers
        const angularDistance = distance / radius; // Angular distance in radians

        // Convert latitude and longitude to radians
        const latRad = (lat * Math.PI) / 180;
        const lngRad = (lng * Math.PI) / 180;
        const bearingRad = (bearing * Math.PI) / 180;

        // Calculate the new latitude
        const newLatRad = Math.asin(
            Math.sin(latRad) * Math.cos(angularDistance) +
            Math.cos(latRad) * Math.sin(angularDistance) * Math.cos(bearingRad)
        );

        // Calculate the new longitude
        const newLngRad =
            lngRad +
            Math.atan2(
                Math.sin(bearingRad) * Math.sin(angularDistance) * Math.cos(latRad),
                Math.cos(angularDistance) - Math.sin(latRad) * Math.sin(newLatRad)
            );

        // Convert back to degrees
        const newLat = (newLatRad * 180) / Math.PI;
        const newLng = (newLngRad * 180) / Math.PI;

        return { lat: newLat, lng: newLng };
    };

    /**
     * Get a color for the marker, path, and route based on the index.
     * @param {number} index - Index of the location.
     * @returns {string} - Color name (e.g., 'red', 'blue', 'green').
     */
    const getColor = (index) => {
        const colors = ['red', 'blue', 'green', 'orange', 'violet'];
        return colors[index % colors.length];
    };

    return (
        <div id="map" style={{ height: '500px', width: '100%' }}></div>
    );
};

export default Directions;