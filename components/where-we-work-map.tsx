"use client";

import { useEffect, useRef } from "react";
import type { WorkLocation } from "../data/where-we-work";

const MAPS_API_SRC =
  `https://maps.googleapis.com/maps/api/js?v=3.exp&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=geometry,drawing,places`;
const MAPS_SCRIPT_ID = "google-maps-js";

let mapsLoader: Promise<void> | null = null;

function loadGoogleMapsScript() {
  if (typeof window === "undefined") return Promise.resolve();
  if ((window as any).google?.maps) return Promise.resolve();

  if (mapsLoader) return mapsLoader;

  mapsLoader = new Promise<void>((resolve, reject) => {
    const existing = document.getElementById(MAPS_SCRIPT_ID) as
      | HTMLScriptElement
      | null;

    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("Failed to load Google Maps")),
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.id = MAPS_SCRIPT_ID;
    script.src = MAPS_API_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Google Maps"));
    document.head.appendChild(script);
  });

  return mapsLoader;
}

export function WhereWeWorkMap({
  locations,
  className,
}: {
  locations: WorkLocation[];
  className?: string;
}) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<any>(null);
  const dataLayerRef = useRef<any>(null);
  const dataListenersRef = useRef<any[]>([]);
  const infoWindowRef = useRef<any>(null);

  useEffect(() => {
    let isActive = true;

    const initMap = async () => {
      await loadGoogleMapsScript();
      if (!isActive || !mapRef.current) return;

      const googleMaps = (window as any).google?.maps;
      if (!googleMaps) return;

      if (!mapInstanceRef.current) {
        const fallbackCenter = locations[0]?.coordinates ?? {
          lat: 13.1,
          lng: 44.7,
        };

        mapInstanceRef.current = new googleMaps.Map(mapRef.current, {
          center: fallbackCenter,
          zoom: 6,
          gestureHandling: "cooperative",
          mapTypeControl: false,
          fullscreenControl: false,
          streetViewControl: false,
        });
      }

      dataListenersRef.current.forEach((listener) => listener.remove());
      dataListenersRef.current = [];

      infoWindowRef.current?.close();

      if (dataLayerRef.current) {
        dataLayerRef.current.forEach((feature: any) =>
          dataLayerRef.current.remove(feature)
        );
      }

      const bounds = new googleMaps.LatLngBounds();
      const rootStyles = getComputedStyle(document.documentElement);
      const primary =
        rootStyles.getPropertyValue("--color-primary").trim() || "#17a3dd";
      const secondary =
        rootStyles.getPropertyValue("--color-secondary").trim() || "#3a656e";
      const text = rootStyles.getPropertyValue("--color-text").trim() || secondary;
      const muted = rootStyles.getPropertyValue("--color-muted").trim() || text;
      const infoWindow =
        infoWindowRef.current ?? new googleMaps.InfoWindow();
      infoWindowRef.current = infoWindow;
      const dataLayer =
        dataLayerRef.current ?? new googleMaps.Data({ map: mapInstanceRef.current });
      dataLayerRef.current = dataLayer;
      dataLayer.setMap(mapInstanceRef.current);

      const extendBounds = (coords: any) => {
        if (!coords) return;
        if (typeof coords[0] === "number") {
          const [lng, lat] = coords;
          if (typeof lat === "number" && typeof lng === "number") {
            bounds.extend({ lat, lng });
          }
          return;
        }
        coords.forEach(extendBounds);
      };

      locations.forEach((location, index) => {
        if (!location.boundary) {
          bounds.extend(location.coordinates);
          return;
        }

        const fill = location.color || (index % 2 === 0 ? primary : secondary);
        const stroke = location.color || (index % 2 === 0 ? secondary : primary);
        const feature = {
          type: "Feature",
          properties: {
            id: location.id,
            name: location.name,
            description: location.description,
            fill,
            stroke,
          },
          geometry: location.boundary,
        };

        const added = dataLayer.addGeoJson(feature, { idPropertyName: "id" });
        added.forEach((f: any) => {
          f.setProperty("name", location.name);
          f.setProperty("description", location.description);
          f.setProperty("fill", fill);
          f.setProperty("stroke", stroke);
        });

        extendBounds(location.boundary.coordinates);
      });

      dataLayer.setStyle((feature: any) => {
        const fill = feature.getProperty("fill") || primary;
        const stroke = feature.getProperty("stroke") || secondary;
        const isHover = Boolean(feature.getProperty("hover"));
        return {
          fillColor: fill,
          fillOpacity: isHover ? 0.4 : 0.25,
          strokeColor: stroke,
          strokeOpacity: 0.9,
          strokeWeight: isHover ? 2.4 : 1.8,
        };
      });

      const clickListener = dataLayer.addListener("click", (event: any) => {
        const name = event.feature?.getProperty("name") ?? "";
        const description = event.feature?.getProperty("description") ?? "";
        const infoContent = `<div dir="auto" style="min-width:180px;padding:6px 8px;font-size:13px;line-height:1.45;color:${text};"><div style="font-weight:700;margin-bottom:4px;">${name}</div><div style="font-size:12px;color:${muted};">${description}</div></div>`;
        infoWindow.setContent(infoContent);
        infoWindow.setPosition(event.latLng);
        infoWindow.open({ map: mapInstanceRef.current });
      });

      const overListener = dataLayer.addListener("mouseover", (event: any) => {
        event.feature?.setProperty("hover", true);
      });

      const outListener = dataLayer.addListener("mouseout", (event: any) => {
        event.feature?.setProperty("hover", false);
      });

      dataListenersRef.current.push(clickListener, overListener, outListener);

      if (!bounds.isEmpty()) {
        mapInstanceRef.current.fitBounds(bounds);
      } else if (locations[0]) {
        mapInstanceRef.current.setCenter(locations[0].coordinates);
        mapInstanceRef.current.setZoom(6);
      }
    };

    void initMap();

    return () => {
      isActive = false;
      dataListenersRef.current.forEach((listener) => listener.remove());
      dataListenersRef.current = [];
      if (dataLayerRef.current) {
        dataLayerRef.current.forEach((feature: any) =>
          dataLayerRef.current.remove(feature)
        );
      }
    };
  }, [locations]);

  return (
    <div
      ref={mapRef}
      className={className ?? "h-[420px] w-full"}
      aria-label="Map"
    />
  );
}
