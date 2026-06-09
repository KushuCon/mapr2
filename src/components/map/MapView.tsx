// // import { useEffect } from "react";
// // import { MapContainer, TileLayer, useMapEvents, useMap } from "react-leaflet";
// // import L from "leaflet";
// // import "leaflet/dist/leaflet.css";
// // import "leaflet.markercluster/dist/MarkerCluster.css";
// // import "leaflet.markercluster/dist/MarkerCluster.Default.css";
// // import "leaflet.markercluster";
// // import type { Memory } from "@/lib/api";

// // delete (L.Icon.Default.prototype as any)._getIconUrl;
// // L.Icon.Default.mergeOptions({
// //   iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
// //   iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
// //   shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
// // });

// // const goldPin = L.divIcon({
// //   className: "",
// //   html: `<span style="display:block;width:16px;height:16px;border-radius:50%;background:#f0a500;box-shadow:0 0 10px 4px rgba(240,165,0,0.55);border:2.5px solid rgba(255,255,255,0.6)"></span>`,
// //   iconSize: [16, 16],
// //   iconAnchor: [8, 8],
// // });

// // function ClickHandler({ onTap }: { onTap: (lat: number, lng: number) => void }) {
// //   useMapEvents({ click: (e) => onTap(e.latlng.lat, e.latlng.lng) });
// //   return null;
// // }

// // function FlyTo({ lat, lng }: { lat: number; lng: number }) {
// //   const map = useMap();
// //   useEffect(() => {
// //     map.flyTo([lat, lng], 15, { duration: 1.6 });
// //   }, [lat, lng, map]);
// //   return null;
// // }

// // function ClusterLayer({
// //   memories,
// //   onPinClick,
// //   isDark,
// // }: {
// //   memories: Memory[];
// //   onPinClick: (m: Memory) => void;
// //   isDark: boolean;
// // }) {
// //   const map = useMap();

// //   useEffect(() => {
// //     const cluster = (L as any).markerClusterGroup({
// //       maxClusterRadius: 48,
// //       spiderfyOnMaxZoom: true,
// //       showCoverageOnHover: false,
// //       zoomToBoundsOnClick: true,
// //       iconCreateFunction: (c: any) => {
// //         const count = c.getChildCount();
// //         const clusterBg = isDark ? "rgba(240,165,0,0.15)" : "rgba(240,165,0,0.10)";
// //         const clusterBorder = isDark ? "rgba(240,165,0,0.8)" : "rgba(120,74,0,0.55)";
// //         const clusterText = isDark ? "#f0a500" : "#6d4300";
// //         const clusterShadow = isDark ? "0 0 16px 4px rgba(240,165,0,0.35)" : "0 0 16px 4px rgba(240,165,0,0.18)";
// //         return L.divIcon({
// //           className: "",
// //           html: `<div style="
// //             width:36px;height:36px;border-radius:50%;
// //             background:${clusterBg};
// //             border:2px solid ${clusterBorder};
// //             display:flex;align-items:center;justify-content:center;
// //             font-size:13px;font-weight:700;color:${clusterText};
// //             box-shadow:${clusterShadow};
// //             backdrop-filter:blur(6px);
// //           ">${count}</div>`,
// //           iconSize: [36, 36],
// //           iconAnchor: [18, 18],
// //         });
// //       },
// //     });

// //     memories
// //       .filter((m) => typeof m.lat === "number" && typeof m.lng === "number" && !isNaN(m.lat) && !isNaN(m.lng))
// //       .forEach((m) => {
// //         const marker = L.marker([m.lat, m.lng], { icon: goldPin });
// //         const img = m.imageUrl
// //           ? `<img src="${m.imageUrl}" style="width:100%;height:90px;object-fit:cover;border-radius:8px 8px 0 0;display:block"/>`
// //           : "";
// //         const tooltipBackground = isDark ? "rgba(20,20,35,0.95)" : "rgba(255,255,255,0.96)";
// //         const tooltipBorder = isDark ? "rgba(255,255,255,0.12)" : "rgba(15,12,30,0.10)";
// //         const tooltipShadow = isDark ? "0 8px 32px rgba(0,0,0,0.4)" : "0 12px 32px rgba(15,12,30,0.12)";
// //         const titleColor = isDark ? "#f0f0f8" : "#17111f";
// //         const placeColor = isDark ? "rgba(240,240,248,0.5)" : "rgba(23,17,31,0.55)";
// //         const tooltipHtml = `
// //           <div style="
// //             min-width:150px;max-width:190px;
// //             background:${tooltipBackground};
// //             border:1px solid ${tooltipBorder};
// //             border-radius:10px;overflow:hidden;
// //             box-shadow:${tooltipShadow};
// //             font-family:Inter,sans-serif;
// //           ">
// //             ${img}
// //             <div style="padding:8px 10px">
// //               <div style="font-size:12px;font-weight:600;color:${titleColor};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.title}</div>
// //               <div style="font-size:10px;color:${placeColor};margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.place || ""}</div>
// //             </div>
// //           </div>`;

// //         marker.bindTooltip(tooltipHtml, {
// //           direction: "top",
// //           offset: [0, -10],
// //           opacity: 1,
// //           className: "echo-tooltip",
// //         });

// //         marker.on("click", () => onPinClick(m));
// //         cluster.addLayer(marker);
// //       });

// //     map.addLayer(cluster);
// //     return () => {
// //       map.removeLayer(cluster);
// //     };
// //   }, [memories, map, onPinClick, isDark]);

// //   return null;
// // }

// // interface Props {
// //   memories: Memory[];
// //   onTap: (lat: number, lng: number) => void;
// //   onPinClick: (memory: Memory) => void;
// //   focusPin?: { lat: number; lng: number } | null;
// //   onResetRef?: (fn: () => void) => void;
// //   isDark: boolean;
// // }

// // function ResetWatcher({ onReady }: { onReady: (fn: () => void) => void }) {
// //   const map = useMap();
// //   useEffect(() => {
// //     onReady(() => map.flyTo([20, 0], 2, { duration: 1.2 }));
// //   }, [map, onReady]);
// //   return null;
// // }

// // export function RealMapView({ memories, onTap, onPinClick, focusPin, onResetRef, isDark }: Props) {
// //   const tileUrl = isDark
// //     ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
// //     : "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png";
// //   const mapBg = isDark ? "oklch(0.13 0.04 270)" : "#e8e0d8";
// //   const vignette = isDark
// //     ? "bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(15,12,30,0.5)_100%)]"
// //     : "bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(15,12,30,0.14)_100%)]";

// //   return (
// //     <div className="absolute inset-0 z-0">
// //       <style>{`
// //         .echo-tooltip { background:transparent!important; border:none!important; box-shadow:none!important; padding:0!important; }
// //         .echo-tooltip::before { display:none!important; }
// //         .leaflet-tooltip { background:transparent!important; border:none!important; box-shadow:none!important; }
// //       `}</style>

// //       <MapContainer
// //         center={[20, 0]}
// //         zoom={2}
// //         minZoom={2}
// //         maxZoom={18}
// //         worldCopyJump={true}
// //         zoomControl={false}
// //         attributionControl={false}
// //         style={{ height: "100%", width: "100%", background: mapBg }}
// //       >
// //         <TileLayer
// //           key={isDark ? "dark" : "light"}
// //           url={tileUrl}
// //           attribution='&copy; <a href="https://carto.com/">CARTO</a>'
// //           maxZoom={19}
// //           minZoom={2}
// //           noWrap={false}
// //         />

// //         <ClickHandler onTap={onTap} />
// //         {focusPin && <FlyTo lat={focusPin.lat} lng={focusPin.lng} />}
// //         {onResetRef && <ResetWatcher onReady={onResetRef} />}
// //         <ClusterLayer memories={memories} onPinClick={onPinClick} isDark={isDark} />
// //       </MapContainer>

// //       <div className={`pointer-events-none absolute inset-0 ${vignette}`} />
// //     </div>
// //   );
// // }


// import { useEffect, useRef, useCallback } from "react";
// import type { Memory } from "@/lib/api";
// import { MarkerClusterer } from "@googlemaps/markerclusterer";

// interface Props {
//   memories: Memory[];
//   onTap: (lat: number, lng: number) => void;
//   onPinClick: (memory: Memory) => void;
//   focusPin?: { lat: number; lng: number } | null;
//   onResetRef?: (fn: () => void) => void;
//   isDark: boolean;
// }

// // ── Map styles ────────────────────────────────────────────────────────────────
// const DARK_STYLE: google.maps.MapTypeStyle[] = [
//   { elementType: "geometry",            stylers: [{ color: "#0f0c1e" }] },
//   { elementType: "labels.text.stroke",  stylers: [{ color: "#0f0c1e" }] },
//   { elementType: "labels.text.fill",    stylers: [{ color: "#6b6880" }] },
//   { featureType: "administrative",      elementType: "geometry.stroke",    stylers: [{ color: "#1e1a30" }] },
//   { featureType: "poi",                 elementType: "geometry",           stylers: [{ color: "#12102a" }] },
//   { featureType: "poi",                 elementType: "labels.text.fill",   stylers: [{ color: "#4a4560" }] },
//   { featureType: "poi.park",            elementType: "geometry",           stylers: [{ color: "#0d1a1a" }] },
//   { featureType: "road",                elementType: "geometry",           stylers: [{ color: "#1a1730" }] },
//   { featureType: "road",                elementType: "geometry.stroke",    stylers: [{ color: "#0a0818" }] },
//   { featureType: "road",                elementType: "labels.text.fill",   stylers: [{ color: "#3a3550" }] },
//   { featureType: "road.highway",        elementType: "geometry",           stylers: [{ color: "#221e3a" }] },
//   { featureType: "road.highway",        elementType: "labels.text.fill",   stylers: [{ color: "#4a4560" }] },
//   { featureType: "transit",             elementType: "geometry",           stylers: [{ color: "#0f0c1e" }] },
//   { featureType: "water",               elementType: "geometry",           stylers: [{ color: "#070614" }] },
//   { featureType: "water",               elementType: "labels.text.fill",   stylers: [{ color: "#1a1830" }] },
// ];

// const LIGHT_STYLE: google.maps.MapTypeStyle[] = [
//   { elementType: "geometry",            stylers: [{ color: "#f0ebe3" }] },
//   { elementType: "labels.text.stroke",  stylers: [{ color: "#f0ebe3" }] },
//   { elementType: "labels.text.fill",    stylers: [{ color: "#7a6f60" }] },
//   { featureType: "administrative",      elementType: "geometry.stroke",    stylers: [{ color: "#d6cfc5" }] },
//   { featureType: "poi",                 elementType: "geometry",           stylers: [{ color: "#e8e0d4" }] },
//   { featureType: "poi",                 elementType: "labels.text.fill",   stylers: [{ color: "#9a8f80" }] },
//   { featureType: "poi.park",            elementType: "geometry",           stylers: [{ color: "#dceadc" }] },
//   { featureType: "road",                elementType: "geometry",           stylers: [{ color: "#ffffff" }] },
//   { featureType: "road",                elementType: "geometry.stroke",    stylers: [{ color: "#e0d8cc" }] },
//   { featureType: "road",                elementType: "labels.text.fill",   stylers: [{ color: "#9a8f80" }] },
//   { featureType: "road.highway",        elementType: "geometry",           stylers: [{ color: "#f5e9c8" }] },
//   { featureType: "water",               elementType: "geometry",           stylers: [{ color: "#c8dce8" }] },
//   { featureType: "water",               elementType: "labels.text.fill",   stylers: [{ color: "#7aa0b8" }] },
// ];

// // ── Gold pin SVG ──────────────────────────────────────────────────────────────
// const PIN_SVG = `<span style="display:block;width:16px;height:16px;border-radius:50%;background:#f0a500;box-shadow:0 0 10px 4px rgba(240,165,0,0.55);border:2.5px solid rgba(255,255,255,0.6)"></span>`;

// // ── Tooltip HTML ──────────────────────────────────────────────────────────────
// function buildTooltipHtml(m: Memory, isDark: boolean): string {
//   const bg     = isDark ? "rgba(15,12,30,0.96)"       : "rgba(255,255,255,0.97)";
//   const border = isDark ? "rgba(255,255,255,0.10)"     : "rgba(15,12,30,0.08)";
//   const shadow = isDark ? "0 8px 32px rgba(0,0,0,0.5)": "0 8px 32px rgba(0,0,0,0.12)";
//   const title  = isDark ? "#f0f0f8"                    : "#17111f";
//   const place  = isDark ? "rgba(240,240,248,0.45)"     : "rgba(23,17,31,0.50)";
//   const img    = m.imageUrl
//     ? `<img src="${m.imageUrl}" style="width:100%;height:88px;object-fit:cover;border-radius:8px 8px 0 0;display:block"/>`
//     : "";
//   return `
//     <div style="min-width:155px;max-width:195px;background:${bg};border:1px solid ${border};
//       border-radius:10px;overflow:hidden;box-shadow:${shadow};font-family:Inter,sans-serif;pointer-events:none;">
//       ${img}
//       <div style="padding:8px 10px">
//         <div style="font-size:12px;font-weight:600;color:${title};
//           white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.title}</div>
//         <div style="font-size:10px;color:${place};margin-top:2px;
//           white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.place || ""}</div>
//       </div>
//     </div>`;
// }

// // ── Component ─────────────────────────────────────────────────────────────────
// export function RealMapView({ memories, onTap, onPinClick, focusPin, onResetRef, isDark }: Props) {
//   const containerRef    = useRef<HTMLDivElement>(null);
//   const mapRef          = useRef<google.maps.Map | null>(null);
//   const clustererRef    = useRef<MarkerClusterer | null>(null);
//   const markersRef      = useRef<google.maps.marker.AdvancedMarkerElement[]>([]);
//   const infoWindowRef   = useRef<google.maps.InfoWindow | null>(null);
//   const clickListenerRef= useRef<google.maps.MapsEventListener | null>(null);
//   const isDarkRef       = useRef(isDark);
//   const mapReadyRef     = useRef(false); // guards against running marker logic before map exists

//   // ── Keep refs fresh ───────────────────────────────────────────────────────
//   const onTapRef      = useRef(onTap);
//   const onPinClickRef = useRef(onPinClick);
//   useEffect(() => { onTapRef.current = onTap; },      [onTap]);
//   useEffect(() => { onPinClickRef.current = onPinClick; }, [onPinClick]);

//   // ── Initialize map ONCE using importLibrary (awaits API ready) ────────────
//   useEffect(() => {
//     if (mapReadyRef.current || !containerRef.current) return;

//     async function initMap() {
//       try {
//         // importLibrary() waits for the loader to finish — no race condition
//         const { Map, InfoWindow } = await (window as any).google.maps.importLibrary("maps") as google.maps.MapsLibrary;

//         if (!containerRef.current || mapReadyRef.current) return; // strict mode guard

//         const map = new Map(containerRef.current, {
//           center: { lat: 20, lng: 0 },
//           zoom: 2,
//           minZoom: 2,
//           maxZoom: 19,
//           mapId: "echomap_main",       // required for AdvancedMarkerElement
//           disableDefaultUI: true,
//           gestureHandling: "greedy",
//           styles: isDarkRef.current ? DARK_STYLE : LIGHT_STYLE,
//           backgroundColor: isDarkRef.current ? "#0f0c1e" : "#f0ebe3",
//         });

//         mapRef.current       = map;
//         mapReadyRef.current  = true;
//         infoWindowRef.current = new InfoWindow({
//           disableAutoPan: false,
//           pixelOffset: new google.maps.Size(0, -8),
//         });

//         // Wire click-to-drop-pin
//         clickListenerRef.current = map.addListener("click", (e: google.maps.MapMouseEvent) => {
//           if (e.latLng) onTapRef.current(e.latLng.lat(), e.latLng.lng());
//         });

//         // Now that map is ready, trigger marker build
//         buildMarkers(map, isDarkRef.current);
//       } catch (err) {
//         console.error("Google Maps failed to load:", err);
//       }
//     }

//     initMap();

//     return () => {
//       clickListenerRef.current?.remove();
//       clustererRef.current?.clearMarkers();
//       markersRef.current.forEach((m) => (m.map = null));
//       markersRef.current  = [];
//       mapRef.current      = null;
//       mapReadyRef.current = false;
//     };
//   }, []); // ← runs once only

//   // ── Update style when theme toggles ───────────────────────────────────────
//   useEffect(() => {
//     isDarkRef.current = isDark;
//     if (!mapRef.current) return;
//     mapRef.current.setOptions({
//       styles: isDark ? DARK_STYLE : LIGHT_STYLE,
//       backgroundColor: isDark ? "#0f0c1e" : "#f0ebe3",
//     });
//   }, [isDark]);

//   // ── Build / rebuild markers ────────────────────────────────────────────────
//   const buildMarkers = useCallback(async (
//     map: google.maps.Map,
//     dark: boolean
//   ) => {
//     // Await marker library — same pattern, guaranteed available after maps lib
//     const { AdvancedMarkerElement } = await (window as any).google.maps.importLibrary("marker") as google.maps.MarkerLibrary;

//     // Clean slate — prevents ghost pins on re-render
//     clustererRef.current?.clearMarkers();
//     clustererRef.current = null;
//     markersRef.current.forEach((m) => (m.map = null));
//     markersRef.current = [];
//     infoWindowRef.current?.close();

//     const valid = memories.filter(
//       (m) => typeof m.lat === "number" && typeof m.lng === "number" && !isNaN(m.lat) && !isNaN(m.lng)
//     );

//     const built = valid.map((memory) => {
//       const pinEl = document.createElement("div");
//       pinEl.innerHTML = PIN_SVG;
//       pinEl.style.cssText = "cursor:pointer;width:16px;height:16px;";

//       const marker = new AdvancedMarkerElement({
//         position: { lat: memory.lat, lng: memory.lng },
//         map,
//         content: pinEl,
//         title: memory.title,
//       });

//       marker.addListener("mouseover", () => {
//         infoWindowRef.current?.setContent(buildTooltipHtml(memory, isDarkRef.current));
//         infoWindowRef.current?.open({ map, anchor: marker });
//       });
//       marker.addListener("mouseout", () => infoWindowRef.current?.close());
//       marker.addListener("click",    () => {
//         infoWindowRef.current?.close();
//         onPinClickRef.current(memory);
//       });

//       return marker;
//     });

//     markersRef.current = built;

//     // Custom clusterer renderer — gold aesthetic preserved
//     clustererRef.current = new MarkerClusterer({
//       map,
//       markers: built,
//       renderer: {
//         render: ({ count, position }) => {
//           const bg     = dark ? "rgba(240,165,0,0.15)" : "rgba(240,165,0,0.12)";
//           const border = dark ? "rgba(240,165,0,0.8)"  : "rgba(120,74,0,0.55)";
//           const color  = dark ? "#f0a500"               : "#6d4300";
//           const shadow = dark
//             ? "0 0 16px 4px rgba(240,165,0,0.35)"
//             : "0 0 16px 4px rgba(240,165,0,0.18)";

//           const el = document.createElement("div");
//           el.innerHTML = `
//             <div style="width:38px;height:38px;border-radius:50%;
//               background:${bg};border:2px solid ${border};
//               display:flex;align-items:center;justify-content:center;
//               font-size:13px;font-weight:700;color:${color};
//               box-shadow:${shadow};backdrop-filter:blur(6px);cursor:pointer;">
//               ${count}
//             </div>`;

//           return new AdvancedMarkerElement({ position, content: el });
//         },
//       },
//     });
//   }, [memories]); // memories is the only real dep here

//   // ── Re-run markers when memories or theme change (after map ready) ────────
//   useEffect(() => {
//     if (!mapReadyRef.current || !mapRef.current) return;
//     buildMarkers(mapRef.current, isDark);
//   }, [memories, isDark, buildMarkers]);

//   // ── Focus / fly-to ────────────────────────────────────────────────────────
//   useEffect(() => {
//     if (!focusPin || !mapRef.current) return;
//     mapRef.current.panTo({ lat: focusPin.lat, lng: focusPin.lng });
//     mapRef.current.setZoom(15);
//   }, [focusPin]);

//   // ── Reset view ────────────────────────────────────────────────────────────
//   const resetMap = useCallback(() => {
//     if (!mapRef.current) return;
//     mapRef.current.panTo({ lat: 20, lng: 0 });
//     mapRef.current.setZoom(2);
//   }, []);

//   useEffect(() => {
//     if (onResetRef) onResetRef(resetMap);
//   }, [onResetRef, resetMap]);

//   // ── Render ────────────────────────────────────────────────────────────────
//   const vignette = isDark
//     ? "radial-gradient(ellipse at center,transparent 60%,rgba(15,12,30,0.5) 100%)"
//     : "radial-gradient(ellipse at center,transparent 60%,rgba(15,12,30,0.14) 100%)";

//   return (
//     <div className="absolute inset-0 z-0">
//       <div ref={containerRef} style={{ height: "100%", width: "100%" }} />
//       <div style={{ position:"absolute", inset:0, background:vignette, pointerEvents:"none" }} />
//     </div>
//   );
// }



import { useEffect, useRef, useCallback } from "react";
import type { Memory } from "@/lib/api";
import { MarkerClusterer } from "@googlemaps/markerclusterer";

interface Props {
  memories: Memory[];
  onTap: (lat: number, lng: number) => void;
  onPinClick: (memory: Memory) => void;
  focusPin?: { lat: number; lng: number } | null;
  onResetRef?: (fn: () => void) => void;
  isDark: boolean;
}

// ── Gold dot pin (SVG icon for classic Marker) ────────────────────────────────
function makePinIcon(): google.maps.Icon {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
    <circle cx="10" cy="10" r="9" fill="rgba(240,165,0,0.25)"/>
    <circle cx="10" cy="10" r="6" fill="#f0a500" stroke="rgba(255,255,255,0.75)" stroke-width="2"/>
  </svg>`;
  return {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
    scaledSize: new google.maps.Size(20, 20),
    anchor: new google.maps.Point(10, 10),
  };
}

// ── Tooltip HTML ──────────────────────────────────────────────────────────────
function buildTooltipHtml(m: Memory, isDark: boolean): string {
  const bg     = isDark ? "rgba(15,12,30,0.96)"        : "rgba(255,255,255,0.97)";
  const border = isDark ? "rgba(255,255,255,0.10)"      : "rgba(15,12,30,0.08)";
  const shadow = isDark ? "0 8px 32px rgba(0,0,0,0.5)" : "0 8px 32px rgba(0,0,0,0.12)";
  const titleC = isDark ? "#f0f0f8"                     : "#17111f";
  const placeC = isDark ? "rgba(240,240,248,0.45)"      : "rgba(23,17,31,0.50)";
  const img    = m.imageUrl
    ? `<img src="${m.imageUrl}" style="width:100%;height:88px;object-fit:cover;border-radius:8px 8px 0 0;display:block;"/>`
    : "";
  return `
    <div style="
      min-width:160px;max-width:200px;
      background:${bg};border:1px solid ${border};
      border-radius:10px;overflow:hidden;
      box-shadow:${shadow};font-family:Inter,sans-serif;
    ">
      ${img}
      <div style="padding:8px 10px">
        <div style="font-size:12px;font-weight:600;color:${titleC};
          white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.title}</div>
        <div style="font-size:10px;color:${placeC};margin-top:2px;
          white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.place || ""}</div>
      </div>
    </div>`;
}

// ── Component ──────────────────────────────────────────────────────────────────
export function RealMapView({ memories, onTap, onPinClick, focusPin, onResetRef, isDark }: Props) {
  const containerRef     = useRef<HTMLDivElement>(null);
  const tooltipRef       = useRef<HTMLDivElement>(null);
  const mapRef           = useRef<google.maps.Map | null>(null);
  const clustererRef     = useRef<MarkerClusterer | null>(null);
  const markersRef       = useRef<google.maps.Marker[]>([]);          // classic Marker, no mapId needed
  const clickListenerRef = useRef<google.maps.MapsEventListener | null>(null);
  const mapReadyRef      = useRef(false);
  const isDarkRef        = useRef(isDark);

  const onTapRef      = useRef(onTap);
  const onPinClickRef = useRef(onPinClick);
  useEffect(() => { onTapRef.current = onTap; },           [onTap]);
  useEffect(() => { onPinClickRef.current = onPinClick; }, [onPinClick]);

  // ── Init map once ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (mapReadyRef.current || !containerRef.current) return;

    async function initMap() {
      try {
        const { Map } = await (window as any).google.maps.importLibrary("maps") as google.maps.MapsLibrary;

        if (!containerRef.current || mapReadyRef.current) return; // strict-mode guard

        // NO mapId — its presence silently disables styles[] entirely
        const map = new Map(containerRef.current, {
  center: { lat: 20, lng: 0 },
  zoom: 2,
  minZoom: 2,
  maxZoom: 19,
  disableDefaultUI: true,
  gestureHandling: "greedy",
  styles: isDarkRef.current ? [{ elementType: "geometry", stylers: [{ color: "#242f3e" }] }, { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] }, { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] }, { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] }, { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] }, { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#746855" }] }, { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] }] : [],
  backgroundColor: isDarkRef.current ? "#242f3e" : "#ffffff",
});

        mapRef.current      = map;
        mapReadyRef.current = true;

        clickListenerRef.current = map.addListener("click", (e: google.maps.MapMouseEvent) => {
          if (e.latLng) onTapRef.current(e.latLng.lat(), e.latLng.lng());
        });

        buildMarkers(map, isDarkRef.current);
      } catch (err) {
        console.error("Google Maps failed to initialise:", err);
      }
    }

    initMap();

    return () => {
      clickListenerRef.current?.remove();
      clustererRef.current?.clearMarkers();
      markersRef.current.forEach((m) => m.setMap(null));
      markersRef.current  = [];
      mapRef.current      = null;
      mapReadyRef.current = false;
    };
  }, []);

  // ── Theme change — setOptions works because there is NO mapId ─────────────
useEffect(() => {
  isDarkRef.current = isDark;
  if (!mapRef.current) return;
  mapRef.current.setOptions({
    styles: isDark ? [{ elementType: "geometry", stylers: [{ color: "#242f3e" }] }, { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] }, { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] }, { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] }, { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] }, { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#746855" }] }, { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] }] : [],
    backgroundColor: isDark ? "#242f3e" : "#ffffff",
  });
}, [isDark]);

  // ── Build markers using classic google.maps.Marker ────────────────────────
  const buildMarkers = useCallback((map: google.maps.Map, dark: boolean) => {
    // Full cleanup — no ghost pins
    clustererRef.current?.clearMarkers();
    clustererRef.current = null;
    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];
    if (tooltipRef.current) tooltipRef.current.style.display = "none";

    const valid = memories.filter(
      (m) => typeof m.lat === "number" && typeof m.lng === "number" && !isNaN(m.lat) && !isNaN(m.lng)
    );

    // Colour palette for other people's global memories
const GLOBAL_COLORS = [
  "#4ade80", // green
  "#38bdf8", // sky blue
  "#f472b6", // pink
  "#a78bfa", // violet
  "#fb923c", // orange
  "#34d399", // emerald
  "#e879f9", // fuchsia
];

const built = valid.map((memory) => {
  // Determine pin type:
  // 1. Private (own) → gold dot
  // 2. Own public → gold dot + outer ring
  // 3. Other's global → random colour from palette
  const isOwnMemory = !!memory.userId; // global-auth memories from others have no userId
  const isOwnPublic = isOwnMemory && memory.isPublic;
  const isOthersGlobal = !isOwnMemory;

  let icon: google.maps.Icon;

  if (isOthersGlobal) {
    // Pick a colour based on memory._id so same memory always same colour
    const colorIndex = memory._id
      ? memory._id.charCodeAt(memory._id.length - 1) % GLOBAL_COLORS.length
      : 0;
    const color = GLOBAL_COLORS[colorIndex];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
      <circle cx="10" cy="10" r="9" fill="${color}33"/>
      <circle cx="10" cy="10" r="6" fill="${color}" stroke="rgba(255,255,255,0.75)" stroke-width="2"/>
    </svg>`;
    icon = {
      url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
      scaledSize: new google.maps.Size(20, 20),
      anchor: new google.maps.Point(10, 10),
    };
  } else if (isOwnPublic) {
    // Gold dot with extra outer ring to distinguish from private
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26">
      <circle cx="13" cy="13" r="12" fill="none" stroke="#f0a500" stroke-width="1.5" opacity="0.6"/>
      <circle cx="13" cy="13" r="8" fill="rgba(240,165,0,0.25)"/>
      <circle cx="13" cy="13" r="6" fill="#f0a500" stroke="rgba(255,255,255,0.75)" stroke-width="2"/>
    </svg>`;
    icon = {
      url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
      scaledSize: new google.maps.Size(26, 26),
      anchor: new google.maps.Point(13, 13),
    };
  } else {
    // Private — plain gold dot
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
      <circle cx="10" cy="10" r="9" fill="rgba(240,165,0,0.25)"/>
      <circle cx="10" cy="10" r="6" fill="#f0a500" stroke="rgba(255,255,255,0.75)" stroke-width="2"/>
    </svg>`;
    icon = {
      url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
      scaledSize: new google.maps.Size(20, 20),
      anchor: new google.maps.Point(10, 10),
    };
  }

  const marker = new google.maps.Marker({
    position: { lat: memory.lat, lng: memory.lng },
    map,
    icon,
    title: memory.title,
    optimized: false,
  });

      // Hover — show floating tooltip div (not InfoWindow, which strips images)
      marker.addListener("mouseover", (e: google.maps.MapMouseEvent) => {
  const tip = tooltipRef.current;
  if (!tip || !containerRef.current) return;

  tip.innerHTML = buildTooltipHtml(memory, isDarkRef.current);
  tip.style.display = "block";

  const mapRect = containerRef.current.getBoundingClientRect();
  const tipW = 200;
  const tipH = memory.imageUrl ? 130 : 54;

  // e.domEvent gives us the raw mouse event with screen coordinates
  const domEvent = (e as any).domEvent as MouseEvent;
  if (!domEvent) return;

  const x = domEvent.clientX - mapRect.left;
  const y = domEvent.clientY - mapRect.top;

  tip.style.left = `${Math.min(Math.max(x - tipW / 2, 8), mapRect.width - tipW - 8)}px`;
  tip.style.top  = `${Math.max(y - tipH - 16, 8)}px`;
});

      marker.addListener("mouseout", () => {
        if (tooltipRef.current) tooltipRef.current.style.display = "none";
      });

      marker.addListener("click", () => {
        if (tooltipRef.current) tooltipRef.current.style.display = "none";
        onPinClickRef.current(memory);
      });

      return marker;
    });

    markersRef.current = built;

    // Gold cluster bubbles — also classic Marker with SVG icon
    clustererRef.current = new MarkerClusterer({
      map,
      markers: built,
      renderer: {
        render: ({ count, position }) => {
          const bg     = dark ? "rgba(240,165,0,0.15)" : "rgba(240,165,0,0.12)";
          const border = dark ? "rgba(240,165,0,0.8)"  : "rgba(120,74,0,0.55)";
          const color  = dark ? "#f0a500"               : "#6d4300";
          const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44">
            <circle cx="22" cy="22" r="20" fill="${bg}" stroke="${border}" stroke-width="2"/>
            <text x="22" y="27" text-anchor="middle"
              font-family="Inter,sans-serif" font-size="13" font-weight="700"
              fill="${color}">${count}</text>
          </svg>`;
          return new google.maps.Marker({
            position,
            icon: {
              url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
              scaledSize: new google.maps.Size(44, 44),
              anchor: new google.maps.Point(22, 22),
            },
            zIndex: 1000,
          });
        },
      },
    });
  }, [memories]);

  // Re-run markers when memories or theme changes (map must be ready first)
  useEffect(() => {
    if (!mapReadyRef.current || !mapRef.current) return;
    buildMarkers(mapRef.current, isDark);
  }, [memories, isDark, buildMarkers]);

  // ── Focus / fly-to ────────────────────────────────────────────────────────
  useEffect(() => {
    if (!focusPin || !mapRef.current) return;
    mapRef.current.panTo({ lat: focusPin.lat, lng: focusPin.lng });
    mapRef.current.setZoom(15);
  }, [focusPin]);

  // ── Reset view ────────────────────────────────────────────────────────────
  const resetMap = useCallback(() => {
    if (!mapRef.current) return;
    mapRef.current.panTo({ lat: 20, lng: 0 });
    mapRef.current.setZoom(2);
  }, []);

  useEffect(() => {
    if (onResetRef) onResetRef(resetMap);
  }, [onResetRef, resetMap]);

  // ── Render ────────────────────────────────────────────────────────────────
  const vignette = isDark
    ? "radial-gradient(ellipse at center,transparent 60%,rgba(15,12,30,0.5) 100%)"
    : "radial-gradient(ellipse at center,transparent 60%,rgba(15,12,30,0.14) 100%)";

  return (
    <div className="absolute inset-0 z-0">
      {/* Map container — Google owns this div, never unmounts */}
      <div ref={containerRef} style={{ height: "100%", width: "100%" }} />

      {/* Floating tooltip — positioned via projection math, not InfoWindow */}
      <div
        ref={tooltipRef}
        style={{ position: "absolute", top: 0, left: 0, zIndex: 10, pointerEvents: "none", display: "none" }}
      />

      {/* Vignette overlay */}
      <div style={{ position: "absolute", inset: 0, background: vignette, pointerEvents: "none" }} />
    </div>
  );
}