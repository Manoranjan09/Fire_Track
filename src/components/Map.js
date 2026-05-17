import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import LocationMarker from './LocationMarker';
import L from 'leaflet';
import { renderToString } from 'react-dom/server';

const Map = ({ eventData }) => {
  console.log(eventData.length);
  const center = { lat: 20.5937, lng: 78.9629 };

  const customIcon = L.divIcon({
    html: renderToString(<LocationMarker />),
    className: '',
    iconSize: [30, 30]
  });

  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={3}
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* 🔥 LOOP THROUGH EVENTS */}
      {eventData.map((event) => {
        if (event.categories[0].title === "Wildfires") { // wildfire category
          const [lng, lat] = event.geometries[0].coordinates;

          return (
            <Marker
              key={event.id}
              position={[lat, lng]}
              icon={customIcon}
            />
          );
        }
        return null;
      })}

    </MapContainer>
  );
};

export default Map;