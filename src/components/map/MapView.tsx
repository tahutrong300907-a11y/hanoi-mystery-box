'use client';

import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import Link from 'next/link';
import { INITIAL_LANDMARKS } from '@/data/hanoi-data';
import { assetUrl } from '@/lib/utils';
import 'leaflet/dist/leaflet.css';

const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = defaultIcon;

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 0.7 });
  }, [map, center, zoom]);
  return null;
}

interface MapViewProps {
  selectedCategories?: string[];
  searchQuery?: string;
  focusSlug?: string;
  center?: [number, number];
  zoom?: number;
  onSelectSlug?: (slug: string) => void;
}

export default function MapView({
  selectedCategories = [],
  searchQuery = '',
  focusSlug,
  center = [21.0335, 105.845],
  zoom = 13,
  onSelectSlug,
}: MapViewProps) {
  const filteredLocations = useMemo(() => {
    let result = INITIAL_LANDMARKS;
    if (selectedCategories.length > 0) {
      result = result.filter((loc) => selectedCategories.includes(loc.categorySlug));
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (loc) =>
          loc.name.toLowerCase().includes(query) ||
          loc.description.toLowerCase().includes(query) ||
          loc.address.toLowerCase().includes(query)
      );
    }
    return result;
  }, [selectedCategories, searchQuery]);

  const focusedLoc = useMemo(() => {
    if (!focusSlug) return null;
    return INITIAL_LANDMARKS.find((l) => l.slug === focusSlug) || null;
  }, [focusSlug]);

  const activeCenter: [number, number] = focusedLoc
    ? [focusedLoc.latitude, focusedLoc.longitude]
    : center;
  const activeZoom = focusedLoc ? 15 : zoom;

  return (
    <MapContainer
      center={activeCenter}
      zoom={activeZoom}
      className="h-full w-full rounded-xl"
      scrollWheelZoom={true}
    >
      <MapController center={activeCenter} zoom={activeZoom} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {filteredLocations.map((loc) => (
        <Marker
          key={loc.id}
          position={[loc.latitude, loc.longitude]}
          eventHandlers={{
            click: () => onSelectSlug?.(loc.slug),
          }}
        >
          <Popup>
            <div className="min-w-[210px]">
              {loc.cover_image && (
                <img
                  src={assetUrl(loc.cover_image)}
                  alt={loc.name}
                  className="w-full h-24 object-cover rounded-md mb-2"
                />
              )}
              <h3 className="font-bold text-charcoal-600 text-sm mb-1">{loc.name}</h3>
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-golden-50 text-golden-700 border border-golden-200 mb-2">
                {loc.categoryName}
              </span>
              <p className="text-charcoal-400 text-xs mb-2">{loc.shortDesc}</p>
              <Link
                href={`/explore/${loc.slug}`}
                className="text-deep-red-500 text-xs font-medium hover:underline"
              >
                Xem chi tiết →
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
