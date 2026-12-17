import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
// @ts-ignore Leaflet 1.x does not ship declarations.
import L from "leaflet";

type RecordGPS = { id: string; prenom: string; nom: string; quartier: string; district?: string; secteur: string; coordGps: string; statut: string };
type District = { nom: string; secteurs: string[] };
type Agent = { id: string; prenom: string; nom: string; role: string };
const getCoords = (input: string): [number, number] | null => {
  const decimal = input?.trim().match(/^([+-]?\d+(?:\.\d+)?)\s*,\s*([+-]?\d+(?:\.\d+)?)$/);
  const cardinal = input?.trim().match(/^(\d+(?:\.\d+)?)°?\s*([NS])\s*,\s*(\d+(?:\.\d+)?)°?\s*([EW])$/i);
  const lat = decimal ? Number(decimal[1]) : cardinal ? Number(cardinal[1]) * (/s/i.test(cardinal[2]) ? -1 : 1) : NaN;
  const lng = decimal ? Number(decimal[2]) : cardinal ? Number(cardinal[3]) * (/w/i.test(cardinal[4]) ? -1 : 1) : NaN;
  return Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && (lat !== 0 || lng !== 0) ? [lat, lng] : null;
};
const clean = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function LeafletCommune({ commune, center, districts, records, agents, currentId, online }: {
  commune: string; center: { lat: number; lng: number; zoom?: number }; districts: District[];
  records: RecordGPS[]; agents: Agent[]; currentId: string; online: boolean;
}) {
  const node = useRef<HTMLDivElement>(null);
  const map = useRef<ReturnType<typeof L.map> | null>(null);
  const layer = useRef<ReturnType<typeof L.layerGroup> | null>(null);
  const markers = useRef(new Map<string, () => void>());
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("");
  const [sector, setSector] = useState("");
  const [tileError, setTileError] = useState(false);
  const locality = (r: RecordGPS) => r.district || r.quartier;
  const places = [...new Set([...districts.map(d => d.nom), ...records.map(locality)].filter(Boolean))].sort((a, b) => a.localeCompare(b, "fr"));
  const sectors = [...new Set([...districts.filter(d => d.nom === district).flatMap(d => d.secteurs), ...records.filter(r => locality(r) === district).map(r => r.secteur)].filter(Boolean))].sort((a, b) => a.localeCompare(b, "fr"));
  const { lat, lng, zoom = 13 } = center;

  useEffect(() => {
    if (!node.current) return;
    const m = L.map(node.current, { scrollWheelZoom: false }).setView([lat, lng], zoom);
    const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' });
    tiles.on("tileerror", () => setTileError(true));
    tiles.addTo(m);
    map.current = m;
    layer.current = L.layerGroup().addTo(m);
    const observer = new ResizeObserver(() => m.invalidateSize());
    observer.observe(node.current);
    return () => { observer.disconnect(); m.remove(); layer.current = null; map.current = null; };
  }, [lat, lng, zoom]);

  const rows = records.filter(r => (!district || locality(r) === district) && (!sector || r.secteur === sector) &&
    clean(`${r.prenom} ${r.nom} ${r.id} ${locality(r)} ${r.secteur}`).includes(clean(query.trim())));
  const displayed = rows.map(record => ({ record, coords: getCoords(record.coordGps) }));
  const geoCount = displayed.filter(row => row.coords).length;

  useEffect(() => {
    const m = map.current, group = layer.current;
    if (!m || !group) return;
    group.clearLayers();
    markers.current.clear();
    const coordsList: [number, number][] = [];
    displayed.forEach(({ record: r, coords }) => {
      if (!coords) return;
      coordsList.push(coords);
      const title = `${r.prenom} ${r.nom}`;
      const color = r.statut === "Payé" ? "#08774f" : r.statut === "Arriéré" ? "#b91c1c" : "#875c00";
      const icon = L.divIcon({ className: "", iconSize: [18, 18], iconAnchor: [9, 9], html: `<span style="display:block;width:18px;height:18px;border:2px solid white;border-radius:100%;background:${color};box-shadow:0 1px 5px #0008"></span>` });
      const marker = L.marker(coords, { icon, title, alt: title }).addTo(group);
      const popup = document.createElement("div");
      popup.textContent = [title, locality(r), r.secteur, r.statut].filter(Boolean).join(" · ");
      marker.bindPopup(popup);
      const tooltip = document.createElement("span");
      tooltip.textContent = [locality(r), r.secteur].filter(Boolean).join(" · ") || title;
      marker.bindTooltip(tooltip);
      markers.current.set(r.id, () => { m.setView(coords, Math.max(m.getZoom(), 16), { animate: false }); marker.openPopup(); });
    });
    if (coordsList.length) m.fitBounds(L.latLngBounds(coordsList), { maxZoom: 15, padding: [24, 24], animate: false });
    else m.setView([lat, lng], zoom, { animate: false });
  }, [records, district, sector, query, lat, lng, zoom]);

  const control = "min-h-11 w-full rounded-sm border border-border bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-primary";
  return <div className="space-y-4">
    <div><h2 className="text-lg font-semibold">{commune}</h2><p className="text-sm text-muted-foreground">Quartiers, districts et secteurs du registre communal. Seuls les dossiers avec des coordonnées renseignées sont placés sur la carte.</p></div>
    <div className="grid gap-3 sm:grid-cols-3">
      <label className="space-y-1 text-sm">Chercher un contribuable<input className={control} value={query} onChange={e => setQuery(e.target.value)} /></label>
      <label className="space-y-1 text-sm">Quartier ou district<select className={control} value={district} onChange={e => { setDistrict(e.target.value); setSector(""); }}><option value="">Tous</option>{places.map(p => <option key={p}>{p}</option>)}</select></label>
      <label className="space-y-1 text-sm">Secteur<select className={control} value={sector} disabled={!district || !sectors.length} onChange={e => setSector(e.target.value)}><option value="">Tous</option>{sectors.map(s => <option key={s}>{s}</option>)}</select></label>
    </div>
    <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <section className="min-w-0 space-y-2">
        <div ref={node} aria-label={`Carte Leaflet de ${commune}`} className="relative isolate z-0 h-[55vh] min-h-80 rounded-sm border border-border bg-slate-100" />
        {tileError && <p role="status" className="text-sm text-muted-foreground">Certaines tuiles du fond de carte sont indisponibles. Les repères et la liste restent accessibles.</p>}
        <p className="text-sm text-muted-foreground" aria-live="polite">{geoCount} sur {rows.length} dossiers filtrés sont géolocalisés · Vert : payé · Rouge : arriéré · Ocre : autre statut.</p>
        <ul className="max-h-56 divide-y divide-border overflow-y-auto">{displayed.map(({ record: r, coords }) => <li key={r.id} className="text-sm">
          {coords ? <button className="min-h-11 w-full px-2 text-left hover:bg-secondary focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary" onClick={() => markers.current.get(r.id)?.()}>{r.prenom} {r.nom} · {[locality(r), r.secteur].filter(Boolean).join(" · ")}</button>
            : <p className="px-2 py-3">{r.prenom} {r.nom} · {locality(r)} · Sans coordonnées GPS</p>}
        </li>)}</ul>
      </section>
      <section className="space-y-2 rounded-sm border border-border bg-card p-4">
        <h3 className="font-semibold">Agents communaux</h3>
        <p className="text-sm text-muted-foreground">Présence de ce navigateur uniquement. Les autres connexions et les positions GPS des agents ne sont pas disponibles.</p>
        {agents.length ? <ul className="divide-y divide-border">{agents.map(agent => {
          const active = agent.id === currentId && online;
          return <li key={agent.id} className="flex items-start gap-2 py-2 text-sm">
            <span aria-hidden="true" className={`mt-1.5 size-2.5 shrink-0 rounded-full ${active ? "bg-emerald-700" : "bg-red-700"}`} />
            <div>{agent.prenom} {agent.nom}<p className="text-muted-foreground">{active ? "En ligne ici" : agent.id === currentId ? "Hors ligne" : "Présence non visible"}</p></div>
          </li>;
        })}</ul> : <p className="text-sm text-muted-foreground">Aucun agent enregistré.</p>}
      </section>
    </div>
  </div>;
}
