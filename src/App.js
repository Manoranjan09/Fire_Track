import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const Map = ({ eventData }) => {
  const center = [20.5937, 78.9629];

  return (
    <MapContainer
      center={center}
      zoom={3}
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* 🔥 SAFE LOOP */}
      {eventData &&
        eventData.map((event) => {
          // ✅ check data exists
          if (
            event.categories &&
            event.categories.length > 0 &&
            event.categories[0].id === 8 &&
            event.geometries &&
            event.geometries.length > 0
          ) {
            const [lng, lat] = event.geometries[0].coordinates;

            // ✅ extra safety
            if (!lat || !lng) return null;

            return (
              <Marker key={event.id} position={[lat, lng]}>
                <Popup>{event.title} 🔥</Popup>
              </Marker>
            );
          }

          return null;
        })}
    </MapContainer>
  );
};

export default Map;