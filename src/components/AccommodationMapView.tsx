import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  BedDouble,
  Heart,
  List,
  MapPin,
  Star,
  X,
} from 'lucide-react';
import { AccommodationProperty } from '../data/accommodationData';
import { BubbleRating } from './BubbleRating';
import { IllustrativePropertyVisual } from './IllustrativePropertyVisual';

interface AccommodationMapViewProps {
  properties: AccommodationProperty[];
  favouriteIds: Set<string>;
  onToggleFavourite: (id: string) => void;
  onViewPrices: (property: AccommodationProperty) => void;
  onSwitchToList: () => void;
  nightsCount: number;
  guestsLabel: string;
}

export const AccommodationMapView: React.FC<AccommodationMapViewProps> = ({
  properties,
  favouriteIds,
  onToggleFavourite,
  onViewPrices,
  onSwitchToList,
  nightsCount,
  guestsLabel,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(
    properties[0]?.id ?? null
  );
  const [failedPreviewImg, setFailedPreviewImg] = useState<boolean>(false);

  const selectedProperty =
    properties.find((p) => p.id === selectedPropertyId) ?? properties[0] ?? null;

  useEffect(() => {
    setFailedPreviewImg(false);
  }, [selectedProperty?.id]);

  // Ensure selectedPropertyId stays valid when filters narrow the list
  useEffect(() => {
    if (properties.length === 0) {
      setSelectedPropertyId(null);
      return;
    }
    if (!selectedPropertyId || !properties.some((p) => p.id === selectedPropertyId)) {
      setSelectedPropertyId(properties[0].id);
    }
  }, [properties, selectedPropertyId]);

  // Initialize Leaflet map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: [-14.8, 27.8],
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

    // Ensure proper size calculation inside dynamic layout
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

  // Sync markers whenever filtered properties or active selection change
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    if (properties.length === 0) return;

    const bounds = L.latLngBounds([]);

    properties.forEach((property) => {
      const { lat, lng } = property.coordinates;
      const isSelected = selectedProperty?.id === property.id;
      bounds.extend([lat, lng]);

      const markerLabel =
        property.pricePerNight !== null ? `$${property.pricePerNight}` : 'N/A';
      const tooltipRate =
        property.pricePerNight !== null
          ? `$${property.pricePerNight}/night`
          : 'Price unavailable';

      const iconHtml = `
        <div style="
          display:inline-flex;
          align-items:center;
          justify-content:center;
          padding:4px 9px;
          border-radius:9999px;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size:12px;
          font-weight:700;
          line-height:1;
          white-space:nowrap;
          box-shadow:0 4px 12px rgba(0,43,17,0.22);
          border:2px solid ${isSelected ? '#34E0A1' : '#FFFFFF'};
          background:${isSelected ? '#002B11' : '#FFFFFF'};
          color:${isSelected ? '#FFFFFF' : '#002B11'};
          transform:${isSelected ? 'scale(1.12)' : 'scale(1)'};
          transition:transform 150ms ease;
        ">${markerLabel}</div>
      `;

      const icon = L.divIcon({
        html: iconHtml,
        className: 'zambiaway-price-marker',
        iconSize: [54, 28],
        iconAnchor: [27, 14],
      });

      const marker = L.marker([lat, lng], {
        icon,
        zIndexOffset: isSelected ? 1000 : 10,
      });

      marker.on('click', () => {
        setSelectedPropertyId(property.id);
        map.panTo([lat, lng], { animate: true });
      });

      marker.bindTooltip(
        `<div style="font-weight:700;color:#002B11;">${property.name}</div><div style="font-size:11px;color:#444;">${tooltipRate} · ${property.city}</div>`,
        { direction: 'top', offset: [0, -10] }
      );

      marker.addTo(layer);
    });

    if (properties.length === 1) {
      map.setView(
        [properties[0].coordinates.lat, properties[0].coordinates.lng],
        12,
        { animate: true }
      );
    } else if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [44, 44], maxZoom: 12 });
    }
  }, [properties]);

  // Update active pin visual styling without resetting zoom when clicking pins/cards
  useEffect(() => {
    const layer = markersLayerRef.current;
    if (!layer) return;
    layer.clearLayers();

    properties.forEach((property) => {
      const { lat, lng } = property.coordinates;
      const isSelected = selectedProperty?.id === property.id;

      const markerLabel =
        property.pricePerNight !== null ? `$${property.pricePerNight}` : 'N/A';
      const tooltipRate =
        property.pricePerNight !== null
          ? `$${property.pricePerNight}/night`
          : 'Price unavailable';

      const iconHtml = `
        <div style="
          display:inline-flex;
          align-items:center;
          justify-content:center;
          padding:4px 9px;
          border-radius:9999px;
          font-family:'DM Sans',system-ui,sans-serif;
          font-size:12px;
          font-weight:700;
          line-height:1;
          white-space:nowrap;
          box-shadow:0 4px 12px rgba(0,43,17,0.22);
          border:2px solid ${isSelected ? '#34E0A1' : '#FFFFFF'};
          background:${isSelected ? '#002B11' : '#FFFFFF'};
          color:${isSelected ? '#FFFFFF' : '#002B11'};
          transform:${isSelected ? 'scale(1.12)' : 'scale(1)'};
        ">${markerLabel}</div>
      `;

      const icon = L.divIcon({
        html: iconHtml,
        className: 'zambiaway-price-marker',
        iconSize: [54, 28],
        iconAnchor: [27, 14],
      });

      const marker = L.marker([lat, lng], {
        icon,
        zIndexOffset: isSelected ? 1000 : 10,
      });

      marker.on('click', () => {
        setSelectedPropertyId(property.id);
        mapInstanceRef.current?.panTo([lat, lng], { animate: true });
      });

      marker.bindTooltip(
        `<div style="font-weight:700;color:#002B11;">${property.name}</div><div style="font-size:11px;color:#444;">${tooltipRate} · ${property.city}</div>`,
        { direction: 'top', offset: [0, -10] }
      );

      marker.addTo(layer);
    });
  }, [selectedProperty?.id, properties]);

  const handleFocusPropertyFromList = (property: AccommodationProperty) => {
    setSelectedPropertyId(property.id);
    const map = mapInstanceRef.current;
    if (map) {
      map.setView(
        [property.coordinates.lat, property.coordinates.lng],
        Math.max(map.getZoom(), 11),
        { animate: true }
      );
    }
  };

  return (
    <div className="rounded-2xl border border-black/[0.1] bg-white overflow-hidden shadow-sm">
      {/* Top Map Header */}
      <div className="px-4 sm:px-5 py-3 bg-[#F6F8F6] border-b border-black/[0.08] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#002B11]">
          <MapPin className="w-4 h-4 text-[#00AA6C] shrink-0" />
          <span className="tabular-nums">
            Showing {properties.length}{' '}
            {properties.length === 1 ? 'accommodation' : 'accommodations'} across
            Zambia
          </span>
          <span className="hidden sm:inline text-[#002B11]/55 font-normal">
            · {nightsCount} {nightsCount === 1 ? 'night' : 'nights'} · {guestsLabel}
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

      {/* Split Layout: Left Property List + Right Interactive Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[540px]">
        {/* Left List Column (Desktop) */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-black/[0.08] max-h-[280px] lg:max-h-[600px] overflow-y-auto thin-scrollbar divide-y divide-black/[0.06]">
          {properties.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#002B11]/65">
              No accommodations match the active filters.
            </div>
          ) : (
            properties.map((property, idx) => {
              const isSelected = selectedProperty?.id === property.id;
              return (
                <button
                  key={`${property.id}-${property.rank}`}
                  type="button"
                  onClick={() => handleFocusPropertyFromList(property)}
                  className={`w-full text-left p-3.5 flex items-start gap-3 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#EDF8F3]' : 'hover:bg-[#F7F9F7]'
                  }`}
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#E9EFEA] shrink-0 flex items-center justify-center">
                    {property.images[0] ? (
                      <img
                        src={property.images[0]}
                        alt={property.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <IllustrativePropertyVisual
                        name={property.name}
                        city={property.city}
                        subtypeLabel={property.accommodationSubtypeLabel ?? property.propertyType}
                        starClass={property.starClass}
                        seed={property.id}
                        compact
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-display font-bold text-[#002B11] line-clamp-1">
                      {idx + 1}. {property.name}
                    </p>
                    <p className="text-[11px] text-[#002B11]/65 mt-0.5 line-clamp-1">
                      {property.city}
                      {property.starClass !== null ? ` · ${property.starClass} Star` : ''}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[#00AA6C] tabular-nums">
                        {property.reviewCount > 0
                          ? `${property.rating.toFixed(1)} (${property.reviewCount.toLocaleString()})`
                          : 'Not yet rated'}
                      </span>
                      <span className="text-xs font-extrabold text-[#002B11] tabular-nums">
                        {property.pricePerNight !== null ? (
                          <>
                            ${property.pricePerNight}
                            <span className="font-normal text-[#002B11]/60">/nt</span>
                          </>
                        ) : (
                          'Price N/A'
                        )}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Interactive Leaflet Map + Selected Property Card */}
        <div className="lg:col-span-8 relative min-h-[420px] lg:min-h-[600px] bg-[#E8EFE9]">
          <div
            ref={mapContainerRef}
            className="w-full h-full min-h-[420px] lg:min-h-[600px] z-10"
            aria-label="Interactive map of Zambia accommodations"
          />

          {selectedProperty && (
            <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-auto sm:w-[370px] z-20 bg-white rounded-2xl border border-black/10 shadow-xl overflow-hidden">
              <div className="flex items-stretch">
                <div className="relative w-28 sm:w-32 shrink-0 bg-[#E9EFEA]">
                  {selectedProperty.images[0] && !failedPreviewImg ? (
                    <img
                      src={selectedProperty.images[0]}
                      alt={selectedProperty.name}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedPreviewImg(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <IllustrativePropertyVisual
                      name={selectedProperty.name}
                      city={selectedProperty.city}
                      subtypeLabel={
                        selectedProperty.accommodationSubtypeLabel ??
                        selectedProperty.propertyType
                      }
                      starClass={selectedProperty.starClass}
                      seed={selectedProperty.id}
                      compact
                    />
                  )}
                </div>

                <div className="p-3 flex-1 min-w-0 flex flex-col justify-between gap-1.5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-display font-bold text-[#002B11] leading-snug line-clamp-1">
                        {selectedProperty.name}
                      </h4>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleFavourite(selectedProperty.id)}
                          aria-label={
                            favouriteIds.has(selectedProperty.id)
                              ? `Remove ${selectedProperty.name} from favourites`
                              : `Save ${selectedProperty.name} to favourites`
                          }
                          className="p-1 rounded-full hover:bg-[#F2F2F2] text-[#002B11] cursor-pointer"
                        >
                          <Heart
                            className="w-3.5 h-3.5"
                            fill={
                              favouriteIds.has(selectedProperty.id)
                                ? '#00AA6C'
                                : 'none'
                            }
                            color={
                              favouriteIds.has(selectedProperty.id)
                                ? '#00AA6C'
                                : '#002B11'
                            }
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedPropertyId(null)}
                          aria-label="Close map property preview"
                          className="p-1 rounded-full hover:bg-[#F2F2F2] text-[#002B11]/60 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-[11px] text-[#002B11]/65 line-clamp-1 mt-0.5">
                      {selectedProperty.city}, Zambia
                      {selectedProperty.starClass !== null && (
                        <>
                          {' '}
                          ·{' '}
                          <span className="inline-flex items-center gap-0.5 font-semibold text-[#002B11]">
                            <Star className="w-3 h-3 text-amber-500 fill-amber-500 inline" />
                            {selectedProperty.starClass} Star
                          </span>
                        </>
                      )}
                    </p>

                    <div className="mt-1">
                      {selectedProperty.reviewCount > 0 ? (
                        <BubbleRating
                          rating={selectedProperty.rating}
                          reviewCount={selectedProperty.reviewCount}
                          size="sm"
                        />
                      ) : (
                        <span className="inline-block text-[11px] font-bold text-[#00AA6C]">
                          New listing – Not yet rated
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-1.5 border-t border-black/[0.06] flex items-center justify-between gap-2">
                    <div>
                      {selectedProperty.pricePerNight !== null ? (
                        <>
                          <span className="text-sm font-extrabold text-[#002B11] tabular-nums">
                            ${selectedProperty.pricePerNight}
                          </span>
                          <span className="text-[11px] text-[#002B11]/60"> / night</span>
                        </>
                      ) : (
                        <span className="text-xs font-bold text-[#002B11]/75">
                          Price unavailable
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onViewPrices(selectedProperty)}
                      className="px-3 py-1.5 rounded-full bg-[#34E0A1] hover:bg-[#29CC90] text-[#002B11] text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      {selectedProperty.pricePerNight !== null ? 'View prices' : 'View details'}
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
