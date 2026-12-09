import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Clock, Heart, List, MapPin, Utensils, X } from 'lucide-react';
import {
  RestaurantEntry,
  getRestaurantOpenStatus,
} from '../data/restaurantsData';
import { BubbleRating } from './BubbleRating';

interface RestaurantsMapViewProps {
  restaurants: RestaurantEntry[];
  favouriteIds: Set<string>;
  onToggleFavourite: (id: string) => void;
  onSelectRestaurant: (restaurant: RestaurantEntry) => void;
  onSwitchToList: () => void;
}

export const RestaurantsMapView: React.FC<RestaurantsMapViewProps> = ({
  restaurants,
  favouriteIds,
  onToggleFavourite,
  onSelectRestaurant,
  onSwitchToList,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(
    restaurants[0]?.id ?? null
  );

  const selectedRestaurant =
    restaurants.find((r) => r.id === selectedId) ?? restaurants[0] ?? null;

  useEffect(() => {
    if (restaurants.length === 0) {
      setSelectedId(null);
      return;
    }
    if (!selectedId || !restaurants.some((r) => r.id === selectedId)) {
      setSelectedId(restaurants[0].id);
    }
  }, [restaurants, selectedId]);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: [-16.5, 27.1],
      zoom: 6,
      minZoom: 5,
      maxZoom: 16,
      zoomControl: true,
    });

    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19,
      }
    ).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    markersLayerRef.current = layerGroup;

    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    if (restaurants.length === 0) return;

    const bounds = L.latLngBounds([]);

    restaurants.forEach((restaurant, idx) => {
      const { lat, lng } = restaurant.coordinates;
      const isSelected = selectedRestaurant?.id === restaurant.id;
      bounds.extend([lat, lng]);

      const markerLabel = `#${idx + 1}`;
      const priceText = restaurant.priceCategory
        ? ` · ${restaurant.priceCategory}`
        : '';

      const iconHtml = `
        <div style="
          display:inline-flex;
          align-items:center;
          justify-content:center;
          padding:5px 10px;
          border-radius:9999px;
          font-family:'DM Sans',system-ui,sans-serif;
          font-size:12px;
          font-weight:800;
          line-height:1;
          white-space:nowrap;
          box-shadow:0 4px 12px rgba(0,43,17,0.22);
          border:2px solid ${isSelected ? '#34E0A1' : '#FFFFFF'};
          background:${isSelected ? '#002B11' : '#FFFFFF'};
          color:${isSelected ? '#FFFFFF' : '#002B11'};
          transform:${isSelected ? 'scale(1.14)' : 'scale(1)'};
        ">${markerLabel}</div>
      `;

      const icon = L.divIcon({
        html: iconHtml,
        className: 'zambiaway-restaurant-marker',
        iconSize: [44, 28],
        iconAnchor: [22, 14],
      });

      const marker = L.marker([lat, lng], {
        icon,
        zIndexOffset: isSelected ? 1000 : 10,
      });

      marker.on('click', () => {
        setSelectedId(restaurant.id);
        map.panTo([lat, lng], { animate: true });
      });

      marker.bindTooltip(
        `<div style="font-weight:700;color:#002B11;">${restaurant.name}</div><div style="font-size:11px;color:#444;">${restaurant.cuisineLabel}${priceText} · ${restaurant.city}</div>`,
        { direction: 'top', offset: [0, -10] }
      );

      marker.addTo(layer);
    });

    if (restaurants.length === 1) {
      map.setView(
        [restaurants[0].coordinates.lat, restaurants[0].coordinates.lng],
        13,
        { animate: true }
      );
    } else if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [44, 44], maxZoom: 12 });
    }
  }, [restaurants]);

  useEffect(() => {
    const layer = markersLayerRef.current;
    if (!layer) return;
    layer.clearLayers();

    restaurants.forEach((restaurant, idx) => {
      const { lat, lng } = restaurant.coordinates;
      const isSelected = selectedRestaurant?.id === restaurant.id;
      const priceText = restaurant.priceCategory
        ? ` · ${restaurant.priceCategory}`
        : '';

      const iconHtml = `
        <div style="
          display:inline-flex;
          align-items:center;
          justify-content:center;
          padding:5px 10px;
          border-radius:9999px;
          font-family:'DM Sans',system-ui,sans-serif;
          font-size:12px;
          font-weight:800;
          line-height:1;
          white-space:nowrap;
          box-shadow:0 4px 12px rgba(0,43,17,0.22);
          border:2px solid ${isSelected ? '#34E0A1' : '#FFFFFF'};
          background:${isSelected ? '#002B11' : '#FFFFFF'};
          color:${isSelected ? '#FFFFFF' : '#002B11'};
          transform:${isSelected ? 'scale(1.14)' : 'scale(1)'};
        ">#${idx + 1}</div>
      `;

      const icon = L.divIcon({
        html: iconHtml,
        className: 'zambiaway-restaurant-marker',
        iconSize: [44, 28],
        iconAnchor: [22, 14],
      });

      const marker = L.marker([lat, lng], {
        icon,
        zIndexOffset: isSelected ? 1000 : 10,
      });

      marker.on('click', () => {
        setSelectedId(restaurant.id);
        mapInstanceRef.current?.panTo([lat, lng], { animate: true });
      });

      marker.bindTooltip(
        `<div style="font-weight:700;color:#002B11;">${restaurant.name}</div><div style="font-size:11px;color:#444;">${restaurant.cuisineLabel}${priceText} · ${restaurant.city}</div>`,
        { direction: 'top', offset: [0, -10] }
      );

      marker.addTo(layer);
    });
  }, [selectedRestaurant?.id, restaurants]);

  const handleFocusFromList = (restaurant: RestaurantEntry) => {
    setSelectedId(restaurant.id);
    const map = mapInstanceRef.current;
    if (map) {
      map.setView(
        [restaurant.coordinates.lat, restaurant.coordinates.lng],
        Math.max(map.getZoom(), 12),
        { animate: true }
      );
    }
  };

  return (
    <div className="rounded-2xl border border-black/[0.1] bg-white overflow-hidden shadow-sm">
      <div className="px-4 sm:px-5 py-3 bg-[#F6F8F6] border-b border-black/[0.08] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#002B11]">
          <MapPin className="w-4 h-4 text-[#00AA6C] shrink-0" />
          <span className="tabular-nums">
            Showing {restaurants.length}{' '}
            {restaurants.length === 1 ? 'restaurant' : 'restaurants'} across
            Zambia
          </span>
        </div>

        <button
          type="button"
          onClick={onSwitchToList}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#002B11] hover:bg-[#003D18] text-white text-xs font-bold transition-colors cursor-pointer"
        >
          <List className="w-3.5 h-3.5 text-[#34E0A1]" />
          <span>List view</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px]">
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-black/[0.08] max-h-[280px] lg:max-h-[580px] overflow-y-auto thin-scrollbar divide-y divide-black/[0.06]">
          {restaurants.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#002B11]/65">
              No restaurants match the active filters.
            </div>
          ) : (
            restaurants.map((restaurant, idx) => {
              const isSelected = selectedRestaurant?.id === restaurant.id;
              const status = getRestaurantOpenStatus(restaurant);
              return (
                <button
                  key={restaurant.id}
                  type="button"
                  onClick={() => handleFocusFromList(restaurant)}
                  className={`w-full text-left p-3.5 flex items-start gap-3 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#EDF8F3]' : 'hover:bg-[#F7F9F7]'
                  }`}
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#E9EFEA] shrink-0 flex items-center justify-center">
                    {restaurant.images[0] ? (
                      <img
                        src={restaurant.images[0]}
                        alt={restaurant.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Utensils className="w-5 h-5 text-[#00AA6C]" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-display font-bold text-[#002B11] line-clamp-1">
                      {idx + 1}. {restaurant.name}
                    </p>
                    <p className="text-[11px] text-[#002B11]/65 mt-0.5 line-clamp-1">
                      {restaurant.cuisineLabel} · {restaurant.city}
                      {restaurant.priceCategory
                        ? ` · ${restaurant.priceCategory}`
                        : ''}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-[#002B11] tabular-nums">
                        {restaurant.rating !== null
                          ? `${restaurant.rating.toFixed(1)}${restaurant.reviewCount !== null ? ` (${restaurant.reviewCount.toLocaleString()})` : ''}`
                          : restaurant.cuisineOrigins[0] || 'Directory listing'}
                      </span>
                      <span
                        className={`font-bold ${
                          status.isOpen ? 'text-[#00AA6C]' : 'text-[#002B11]/55'
                        }`}
                      >
                        {status.label}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="lg:col-span-8 relative min-h-[420px] lg:min-h-[580px] bg-[#E8EFE9]">
          <div
            ref={mapContainerRef}
            className="w-full h-full min-h-[420px] lg:min-h-[580px] z-10"
            aria-label="Interactive map of restaurants in Zambia"
          />

          {selectedRestaurant && (
            <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-auto sm:w-[370px] z-20 bg-white rounded-2xl border border-black/10 shadow-xl overflow-hidden">
              <div className="flex items-stretch">
                <div className="relative w-28 sm:w-32 shrink-0 bg-[#E9EFEA] flex items-center justify-center">
                  {selectedRestaurant.images[0] ? (
                    <img
                      src={selectedRestaurant.images[0]}
                      alt={selectedRestaurant.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Utensils className="w-6 h-6 text-[#00AA6C]" />
                  )}
                </div>
                <div className="p-3 flex-1 min-w-0 flex flex-col justify-between gap-1.5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-display font-bold text-[#002B11] leading-snug line-clamp-1">
                        {selectedRestaurant.name}
                      </h4>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            onToggleFavourite(selectedRestaurant.id)
                          }
                          aria-label={
                            favouriteIds.has(selectedRestaurant.id)
                              ? `Remove ${selectedRestaurant.name} from favourites`
                              : `Save ${selectedRestaurant.name} to favourites`
                          }
                          className="p-1 rounded-full hover:bg-[#F2F2F2] cursor-pointer"
                        >
                          <Heart
                            className="w-3.5 h-3.5"
                            fill={
                              favouriteIds.has(selectedRestaurant.id)
                                ? '#00AA6C'
                                : 'none'
                            }
                            color={
                              favouriteIds.has(selectedRestaurant.id)
                                ? '#00AA6C'
                                : '#002B11'
                            }
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedId(null)}
                          aria-label="Close restaurant map preview"
                          className="p-1 rounded-full hover:bg-[#F2F2F2] text-[#002B11]/60 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-[11px] text-[#002B11]/65 line-clamp-1 mt-0.5">
                      {selectedRestaurant.cuisineLabel} ·{' '}
                      {selectedRestaurant.city}
                      {selectedRestaurant.priceCategory
                        ? ` · ${selectedRestaurant.priceCategory}`
                        : ''}
                    </p>

                    <div className="mt-1">
                      {selectedRestaurant.rating !== null ? (
                        <BubbleRating
                          rating={selectedRestaurant.rating}
                          reviewCount={selectedRestaurant.reviewCount ?? undefined}
                          size="sm"
                        />
                      ) : (
                        <span className="text-[11px] font-medium text-[#002B11]/60">
                          {selectedRestaurant.cuisineOrigins.join(', ')}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-1.5 border-t border-black/[0.06] flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#00AA6C]">
                      <Clock className="w-3 h-3" />
                      {getRestaurantOpenStatus(selectedRestaurant).label}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectRestaurant(selectedRestaurant)}
                      className="px-3 py-1.5 rounded-full bg-[#34E0A1] hover:bg-[#29CC90] text-[#002B11] text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      View details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
