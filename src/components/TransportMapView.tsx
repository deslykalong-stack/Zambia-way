import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CheckCircle2, Heart, List, MapPin, Navigation, X } from 'lucide-react';
import { TransportProviderRecord } from '../data/transportData';
import { BubbleRating } from './BubbleRating';
import { IllustrativeTransportVisual } from './IllustrativeTransportVisual';

interface TransportMapViewProps {
  providers: TransportProviderRecord[];
  favouriteIds: Set<string>;
  onToggleFavourite: (id: string) => void;
  onSelectProvider: (provider: TransportProviderRecord) => void;
  onSwitchToList: () => void;
}

export const TransportMapView: React.FC<TransportMapViewProps> = ({
  providers,
  favouriteIds,
  onToggleFavourite,
  onSelectProvider,
  onSwitchToList,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(
    providers[0]?.id ?? null
  );
  const [failedPreviewImg, setFailedPreviewImg] = useState<boolean>(false);

  const selectedProvider =
    providers.find((p) => p.id === selectedId) ?? providers[0] ?? null;

  useEffect(() => {
    setFailedPreviewImg(false);
  }, [selectedProvider?.id]);

  useEffect(() => {
    if (providers.length === 0) {
      setSelectedId(null);
      return;
    }
    if (!selectedId || !providers.some((p) => p.id === selectedId)) {
      setSelectedId(providers[0].id);
    }
  }, [providers, selectedId]);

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
    if (providers.length === 0) return;

    const bounds = L.latLngBounds([]);

    providers.forEach((provider, idx) => {
      const { lat, lng } = provider.coordinates;
      const isSelected = selectedProvider?.id === provider.id;
      bounds.extend([lat, lng]);

      const markerLabel =
        provider.priceAmount !== null
          ? `$${provider.priceAmount}`
          : `#${idx + 1}`;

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
        className: 'zambiaway-transport-marker',
        iconSize: [48, 28],
        iconAnchor: [24, 14],
      });

      const marker = L.marker([lat, lng], {
        icon,
        zIndexOffset: isSelected ? 1000 : 10,
      });

      marker.on('click', () => {
        setSelectedId(provider.id);
        map.panTo([lat, lng], { animate: true });
      });

      const safeName = provider.name.replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const safeCategory = provider.primaryCategoryLabel.replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const safeLocation = provider.locationLabel.replace(/</g, '&lt;').replace(/>/g, '&gt;');

      marker.bindTooltip(
        `<div style="font-weight:700;color:#002B11;">${safeName}</div><div style="font-size:11px;color:#444;">${safeCategory} · ${safeLocation}</div>`,
        { direction: 'top', offset: [0, -10] }
      );

      marker.addTo(layer);
    });

    if (providers.length === 1) {
      map.setView(
        [providers[0].coordinates.lat, providers[0].coordinates.lng],
        12,
        { animate: true }
      );
    } else if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [44, 44], maxZoom: 12 });
    }
  }, [providers]);

  useEffect(() => {
    const layer = markersLayerRef.current;
    if (!layer) return;
    layer.clearLayers();

    providers.forEach((provider, idx) => {
      const { lat, lng } = provider.coordinates;
      const isSelected = selectedProvider?.id === provider.id;

      const markerLabel =
        provider.priceAmount !== null
          ? `$${provider.priceAmount}`
          : `#${idx + 1}`;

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
        className: 'zambiaway-transport-marker',
        iconSize: [48, 28],
        iconAnchor: [24, 14],
      });

      const marker = L.marker([lat, lng], {
        icon,
        zIndexOffset: isSelected ? 1000 : 10,
      });

      marker.on('click', () => {
        setSelectedId(provider.id);
        mapInstanceRef.current?.panTo([lat, lng], { animate: true });
      });

      const safeName = provider.name.replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const safeCategory = provider.primaryCategoryLabel.replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const safeLocation = provider.locationLabel.replace(/</g, '&lt;').replace(/>/g, '&gt;');

      marker.bindTooltip(
        `<div style="font-weight:700;color:#002B11;">${safeName}</div><div style="font-size:11px;color:#444;">${safeCategory} · ${safeLocation}</div>`,
        { direction: 'top', offset: [0, -10] }
      );

      marker.addTo(layer);
    });
  }, [selectedProvider?.id, providers]);

  const handleFocusFromList = (provider: TransportProviderRecord) => {
    setSelectedId(provider.id);
    const map = mapInstanceRef.current;
    if (map) {
      map.setView(
        [provider.coordinates.lat, provider.coordinates.lng],
        Math.max(map.getZoom(), 11),
        { animate: true }
      );
    }
  };

  return (
    <div className="rounded-2xl border border-black/[0.1] bg-white overflow-hidden shadow-sm">
      <div className="px-4 sm:px-5 py-3 bg-[#F6F8F6] border-b border-black/[0.08] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#002B11]">
          <Navigation className="w-4 h-4 text-[#00AA6C] shrink-0" />
          <span className="tabular-nums">
            Showing {providers.length}{' '}
            {providers.length === 1 ? 'transport provider' : 'transport providers'} by operating hub
          </span>
        </div>

        <button
          type="button"
          onClick={onSwitchToList}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#002B11] hover:bg-[#003D18] text-white text-xs font-bold transition-colors cursor-pointer"
        >
          <List className="w-3.5 h-3.5 text-[#34E0A1]" />
          <span>Back to Grid/List</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[540px]">
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-black/[0.08] max-h-[280px] lg:max-h-[600px] overflow-y-auto thin-scrollbar divide-y divide-black/[0.06]">
          {providers.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#002B11]/65">
              No transport providers match the active filters.
            </div>
          ) : (
            providers.map((provider) => {
              const isSelected = selectedProvider?.id === provider.id;
              return (
                <button
                  key={provider.id}
                  type="button"
                  onClick={() => handleFocusFromList(provider)}
                  className={`w-full text-left p-3.5 flex items-start gap-3 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#EDF8F3]' : 'hover:bg-[#F7F9F7]'
                  }`}
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#E9EFEA] shrink-0">
                    {provider.imageUrl ? (
                      <img
                        src={provider.imageUrl}
                        alt={provider.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <IllustrativeTransportVisual
                        name={provider.name}
                        locationLabel={provider.locationLabel}
                        categoryLabel={provider.primaryCategoryLabel}
                        vehicleKind={provider.visualVehicleKind}
                        seed={provider.id}
                        compact
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-display font-bold text-[#002B11] line-clamp-1">
                      {provider.name}
                    </p>
                    <p className="text-[11px] text-[#00AA6C] font-semibold mt-0.5 line-clamp-1">
                      {provider.primaryCategoryLabel}
                    </p>
                    <p className="text-[11px] text-[#002B11]/65 mt-0.5 line-clamp-1">
                      {provider.locationLabel}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      {provider.rating !== null && provider.reviewCount !== null ? (
                        <span className="text-[11px] font-semibold text-[#00AA6C] tabular-nums">
                          {provider.rating.toFixed(1)} ({provider.reviewCount})
                        </span>
                      ) : (
                        <span className="text-[11px] text-[#002B11]/50">
                          {provider.isVerified ? 'Verified provider' : 'Directory listing'}
                        </span>
                      )}
                      {provider.priceAmount !== null && (
                        <span className="text-xs font-extrabold text-[#002B11] tabular-nums">
                          ${provider.priceAmount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="lg:col-span-8 relative min-h-[420px] lg:min-h-[600px] bg-[#E8EFE9]">
          <div
            ref={mapContainerRef}
            className="w-full h-full min-h-[420px] lg:min-h-[600px] z-10"
            aria-label="Interactive map of Zambia transport hubs and providers"
          />

          {selectedProvider && (
            <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-auto sm:w-[390px] z-20 bg-white rounded-2xl border border-black/10 shadow-xl overflow-hidden">
              <div className="flex items-stretch">
                <div className="relative w-28 sm:w-32 shrink-0 bg-[#E9EFEA]">
                  {selectedProvider.imageUrl && !failedPreviewImg ? (
                    <img
                      src={selectedProvider.imageUrl}
                      alt={selectedProvider.name}
                      onError={() => setFailedPreviewImg(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <IllustrativeTransportVisual
                      name={selectedProvider.name}
                      locationLabel={selectedProvider.locationLabel}
                      categoryLabel={selectedProvider.primaryCategoryLabel}
                      vehicleKind={selectedProvider.visualVehicleKind}
                      seed={selectedProvider.id}
                      compact
                    />
                  )}
                </div>

                <div className="p-3 flex-1 min-w-0 flex flex-col justify-between gap-1.5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-display font-bold text-[#002B11] leading-snug line-clamp-1">
                        {selectedProvider.name}
                      </h4>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleFavourite(selectedProvider.id)}
                          aria-label={
                            favouriteIds.has(selectedProvider.id)
                              ? `Remove ${selectedProvider.name} from favourites`
                              : `Save ${selectedProvider.name} to favourites`
                          }
                          className="p-1 rounded-full hover:bg-[#F2F2F2] text-[#002B11] cursor-pointer"
                        >
                          <Heart
                            className="w-3.5 h-3.5"
                            fill={
                              favouriteIds.has(selectedProvider.id)
                                ? '#00AA6C'
                                : 'none'
                            }
                            color={
                              favouriteIds.has(selectedProvider.id)
                                ? '#00AA6C'
                                : '#002B11'
                            }
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedId(null)}
                          aria-label="Close map provider preview"
                          className="p-1 rounded-full hover:bg-[#F2F2F2] text-[#002B11]/60 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-[11px] font-semibold text-[#00AA6C] line-clamp-1">
                      {selectedProvider.primaryCategoryLabel}
                      {selectedProvider.isVerified && (
                        <span className="inline-flex items-center gap-0.5 ml-1.5 text-[#002B11]">
                          <CheckCircle2 className="w-3 h-3 text-[#00AA6C]" />
                          Verified
                        </span>
                      )}
                    </p>

                    <p className="text-[11px] text-[#002B11]/65 line-clamp-1 mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#00AA6C] shrink-0" />
                      <span className="truncate">{selectedProvider.coordinates.hubLabel}</span>
                    </p>

                    {selectedProvider.rating !== null &&
                      selectedProvider.reviewCount !== null && (
                        <div className="mt-1">
                          <BubbleRating
                            rating={selectedProvider.rating}
                            reviewCount={selectedProvider.reviewCount}
                            size="sm"
                          />
                        </div>
                      )}
                  </div>

                  <div className="pt-1.5 border-t border-black/[0.06] flex items-center justify-between gap-2">
                    <div>
                      {selectedProvider.priceAmount !== null &&
                      selectedProvider.priceUnitLabel ? (
                        <>
                          <span className="text-sm font-extrabold text-[#002B11] tabular-nums">
                            ${selectedProvider.priceAmount}
                          </span>
                          <span className="text-[11px] text-[#002B11]/60">
                            {' '}
                            / {selectedProvider.priceUnitLabel}
                          </span>
                        </>
                      ) : (
                        <span className="text-[11px] text-[#002B11]/60">
                          {selectedProvider.locationLabel}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProvider(selectedProvider)}
                      className="px-3 py-1.5 rounded-full bg-[#34E0A1] hover:bg-[#29CC90] text-[#002B11] text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      View Details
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
