import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";
import "leaflet.heat";
import MarkerClusterGroup from "react-leaflet-cluster";

const MAP_KEY = import.meta.env.VITE_MAPTILER_KEY || "0VuAzTEmPrjUEskb4hAD";

// Fix vector icon missing issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export interface GarbagePin {
  id: string;
  lat: number;
  lng: number;
  status: "pending" | "cleaned" | "alert";
  confidence?: number;
  location?: string;
  imageUrl?: string;
}

// Custom icons based on status
const createIcon = (color: string) => {
  return new L.DivIcon({
    className: "custom-leaflet-icon",
    html: `
      <div style="position: relative;">
        <div style="height: 16px; width: 16px; border-radius: 50%; background-color: ${color}; border: 2px solid white; box-shadow: 0 0 4px rgba(0,0,0,0.5);"></div>
        <div style="position: absolute; top: 0; left: 0; height: 16px; width: 16px; border-radius: 50%; background-color: ${color}; animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite; opacity: 0.3;"></div>
      </div>
    `,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -8],
  });
};

const icons = {
  pending: createIcon("#f59e0b"), // amber
  cleaned: createIcon("#10b981"), // green
  alert: createIcon("#ef4444"),   // red
};

interface MapViewProps {
  pins: GarbagePin[];
  className?: string;
  showRoute?: boolean;
  showHeatmap?: boolean;
}

// Component to handle auto-fitting bounds based on pins
function MapBounds({ pins }: { pins: GarbagePin[] }) {
  const map = useMap();
  useEffect(() => {
    if (pins.length > 0) {
      const bounds = L.latLngBounds(pins.map(p => [p.lat, p.lng]));
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 16 });
    }
  }, [pins, map]);
  return null;
}

// Component to handle route drawing
function RouteLine({ pins, showRoute }: { pins: GarbagePin[], showRoute: boolean }) {
  const map = useMap();
  useEffect(() => {
    let polyline: L.Polyline | null = null;
    if (showRoute && pins.length > 1) {
      const latlngs = pins.map(p => L.latLng(p.lat, p.lng));
      polyline = L.polyline(latlngs, {
        color: "#10b981",
        weight: 3,
        dashArray: "10, 10",
        opacity: 0.8
      }).addTo(map);
    }
    return () => {
      if (polyline) map.removeLayer(polyline);
    };
  }, [pins, showRoute, map]);
  return null;
}

// Component for heatmap
function HeatmapLayer({ pins, showHeatmap }: { pins: GarbagePin[], showHeatmap?: boolean }) {
  const map = useMap();
  useEffect(() => {
    // @ts-ignore - Leaflet.heat extending L
    if (showHeatmap && pins.length > 0 && L.heatLayer) {
      const data = pins.map(p => [p.lat, p.lng, p.status === 'alert' ? 1 : p.status === 'pending' ? 0.6 : 0.2]);
      // @ts-ignore
      const heat = L.heatLayer(data, { radius: 25, blur: 15, maxZoom: 15 }).addTo(map);
      return () => { map.removeLayer(heat); };
    }
  }, [pins, showHeatmap, map]);
  return null;
}

export default function MapView({ pins, className = "", showRoute = false, showHeatmap = false }: MapViewProps) {
  // Default center if no pins
  const center: [number, number] = pins.length > 0 ? [pins[0].lat, pins[0].lng] : [20.5937, 78.9629];

  return (
    <div className={`relative rounded-xl overflow-hidden border border-border bg-city-dark ${className} z-0`}>
      <MapContainer
        center={center}
        zoom={5}
        style={{ height: "100%", width: "100%", zIndex: 1 }}
        zoomControl={true}
        scrollWheelZoom={true}
        dragging={true}
        zoomAnimation={true}
      >
        <TileLayer
          attribution='&copy; MapTiler &copy; OpenStreetMap contributors'
          url={`https://api.maptiler.com/maps/streets/{z}/{x}/{y}.png?key=${MAP_KEY}`}
          className="map-tiles"
        />

        <MapBounds pins={pins} />
        {showRoute && <RouteLine pins={pins} showRoute={showRoute} />}
        {showHeatmap && <HeatmapLayer pins={pins} showHeatmap={showHeatmap} />}

        <MarkerClusterGroup
          chunkedLoading
          maxClusterRadius={50}
          spiderfyOnMaxZoom={true}
        >
          {pins.map((pin) => (
            <Marker
              key={pin.id}
              position={[pin.lat, pin.lng]}
              icon={icons[pin.status]}
            >
              <Popup className="custom-popup">
                <div className="p-1 min-w-[200px]">
                  {pin.imageUrl && (
                    <div className="mb-2 rounded overflow-hidden h-24 w-full bg-muted">
                      <img
                        src={pin.imageUrl}
                        alt="Garbage"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  <div className="font-semibold text-sm mb-1">{pin.location || "Location Coordinates"}</div>
                  <div className="text-xs text-muted-foreground flex justify-between">
                    <span>Status: <strong className="capitalize text-foreground">{pin.status}</strong></span>
                    {pin.confidence != null && <span>Conf: {pin.confidence}%</span>}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-1">
                    {pin.lat.toFixed(4)}, {pin.lng.toFixed(4)}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-3 right-3 glass rounded-lg p-2 flex gap-3 text-[10px] text-muted-foreground z-[1000] bg-background/80 backdrop-blur-md shadow-md border border-border/50">
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-city-amber" /> Pending</span>
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-city-green" /> Cleaned</span>
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-city-red" /> Alert</span>
      </div>
    </div >
  );
}
