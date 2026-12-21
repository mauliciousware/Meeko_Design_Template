"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import styles from "./service-map.module.css";

const binghamton: [number, number] = [42.0986867, -75.9179738];
const radiusMiles = 100;

export function ServiceMap() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current!;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const L = await import("leaflet");
      if (disposed) return;

      const map = L.map(element, {
        center: binghamton, zoom: 7, zoomSnap: 0,
        attributionControl: false, zoomControl: false, keyboard: false,
        dragging: false, touchZoom: false, scrollWheelZoom: false,
        doubleClickZoom: false, boxZoom: false, trackResize: false,
      });
      const area = L.circle(binghamton, {
        radius: radiusMiles * 1609.344, interactive: false,
        color: "#165e79", weight: 2.5, fillColor: "#58b8ff", fillOpacity: 0.15,
      }).addTo(map);

      function fitArea() {
        map.invalidateSize({ pan: false });
        const padding = map.getSize().multiplyBy(0.18);
        map.setView(binghamton, map.getBoundsZoom(area.getBounds(), false, padding), { animate: false });
      }

      fitArea();
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
      }).addTo(map);
      const resize = new ResizeObserver(fitArea);
      resize.observe(element);
      cleanup = () => {
        resize.disconnect();
        map.remove();
      };
    }, { rootMargin: "300px" });
    observer.observe(element);
    return () => {
      disposed = true;
      observer.disconnect();
      cleanup?.();
    };
  }, []);

  return (
    <figure className={styles.map}>
      <a className={styles.frame}
        href={`https://www.google.com/maps/search/?api=1&query=${binghamton.join(",")}`}
        target="_blank" rel="noopener noreferrer"
        aria-label="Open Binghamton, NY in Google Maps (new tab)">
        <div className={styles.tiles} ref={container} aria-hidden="true" />
        <svg className={styles.pin} viewBox="0 0 40 50" aria-hidden="true">
          <path d="M20 48C16 42 2 30 2 20a18 18 0 1 1 36 0c0 10-14 22-18 28Z"
            fill="var(--yellow)" stroke="currentColor" strokeWidth="2" />
          <path d="M22 23a5 4 -20 1 1-3-3.5V9h3c1 4 8 4 6 12-1-3-4-4-6-5Z" fill="currentColor" />
        </svg>
        <span className={styles.label}>Binghamton, NY ↗</span>
      </a>
      <figcaption>
        <strong>{radiusMiles}-mile radius</strong> · Travel time varies by route.
        <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>
      </figcaption>
    </figure>
  );
}
