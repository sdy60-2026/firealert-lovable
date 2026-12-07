import { useEffect, useRef } from 'react';
import type { Map as LeafletMap, LayerGroup } from 'leaflet';
import { scenarios, stations, type ScenarioId } from '@/lib/firealert';

export default function AreaMap({ scenario, selected, timestamp, onSelect, recenter }: { scenario: ScenarioId; selected: number; timestamp: string; onSelect: (id: number) => void; recenter: number }) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;
  useEffect(() => {
    let cancelled = false;
    let resize: ResizeObserver | undefined;
    void import('leaflet').then(L => {
      if (cancelled || !container.current) return;
      const instance = L.map(container.current, { zoomControl: false, scrollWheelZoom: true });
      instance.fitBounds([[35.468, 23.982], [35.499, 24.045]], { padding: [38, 38], maxZoom: 13 });
      map.current = instance;
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap contributors', maxZoom: 19 }).addTo(instance);
      L.control.zoom({ position: 'bottomright', zoomInTitle: 'Μεγέθυνση', zoomOutTitle: 'Σμίκρυνση' }).addTo(instance);
      L.marker([35.499, 24.009], { icon: L.divIcon({ className: 'user-location', html: '<span></span>', iconSize: [26, 26], iconAnchor: [13, 13] }) }).addTo(instance).bindPopup('Η θέση σας · Προσομοίωση');
      layer.current = L.layerGroup().addTo(instance);
      draw();
      resize = new ResizeObserver(() => { instance.invalidateSize(); instance.fitBounds([[35.468, 23.982], [35.499, 24.045]], { padding: [38, 38], maxZoom: 13 }); });
      resize.observe(container.current);
    });
    function draw() {
      void import('leaflet').then(L => {
        if (cancelled || !layer.current) return;
        const s = scenarios[scenario];
        for (const station of stations) {
          const marker = L.marker([station.lat, station.lng], { icon: L.divIcon({ className: `station-marker ${s.tone} ${station.id === selected ? 'selected' : ''}`, html: `<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 19V9m-4 10h8M8 5a6 6 0 0 0 0 8m8-8a6 6 0 0 1 0 8M5 2a10 10 0 0 0 0 14M19 2a10 10 0 0 1 0 14"/><circle cx="12" cy="7" r="2"/></svg></span>`, iconSize: [42, 42], iconAnchor: [21, 21] }) });
          marker.bindPopup(`<div class="sensor-popup"><b>${station.name} · ${station.code}</b><p>Προσομοιωμένα δεδομένα</p><p>${station.description}</p><p>Θερμοκρασία: ${s.temperature}°C</p><p>Υγρασία: ${s.humidity}%</p><p>Καπνός: ${s.smoke ? 'Ανιχνεύτηκε' : 'Δεν ανιχνεύτηκε'}</p><p>Τελευταία μέτρηση: ${timestamp}</p></div>`);
          marker.on('click', () => selectRef.current(station.id));
          marker.addTo(layer.current);
          marker.getElement()?.setAttribute('aria-label', `Αισθητήρας ${station.name}`);
        }
      });
    }
    return () => { cancelled = true; resize?.disconnect(); map.current?.remove(); map.current = null; layer.current = null; };
  }, [scenario, timestamp]);
  useEffect(() => {
    const elements = container.current?.querySelectorAll('.station-marker');
    elements?.forEach((element, index) => element.classList.toggle('selected', stations[index]?.id === selected));
  }, [selected]);
  useEffect(() => { map.current?.fitBounds([[35.468, 23.982], [35.499, 24.045]], { padding: [38, 38], maxZoom: 13 }); }, [recenter]);
  return <div ref={container} className="area-map" aria-label="Χάρτης Χανίων με τρεις προσομοιωμένους αισθητήρες" />;
}
