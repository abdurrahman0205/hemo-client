"use client";

import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Tooltip,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

const DISTRICT_COORDS: { name: string; lat: number; lng: number }[] = [
  { name: "Dhaka", lat: 23.8103, lng: 90.4125 },
  { name: "Tangail", lat: 24.2513, lng: 89.9167 },
  { name: "Chattogram", lat: 22.3569, lng: 91.7832 },
  { name: "Rajshahi", lat: 24.3745, lng: 88.6042 },
  { name: "Khulna", lat: 22.8456, lng: 89.5403 },
  { name: "Sylhet", lat: 24.8949, lng: 91.8687 },
  { name: "Barishal", lat: 22.701, lng: 90.3535 },
  { name: "Rangpur", lat: 25.7439, lng: 89.2752 },
  { name: "Mymensingh", lat: 24.7471, lng: 90.4203 },
];

const FlyToDistrict = ({ selectedDistrict }: { selectedDistrict: string }) => {
  const map = useMap();

  useEffect(() => {
    const found = DISTRICT_COORDS.find((d) => d.name === selectedDistrict);
    if (found) {
      map.flyTo([found.lat, found.lng], 9, { duration: 0.7 });
    } else {
      map.flyTo([23.685, 90.3563], 7, { duration: 0.7 });
    }
  }, [selectedDistrict, map]);

  return null;
};

const LeafletMapInner = ({
  selectedDistrict,
  onSelectDistrict,
}: {
  selectedDistrict: string;
  onSelectDistrict: (district: string) => void;
}) => {
  return (
    <MapContainer
      center={[23.685, 90.3563]}
      zoom={7}
      scrollWheelZoom={false}
      className="h-full w-full"
    >
      {/* Clean minimal CartoDB Positron map tiles (free, no API key) */}
      {/* <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      /> */}

      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />


      <FlyToDistrict selectedDistrict={selectedDistrict} />

      {DISTRICT_COORDS.map((pin) => {
        const isSelected = selectedDistrict === pin.name;
        return (
          <CircleMarker
            key={pin.name}
            center={[pin.lat, pin.lng]}
            radius={isSelected ? 11 : 7}
            pathOptions={{
              color: "#ffffff",
              weight: 2,
              fillColor: isSelected ? "#9F1239" : "#FB7185",
              fillOpacity: isSelected ? 0.95 : 0.85,
            }}
            eventHandlers={{
              click: () => onSelectDistrict(isSelected ? "" : pin.name),
            }}
          >
            <Tooltip direction="top" offset={[0, -6]} permanent={isSelected}>
              <span className="text-xs font-semibold">{pin.name}</span>
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
};

export default LeafletMapInner;
