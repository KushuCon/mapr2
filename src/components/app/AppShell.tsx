// import { useState, useEffect, useRef } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { Link } from "@tanstack/react-router";
// import {
//   Plus, Map as MapIcon, Layers, Clock, User,
//   ArrowLeft, X, Heart, Coffee, Music, Mountain,
//   Camera, Sparkles, Upload, MapPin, LogOut, Loader2,
//   Smile, CloudRain, Moon, HelpCircle, Star, Zap, Sun, Pencil, Share2, ChevronLeft, ChevronRight,
// } from "lucide-react";
// import { Toaster } from "react-hot-toast";
// import toast from "react-hot-toast";
// import { AmbientField } from "@/components/landing/AmbientField";
// import { RealMapView } from "../map/MapView";
// import { AuthModal } from "@/components/auth/AuthModal";
// import { useStore } from "@/lib/store";
// import imageCompression from "browser-image-compression";
// import { authApi, memoriesApi, pushApi, type Memory } from "@/lib/api";

// type Category = "love" | "café" | "music" | "wander" | "frame" | "happy" | "sad" | "depressed" | "confused" | "grateful" | "anxious";

// const CATEGORIES: { id: Category; label: string; icon: typeof Heart; tint: string }[] = [
//   { id: "love",      label: "Love",      icon: Heart,         tint: "from-rose-400/30 to-rose-400/0" },
//   { id: "café",      label: "Café",      icon: Coffee,        tint: "from-amber-400/30 to-amber-400/0" },
//   { id: "music",     label: "Music",     icon: Music,         tint: "from-violet-400/30 to-violet-400/0" },
//   { id: "wander",    label: "Wander",    icon: Mountain,      tint: "from-teal-400/30 to-teal-400/0" },
//   { id: "frame",     label: "Frame",     icon: Camera,        tint: "from-blue-400/30 to-blue-400/0" },
//   { id: "happy",     label: "Happy",     icon: Smile,         tint: "from-yellow-400/30 to-yellow-400/0" },
//   { id: "sad",       label: "Sad",       icon: CloudRain,     tint: "from-sky-400/30 to-sky-400/0" },
//   { id: "depressed", label: "Low",       icon: Moon,          tint: "from-indigo-400/30 to-indigo-400/0" },
//   { id: "confused",  label: "Confused",  icon: HelpCircle,    tint: "from-orange-400/30 to-orange-400/0" },
//   { id: "grateful",  label: "Grateful",  icon: Star,          tint: "from-pink-400/30 to-pink-400/0" },
//   { id: "anxious",   label: "Anxious",   icon: Zap,           tint: "from-red-400/30 to-red-400/0" },
// ];

// const ease = [0.16, 1, 0.3, 1] as const;
// const GMAPS_KEY = "AIzaSyAlF4o6kyCOvsjD0M-8HzlVETIhQSeK_SE";

// // ── Google Geocoding helper ────────────────────────────────────────────────────
// async function reverseGeocode(lat: number, lng: number): Promise<string> {
//   try {
//     const r = await fetch(
//       `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GMAPS_KEY}`
//     );
//     const geo = await r.json();
//     if (geo.results?.[0]) {
//       const components = geo.results[0].address_components;
//       const get = (type: string) =>
//         components.find((c: any) => c.types.includes(type))?.long_name || "";
//       return [
//         get("route") || get("sublocality_level_1") || get("neighborhood"),
//         get("locality") || get("administrative_area_level_2"),
//         get("administrative_area_level_1"),
//         get("country"),
//       ].filter(Boolean).join(", ");
//     }
//   } catch {}
//   return "";
// }

// export function AppShell() {
//   const { user, memories, isAuthLoading, setAuth, clearAuth, setMemories, addMemory, removeMemory, setAuthLoading, isDark, toggleTheme } = useStore();
//   const [tab, setTab] = useState<"map" | "timeline" | "vault" | "me">("map");
//   const [composer, setComposer] = useState<{ lat: number; lng: number } | null>(null);
//   const [selected, setSelected] = useState<Memory | null>(null);
//   const [showAuth, setShowAuth] = useState(false);
//   const [focusPin, setFocusPin] = useState<{ lat: number; lng: number } | null>(null);
//   const [loadingMemories, setLoadingMemories] = useState(false);
//   const resetMapRef = useRef<(() => void) | null>(null);

//   useEffect(() => {
//     authApi.me()
//       .then((res) => setAuth(res.data))
//       .catch(() => clearAuth())
//       .finally(() => setAuthLoading(false));
//   }, []);

//   useEffect(() => {
//     if (!user) return;
//     setLoadingMemories(true);
//     memoriesApi.getAll()
//       .then((res) => setMemories(res.data))
//       .catch(() => toast.error("Could not load memories"))
//       .finally(() => setLoadingMemories(false));
//   }, [user]);

//   const handleMapTap = (lat: number, lng: number) => {
//     if (!user) { setShowAuth(true); return; }
//     setComposer({ lat, lng });
//   };

//   const handleDeleteMemory = async (id: string) => {
//     try {
//       await memoriesApi.delete(id);
//       removeMemory(id);
//       setSelected(null);
//       toast.success("Memory removed");
//     } catch {
//       toast.error("Could not delete memory");
//     }
//   };

//   if (isAuthLoading) {
//     return (
//       <div className="h-[100svh] w-screen bg-background flex items-center justify-center">
//         <Loader2 className="size-6 text-primary animate-spin" />
//       </div>
//     );
//   }

//   return (
//     <div className={`${isDark ? "dark" : "app-theme-light"} relative h-[100svh] w-screen overflow-hidden bg-background text-foreground font-sans`}>
//       <Toaster
//         position="top-center"
//         toastOptions={{
//           style: { background: "oklch(0.17 0.04 270)", color: "oklch(0.96 0.01 240)", border: "1px solid oklch(0.96 0.01 240 / 0.12)" },
//         }}
//       />

//       {/* Header */}
//       <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 pt-5 pb-4">
//         <Link to="/" className="size-10 rounded-full glass-strong flex items-center justify-center hover:bg-white/10 transition-colors">
//           <ArrowLeft className="size-4" />
//         </Link>
//         <div className="flex flex-col items-center">
//           <div className="font-display italic text-xl leading-none">EchoMap</div>
//           <div className="font-mono-eco text-[8px] tracking-[0.4em] uppercase text-foreground/50 mt-1">
//             {memories.length} memories anchored
//           </div>
//         </div>
//         <div className="flex items-center gap-2">
//           {tab === "map" && user && (
//             <button
//               onClick={() => resetMapRef.current?.()}
//               className="h-8 px-3 rounded-full glass-strong text-[10px] font-mono-eco tracking-[0.25em] uppercase text-foreground/70 hover:text-foreground hover:bg-white/10 transition-colors"
//             >
//               Reset
//             </button>
//           )}
//           <button
//             onClick={toggleTheme}
//             className="size-10 rounded-full glass-strong flex items-center justify-center hover:bg-white/10 transition-colors text-foreground/70 hover:text-foreground"
//             title={isDark ? "Switch to light" : "Switch to dark"}
//           >
//             {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
//           </button>
//           <button
//             onClick={() => user ? setTab("me") : setShowAuth(true)}
//             className="size-10 rounded-full glass-strong flex items-center justify-center hover:bg-white/10 transition-colors"
//           >
//             <User className="size-4" />
//           </button>
//         </div>
//       </header>

//       {/* Main views */}
//       <AnimatePresence mode="wait">
//         {tab === "map" && (
//           <motion.div key="map" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
//             {user ? (
//               <RealMapView
//                 memories={memories}
//                 onTap={handleMapTap}
//                 onPinClick={(m: Memory) => { setSelected(m); setFocusPin({ lat: m.lat, lng: m.lng }); }}
//                 focusPin={focusPin}
//                 onResetRef={(fn: () => void) => { resetMapRef.current = fn; }}
//                 isDark={isDark}
//               />
//             ) : (
//               <GuestMapPlaceholder onSignIn={() => setShowAuth(true)} />
//             )}

//             {user && (
//               <motion.div
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 1.6, duration: 1, ease }}
//                 className="pointer-events-none absolute bottom-32 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-full font-mono-eco text-[9px] tracking-[0.35em] uppercase text-foreground/55"
//               >
//                 Tap map to drop a pin
//               </motion.div>
//             )}

//             {loadingMemories && (
//               <div className="absolute top-20 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-full flex items-center gap-2 text-xs text-foreground/60">
//                 <Loader2 className="size-3 animate-spin" /> Loading memories…
//               </div>
//             )}
//           </motion.div>
//         )}
//         {tab === "timeline" && <TimelineView key="t" memories={memories} onOpen={setSelected} />}
//         {tab === "vault" && <VaultView key="v" memories={memories} onOpen={setSelected} />}
//         {tab === "me" && (
//           <MeView key="m" memories={memories} user={user} onSignIn={() => setShowAuth(true)} onSignOut={async () => {
//             try { await authApi.logout(); } catch {}
//             clearAuth();
//             setTab("map");
//           }} />
//         )}
//       </AnimatePresence>

//       {/* Bottom nav */}
//       <BottomNav tab={tab} setTab={setTab} onCreate={() => user ? setComposer({ lat: 20, lng: 0 }) : setShowAuth(true)} />

//       {/* Composer sheet */}
//       <AnimatePresence>
//         {composer && (
//           <Composer
//             key="composer"
//             onClose={() => setComposer(null)}
//             onSave={(m) => { addMemory(m); setComposer(null); }}
//             coords={composer}
//             fromPlus={composer.lat === 20 && composer.lng === 0}
//           />
//         )}
//       </AnimatePresence>

//       {/* Memory modal */}
//       <AnimatePresence>
//         {selected && (
//           <MemoryModal
//             memory={selected}
//             onClose={() => setSelected(null)}
//             onLocate={() => { setFocusPin({ lat: selected.lat, lng: selected.lng }); setTab("map"); setSelected(null); }}
//             onDelete={() => handleDeleteMemory(selected._id)}
//             onUpdate={(updated) => {
//               setMemories(memories.map((m) => m._id === updated._id ? updated : m));
//               setSelected(updated);
//               toast.success("Memory updated");
//             }}
//           />
//         )}
//       </AnimatePresence>

//       {/* Auth modal */}
//       <AnimatePresence>
//         {showAuth && <AuthModal key="auth" onClose={() => setShowAuth(false)} />}
//       </AnimatePresence>
//     </div>
//   );
// }

// /* ---------- Guest placeholder ---------- */
// function GuestMapPlaceholder({ onSignIn }: { onSignIn: () => void }) {
//   return (
//     <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-8 text-center">
//       <AmbientField count={30} />
//       <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[35rem] rounded-full bg-accent/15 blur-[140px]" />
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         className="relative z-10 max-w-xs"
//       >
//         <MapPin className="size-8 text-primary mx-auto mb-5" />
//         <h2 className="font-display italic text-3xl mb-3">Your map is waiting.</h2>
//         <p className="text-sm text-foreground/50 mb-6">Sign in to drop your first pin and build your living atlas.</p>
//         <button
//           onClick={onSignIn}
//           className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium shadow-[0_8px_40px_-8px_var(--color-primary)] hover:scale-[1.03] transition-all"
//         >
//           Sign in / Sign up
//         </button>
//       </motion.div>
//     </div>
//   );
// }

// /* ---------- Timeline ---------- */
// function TimelineView({ memories, onOpen }: { memories: Memory[]; onOpen: (m: Memory) => void }) {
//   const [q, setQ] = useState("");

//   const filtered = q.trim()
//     ? memories.filter((m) =>
//         m.title.toLowerCase().includes(q.toLowerCase()) ||
//         m.place.toLowerCase().includes(q.toLowerCase()) ||
//         (m.body?.toLowerCase() || "").includes(q.toLowerCase())
//       )
//     : memories;

//   return (
//     <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.5, ease }} className="absolute inset-0 pt-24 pb-32 px-6 overflow-y-auto">
//       <div className="max-w-md mx-auto">
//         <div className="font-mono-eco text-[10px] tracking-[0.4em] uppercase text-secondary mb-2">◦ Chronicle</div>
//         <h2 className="font-display italic text-4xl mb-5">A walk through time.</h2>

//         <div className="relative mb-8">
//           <input
//             value={q}
//             onChange={(e) => setQ(e.target.value)}
//             placeholder="Search memories…"
//             className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 pr-10 text-sm placeholder:text-foreground/30 focus:border-primary/50 outline-none transition-colors"
//           />
//           {q && (
//             <button onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground/70">
//               <X className="size-4" />
//             </button>
//           )}
//         </div>

//         {filtered.length === 0 && (
//           <p className="text-foreground/40 text-sm">
//             {q ? "No memories match your search." : "No memories yet. Drop a pin on the map."}
//           </p>
//         )}

//         <div className="relative">
//           <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-accent/40 to-transparent" />
//           {filtered.map((m, i) => (
//             <motion.button key={m._id} onClick={() => onOpen(m)}
//               initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.7, ease, delay: i * 0.08 }}
//               className="relative flex gap-5 mb-8 text-left w-full group">
//               <span className="relative z-10 mt-1.5 size-2.5 rounded-full bg-primary pin-glow shrink-0 ml-[7px]" />
//               <div className="flex-1 glass rounded-2xl p-4 hover:bg-white/[0.07] transition-colors">
//                 <div className="font-mono-eco text-[9px] tracking-[0.3em] uppercase text-primary mb-1">{m.date}</div>
//                 <div className="font-display italic text-xl">{m.title}</div>
//                 <div className="text-xs text-foreground/45 mt-1">{m.place}</div>
//               </div>
//             </motion.button>
//           ))}
//         </div>
//       </div>
//     </motion.div>
//   );
// }

// /* ---------- Vault ---------- */
// function VaultView({ memories, onOpen }: { memories: Memory[]; onOpen: (m: Memory) => void }) {
//   const withImages = memories.filter((m) => m.imageUrl || m.images?.length);
//   return (
//     <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.5, ease }} className="absolute inset-0 pt-24 pb-32 px-5 overflow-y-auto">
//       <div className="font-mono-eco text-[10px] tracking-[0.4em] uppercase text-secondary mb-2">◦ The Vault</div>
//       <h2 className="font-display italic text-4xl mb-8">Every light, kept.</h2>
//       {withImages.length === 0 && (
//         <p className="text-foreground/40 text-sm">No photo memories yet. Add an image when anchoring a memory.</p>
//       )}
//       <div className="grid grid-cols-10 gap-1,5">
//         {withImages.map((m, i) => {
//           const thumb = m.images?.[0]?.url || m.imageUrl || "";
//           const count = m.images?.length ?? (m.imageUrl ? 1 : 0);
//           return (
//             <motion.button key={m._id} onClick={() => onOpen(m)}
//               initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
//               animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//               transition={{ duration: 0.7, ease, delay: i * 0.06 }}
//               className="group relative aspect-[3/4] rounded-xl overflow-hidden glass text-left">
//               {thumb ? (
//                 <img src={thumb} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
//               ) : (
//                 <div className="absolute inset-0 bg-gradient-to-br from-accent/40 to-primary/20" />
//               )}
//               <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
//               <div className="absolute bottom-2 left-2 right-2">
//                 <div className="font-mono-eco text-[8px] tracking-[0.3em] uppercase text-primary mb-0.5">{m.date}</div>
//                 <div className="font-display italic text-xs leading-tight">{m.title}</div>
//               </div>
//               <span className="absolute top-2 right-2 size-2 rounded-full bg-primary pin-glow" />
//               {count > 1 && (
//                 <div className="absolute top-2 left-2 glass px-1.5 py-0.5 rounded-full font-mono-eco text-[8px] text-foreground/70">
//                   {count}
//                 </div>
//               )}
//             </motion.button>
//           );
//         })}
//       </div>
//     </motion.div>
//   );
// }

// /* ---------- Me ---------- */
// function MeView({ memories, user, onSignIn, onSignOut }: { memories: Memory[]; user: any; onSignIn: () => void; onSignOut: () => void }) {
//   return (
//     <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.5, ease }} className="absolute inset-0 pt-24 pb-32 px-6 overflow-y-auto">
//       <div className="max-w-md mx-auto">
//         {!user ? (
//           <div className="text-center mt-20">
//             <p className="text-foreground/50 mb-6">Sign in to see your profile.</p>
//             <button onClick={onSignIn} className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium">Sign in</button>
//           </div>
//         ) : (
//           <>
//             <div className="flex flex-col items-center text-center">
//               <AvatarUpload user={user} />
//               <h2 className="font-display italic text-3xl mb-1">{user.name}</h2>
//               <div className="font-mono-eco text-[10px] tracking-[0.4em] uppercase text-foreground/40">{user.email}</div>
//             </div>

//             <div className="grid grid-cols-3 gap-3 mt-10">
//               {[
//                 { k: memories.length, l: "Pins" },
//                 { k: memories.filter((m) => m.imageUrl || m.images?.length).length, l: "Photos" },
//                 { k: new Set(memories.map((m) => m.category)).size, l: "Moods" },
//               ].map((s) => (
//                 <div key={s.l} className="glass rounded-2xl py-5 text-center">
//                   <div className="font-display italic text-3xl">{s.k}</div>
//                   <div className="font-mono-eco text-[9px] tracking-[0.3em] uppercase text-foreground/40 mt-1">{s.l}</div>
//                 </div>
//               ))}
//             </div>

//             <div className="grid grid-cols-2 gap-3 mt-3">
//               <div className="glass rounded-2xl py-5 text-center">
//                 <div className="font-display italic text-3xl">{(() => {
//                   if (memories.length === 0) return 0;
//                   const dates = [...new Set(memories.map((m) => m.date))].sort().reverse();
//                   let streak = 1;
//                   for (let i = 0; i < dates.length - 1; i++) {
//                     const a = new Date(dates[i]);
//                     const b = new Date(dates[i + 1]);
//                     const diff = (a.getTime() - b.getTime()) / (1000 * 60 * 60 * 24);
//                     if (diff <= 1) streak++; else break;
//                   }
//                   return streak;
//                 })()}</div>
//                 <div className="font-mono-eco text-[9px] tracking-[0.3em] uppercase text-foreground/40 mt-1">Day streak</div>
//               </div>
//               <div className="glass rounded-2xl py-5 text-center">
//                 <div className="font-display italic text-3xl">
//                   {new Set(memories.map((m) => m.place.split(",").pop()?.trim())).size}
//                 </div>
//                 <div className="font-mono-eco text-[9px] tracking-[0.3em] uppercase text-foreground/40 mt-1">Countries</div>
//               </div>
//             </div>

//             <div className="glass rounded-2xl py-4 text-center mt-3">
//               <div className="font-mono-eco text-[9px] tracking-[0.3em] uppercase text-foreground/40">
//                 Member since {new Date(user.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
//               </div>
//             </div>

//             <button onClick={onSignOut} className="mt-10 w-full py-3 rounded-2xl glass border border-white/10 text-sm text-foreground/60 hover:text-foreground flex items-center justify-center gap-2 transition-colors">
//               <LogOut className="size-4" /> Sign out
//             </button>
            
//             <PushToggle />
//           </>
//         )}
//       </div>
//     </motion.div>
//   );
// }

// /* ---------- Composer ---------- */
// function Composer({ onClose, onSave, coords, fromPlus = false }: {
//   onClose: () => void;
//   onSave: (m: Memory) => void;
//   coords: { lat: number; lng: number };
//   fromPlus?: boolean;
// }) {
//   const [title, setTitle]               = useState("");
//   const [body, setBody]                 = useState("");
//   const [place, setPlace]               = useState("");
//   const [category, setCategory]         = useState<Category>("love");
//   const [photos, setPhotos]             = useState<File[]>([]);
//   const [previews, setPreviews]         = useState<string[]>([]);
//   const [previewIndex, setPreviewIndex] = useState(0);
//   const [saving, setSaving]             = useState(false);
//   const [composerCoords, setComposerCoords] = useState(coords);

//   // Auto reverse-geocode when map is tapped (not from + button)
//   useEffect(() => {
//     if (!coords || fromPlus) return;
//     reverseGeocode(coords.lat, coords.lng).then(name => { if (name) setPlace(name); });
//   }, [coords]);

//   const handleFile = async (file?: File) => {
//     if (!file) return;
//     try {
//       const compressed = await imageCompression(file, {
//         maxSizeMB: 1,
//         maxWidthOrHeight: 1200,
//         useWebWorker: true,
//       });
//       setPhotos(prev => [...prev, compressed]);
//       setPreviews(prev => [...prev, URL.createObjectURL(compressed)]);
//     } catch {
//       setPhotos(prev => [...prev, file]);
//       setPreviews(prev => [...prev, URL.createObjectURL(file)]);
//     }
//   };

//   const handleCameraCapture = async (file?: File) => {
//     if (!file) return;
//     // Start location detection in parallel
//     const locationPromise = new Promise<{ lat: number; lng: number } | null>((resolve) => {
//       if (!navigator.geolocation) { resolve(null); return; }
//       navigator.geolocation.getCurrentPosition(
//         (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
//         () => resolve(null),
//         { timeout: 8000, maximumAge: 0 }
//       );
//     });

//     await handleFile(file);

//     const location = await locationPromise;
//     if (location) {
//       setComposerCoords(location);
//       const name = await reverseGeocode(location.lat, location.lng);
//       if (name) setPlace(name);
//       toast.success("Location detected!");
//     }
//   };

//   const removePhoto = (idx: number) => {
//     setPhotos(prev => prev.filter((_, i) => i !== idx));
//     setPreviews(prev => prev.filter((_, i) => i !== idx));
//     setPreviewIndex(prev => Math.max(0, prev - (idx <= prev ? 1 : 0)));
//   };

//   const handleSave = async () => {
//     if (!title.trim()) return;
//     if (fromPlus && composerCoords.lat === 20 && composerCoords.lng === 0) {
//       toast.error("Please search and select a location first");
//       return;
//     }
//     setSaving(true);
//     try {
//       const fd = new FormData();
//       fd.append("title", title);
//       fd.append("body", body);
//       fd.append("place", place || "Unknown place");
//       fd.append("category", category);
//       fd.append("lat", String(composerCoords.lat));
//       fd.append("lng", String(composerCoords.lng));
//       fd.append("date", new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }));
//       photos.forEach(p => fd.append("images", p));

//       const res = await memoriesApi.create(fd);
//       onSave(res.data);
//       toast.success("Memory anchored!");
//     } catch {
//       toast.error("Could not save memory");
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <>
//       <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm" onClick={onClose} />
//       <motion.div
//         initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
//         transition={{ duration: 0.55, ease }}
//         drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.4 }}
//         onDragEnd={(_, info) => info.offset.y > 120 && onClose()}
//         className="fixed inset-x-0 bottom-0 z-50 max-h-[92svh]"
//       >
//         <div className="glass-strong rounded-t-[2rem] shadow-[0_-30px_80px_-20px_rgba(0,0,0,0.6)] px-6 pt-3 overflow-y-auto max-h-[92svh]"
//           style={{ paddingBottom: "max(32px, env(safe-area-inset-bottom))" }}>
//           <div className="w-10 h-1 bg-foreground/20 rounded-full mx-auto mb-5" />
//           <div className="flex items-center justify-between mb-1">
//             <div>
//               <div className="font-display italic text-2xl">New Memory</div>
//               <div className="font-mono-eco text-[9px] tracking-[0.35em] uppercase text-secondary mt-1">
//                 {composerCoords.lat.toFixed(4)}° / {composerCoords.lng.toFixed(4)}°
//               </div>
//             </div>
//             <button onClick={onClose} className="size-9 rounded-full glass flex items-center justify-center hover:bg-white/10"><X className="size-4" /></button>
//           </div>

//           {/* Category */}
//           <div className="mt-7">
//             <div className="font-mono-eco text-[9px] tracking-[0.3em] uppercase text-foreground/40 mb-3">The feeling</div>
//             <div className="flex gap-2 overflow-x-auto -mx-2 px-2 pb-1 no-scrollbar">
//               {CATEGORIES.map((c) => {
//                 const Icon = c.icon;
//                 const active = category === c.id;
//                 return (
//                   <motion.button key={c.id} onClick={() => setCategory(c.id)} whileTap={{ scale: 0.92 }} animate={{ scale: active ? 1.04 : 1 }}
//                     className={`relative shrink-0 px-4 py-2.5 rounded-2xl border flex items-center gap-2 transition-all overflow-hidden ${active ? "border-primary/50 bg-primary/15 text-foreground" : "border-white/10 bg-white/5 text-foreground/70 hover:text-foreground"}`}>
//                     {active && <motion.span layoutId="cat-bg" className={`absolute inset-0 bg-gradient-to-br ${c.tint}`} />}
//                     <Icon className="size-3.5 relative z-10" />
//                     <span className="relative z-10 text-xs font-medium">{c.label}</span>
//                   </motion.button>
//                 );
//               })}
//             </div>
//           </div>

//           <div className="mt-6">
//             <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Give it a name…"
//               className="w-full bg-transparent font-display italic text-2xl placeholder:text-foreground/25 border-b border-foreground/10 focus:border-primary/60 outline-none py-2 transition-colors" />
//           </div>

//           <PlaceSearch value={place} onChange={setPlace} onCoords={(lat, lng) => setComposerCoords({ lat, lng })} />

//           <div className="mt-3">
//             <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="What was the feeling?" rows={4}
//               className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-foreground/30 focus:border-primary/50 outline-none transition-colors resize-none" />
//           </div>

//           {/* Photo section */}
//           <div className="mt-3">
//             <AnimatePresence mode="wait">
//               {previews.length > 0 ? (
//                 <motion.div key="preview" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
//                   className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10">
//                   <img src={previews[previewIndex]} alt="" className="h-full w-full object-cover" />

//                   {/* Left/right navigation */}
//                   {previews.length > 1 && (
//                     <>
//                       <button type="button" onClick={() => setPreviewIndex(i => Math.max(0, i - 1))}
//                         disabled={previewIndex === 0}
//                         className="absolute left-2 top-1/2 -translate-y-1/2 size-8 rounded-full glass-strong flex items-center justify-center disabled:opacity-30">
//                         <ChevronLeft className="size-4" />
//                       </button>
//                       <button type="button" onClick={() => setPreviewIndex(i => Math.min(previews.length - 1, i + 1))}
//                         disabled={previewIndex === previews.length - 1}
//                         className="absolute right-10 top-1/2 -translate-y-1/2 size-8 rounded-full glass-strong flex items-center justify-center disabled:opacity-30">
//                         <ChevronRight className="size-4" />
//                       </button>
//                       <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono-eco text-[9px] text-white/60 glass px-2 py-0.5 rounded-full">
//                         {previewIndex + 1} / {previews.length}
//                       </div>
//                     </>
//                   )}

//                   {/* Remove current */}
//                   <button type="button" onClick={() => removePhoto(previewIndex)}
//                     className="absolute top-2 right-2 size-8 rounded-full glass-strong flex items-center justify-center hover:bg-destructive/80">
//                     <X className="size-3.5" />
//                   </button>

//                   {/* Add more — gallery */}
// <label className="absolute top-2 left-2 cursor-pointer">
//   <input type="file" accept="image/*" multiple
//     className="absolute inset-0 opacity-0 cursor-pointer w-px h-px"
//     onChange={(e) => Array.from(e.target.files || []).forEach(f => handleFile(f))} />
//   <div className="size-8 rounded-full glass-strong flex items-center justify-center hover:bg-white/20">
//     <Upload className="size-3.5" />
//   </div>
// </label>

// {/* Add more — camera */}
// <label className="absolute top-2 left-10 cursor-pointer">
//   <input type="file" accept="image/*" capture="environment"
//     className="absolute inset-0 opacity-0 cursor-pointer w-px h-px"
//     onChange={(e) => handleCameraCapture(e.target.files?.[0])} />
//   <div className="size-8 rounded-full glass-strong flex items-center justify-center hover:bg-white/20">
//     <Camera className="size-3.5" />
//   </div>
// </label>
//                 </motion.div>
//               ) : (
//                 <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 gap-2">
//                   {/* Gallery */}
//                   <label className="relative cursor-pointer">
//                     <input type="file" accept="image/*" multiple
//                       className="absolute inset-0 opacity-0 cursor-pointer"
//                       onChange={(e) => Array.from(e.target.files || []).forEach(f => handleFile(f))} />
//                     <div className="flex flex-col items-center justify-center gap-2 py-6 rounded-xl border border-dashed border-white/15 bg-white/[0.03] text-foreground/50 hover:border-primary/40 hover:text-foreground/80 transition-colors">
//                       <Upload className="size-5" />
//                       <span className="font-mono-eco text-[9px] tracking-[0.3em] uppercase">Gallery</span>
//                     </div>
//                   </label>
//                   {/* Camera */}
//                   <label className="relative cursor-pointer">
//                     <input type="file" accept="image/*" capture="environment"
//                       className="absolute inset-0 opacity-0 cursor-pointer"
//                       onChange={(e) => handleCameraCapture(e.target.files?.[0])} />
//                     <div className="flex flex-col items-center justify-center gap-2 py-6 rounded-xl border border-dashed border-white/15 bg-white/[0.03] text-foreground/50 hover:border-primary/40 hover:text-foreground/80 transition-colors">
//                       <Camera className="size-5" />
//                       <span className="font-mono-eco text-[9px] tracking-[0.3em] uppercase">Camera</span>
//                     </div>
//                   </label>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>

//           <button disabled={!title.trim() || saving} onClick={handleSave}
//             className="mt-6 w-full py-4 rounded-2xl bg-primary text-primary-foreground font-medium flex items-center justify-center gap-2 disabled:opacity-40 shadow-[0_8px_40px_-8px_var(--color-primary)] hover:scale-[1.01] active:scale-[0.99] transition-all">
//             {saving ? <Loader2 className="size-4 animate-spin" /> : <><Sparkles className="size-4" /> Anchor to map</>}
//           </button>
//         </div>
//       </motion.div>
//     </>
//   );
// }

// /* ---------- Image Carousel ---------- */
// function ImageCarousel({ images, place }: { images: string[]; place: string }) {
//   const [idx, setIdx] = useState(0);
//   return (
//     <div className="relative w-full shrink-0">
//       <motion.img
//         key={idx}
//         src={images[idx]}
//         alt=""
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.3 }}
//         className="w-full object-contain max-h-[55vh]"
//       />
//       <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent pointer-events-none" />

//       {images.length > 1 && (
//         <>
//           <button onClick={() => setIdx(i => Math.max(0, i - 1))} disabled={idx === 0}
//             className="absolute left-3 top-1/2 -translate-y-1/2 size-8 rounded-full glass-strong flex items-center justify-center disabled:opacity-30 z-10">
//             <ChevronLeft className="size-4" />
//           </button>
//           <button onClick={() => setIdx(i => Math.min(images.length - 1, i + 1))} disabled={idx === images.length - 1}
//             className="absolute right-3 top-1/2 -translate-y-1/2 size-8 rounded-full glass-strong flex items-center justify-center disabled:opacity-30 z-10">
//             <ChevronRight className="size-4" />
//           </button>
//           <div className="absolute top-3 left-1/2 -translate-x-1/2 font-mono-eco text-[9px] text-white/60 glass px-2 py-1 rounded-full z-10">
//             {idx + 1} / {images.length}
//           </div>
//         </>
//       )}

//       <div className="absolute bottom-4 left-5 flex items-center gap-2 z-10">
//         <span className="size-2 rounded-full bg-primary pin-glow" />
//         <span className="font-mono-eco text-[9px] tracking-[0.35em] uppercase text-foreground/80">{place}</span>
//       </div>
//     </div>
//   );
// }

// /* ---------- Memory Modal ---------- */
// function MemoryModal({ memory, onClose, onLocate, onDelete, onUpdate }: {
//   memory: Memory;
//   onClose: () => void;
//   onLocate: () => void;
//   onDelete: () => void;
//   onUpdate: (updated: Memory) => void;
// }) {
//   const [confirmDelete, setConfirmDelete] = useState(false);
//   const [editMode, setEditMode]           = useState(false);
//   const [title, setTitle]                 = useState(memory.title);
//   const [body, setBody]                   = useState(memory.body);
//   const [saving, setSaving]               = useState(false);
//   const [shareUrl, setShareUrl]           = useState("");
//   const [sharing, setSharing]             = useState(false);

//   const handleShare = async () => {
//     setSharing(true);
//     try {
//       const res = await memoriesApi.share(memory._id);
//       const url = `${window.location.origin}/shared/${res.data.shareToken}`;
//       setShareUrl(url);
//       await navigator.clipboard.writeText(url);
//       toast.success("Share link copied!");
//     } catch {
//       toast.error("Could not generate share link");
//     } finally {
//       setSharing(false);
//     }
//   };

//   const saveEdit = async () => {
//     if (!title.trim()) return;
//     setSaving(true);
//     try {
//       const res = await memoriesApi.update(memory._id, { title, body });
//       onUpdate(res.data);
//       setEditMode(false);
//     } catch {
//       toast.error("Could not update memory");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Build images array — support both old single image and new multiple images
//   const imgs = memory.images?.length
//     ? memory.images.map(i => i.url)
//     : memory.imageUrl ? [memory.imageUrl] : [];

//   return (
//     <>
//       <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//         className="fixed inset-0 z-40 bg-background/85 backdrop-blur-xl" onClick={onClose} />
//       <motion.div
//         initial={{ opacity: 0, scale: 0.92, y: 30, filter: "blur(12px)" }}
//         animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
//         exit={{ opacity: 0, scale: 0.95, y: 30 }}
//         transition={{ duration: 0.6, ease }}
//         className="fixed inset-x-4 top-16 bottom-24 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[28rem] z-50 glass-strong rounded-3xl overflow-hidden flex flex-col"
//       >
//         {/* Header buttons */}
//         <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
//           {!editMode && (
//             <button onClick={() => setEditMode(true)}
//               className="size-9 rounded-full glass-strong flex items-center justify-center hover:bg-white/10 text-foreground/60 hover:text-foreground transition-colors">
//               <Pencil className="size-3.5" />
//             </button>
//           )}
//           <button onClick={onClose} className="size-9 rounded-full glass-strong flex items-center justify-center hover:bg-white/10">
//             <X className="size-4" />
//           </button>
//         </div>

//         {/* Image carousel */}
//         {imgs.length > 0 && <ImageCarousel images={imgs} place={memory.place} />}

//         <div className="p-6 overflow-y-auto flex-1">
//           {imgs.length === 0 && (
//             <div className="flex items-center gap-2 mb-3">
//               <span className="size-2 rounded-full bg-primary pin-glow" />
//               <span className="font-mono-eco text-[9px] tracking-[0.35em] uppercase text-foreground/60">{memory.place}</span>
//             </div>
//           )}

//           <div className="font-mono-eco text-[9px] tracking-[0.35em] uppercase text-primary mb-2">{memory.date}</div>

//           {editMode ? (
//             <div className="space-y-3">
//               <input value={title} onChange={(e) => setTitle(e.target.value)}
//                 className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-display italic text-2xl placeholder:text-foreground/25 focus:border-primary/60 outline-none transition-colors"
//                 placeholder="Title…" />
//               <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={5}
//                 className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-foreground/30 focus:border-primary/50 outline-none transition-colors resize-none"
//                 placeholder="What was the feeling?" />
//               <div className="flex gap-2 pt-1">
//                 <button onClick={() => { setEditMode(false); setTitle(memory.title); setBody(memory.body); }}
//                   className="flex-1 py-3 rounded-2xl glass text-sm transition-colors hover:bg-white/[0.08]">Cancel</button>
//                 <button onClick={saveEdit} disabled={saving || !title.trim()}
//                   className="flex-1 py-3 rounded-2xl bg-primary text-primary-foreground text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-40 transition-all">
//                   {saving ? <Loader2 className="size-3.5 animate-spin" /> : "Save"}
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <>
//               <h3 className="font-display italic text-3xl leading-tight mb-4">{memory.title}</h3>
//               <p className="text-foreground/65 leading-relaxed">{memory.body}</p>

//               <div className="mt-8 flex flex-col gap-2">
//                 <div className="flex items-center gap-2">
//                   <button onClick={onLocate}
//                     className="flex-1 py-3 rounded-2xl glass hover:bg-white/[0.08] text-sm transition-colors flex items-center justify-center gap-2">
//                     <MapPin className="size-3.5" /> Locate
//                   </button>
//                   <button onClick={handleShare} disabled={sharing}
//                     className="flex-1 py-3 rounded-2xl glass hover:bg-white/[0.08] text-sm transition-colors flex items-center justify-center gap-2">
//                     {sharing ? <Loader2 className="size-3.5 animate-spin" /> : <><Share2 className="size-3.5" /> Share</>}
//                   </button>
//                 </div>

//                 {shareUrl && (
//                   <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10">
//                     <span className="text-[10px] text-foreground/50 truncate flex-1">{shareUrl}</span>
//                     <button onClick={() => { navigator.clipboard.writeText(shareUrl); toast.success("Copied!"); }}
//                       className="text-[10px] text-primary shrink-0">Copy</button>
//                   </div>
//                 )}

//                 <div className="flex items-center gap-2">
//                   {!confirmDelete ? (
//                     <button onClick={() => setConfirmDelete(true)}
//                       className="flex-1 py-3 rounded-2xl glass border border-destructive/40 text-destructive/80 hover:bg-destructive/10 text-sm flex items-center justify-center gap-2 transition-colors">
//                       <X className="size-3.5" /> Delete
//                     </button>
//                   ) : (
//                     <button onClick={onDelete}
//                       className="flex-1 py-3 rounded-2xl bg-destructive text-white text-sm flex items-center justify-center gap-2">
//                       Confirm delete
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </>
//           )}
//         </div>
//       </motion.div>
//     </>
//   );
// }

// /* ---------- Bottom nav ---------- */
// function BottomNav({ tab, setTab, onCreate }: { tab: string; setTab: (t: any) => void; onCreate: () => void }) {
//   const items = [
//     { id: "map",      label: "Map",       icon: MapIcon },
//     { id: "timeline", label: "Chronicle", icon: Clock },
//     { id: "vault",    label: "Vault",     icon: Layers },
//     { id: "me",       label: "Me",        icon: User },
//   ];

//   return (
//     <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 w-[min(92vw,28rem)]">
//       <motion.button onClick={onCreate} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.9 }}
//         className="absolute left-1/2 -translate-x-1/2 -top-7 z-10 size-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-[0_10px_60px_-5px_var(--color-primary)]">
//         <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
//         <Plus className="size-7 relative" />
//       </motion.button>
//       <div className="glass-strong rounded-[2rem] p-1.5 flex items-center justify-between">
//         {items.slice(0, 2).map((it) => <NavItem key={it.id} item={it} active={tab === it.id} onClick={() => setTab(it.id)} />)}
//         <div className="size-14 shrink-0" />
//         {items.slice(2).map((it) => <NavItem key={it.id} item={it} active={tab === it.id} onClick={() => setTab(it.id)} />)}
//       </div>
//     </div>
//   );
// }

// function NavItem({ item, active, onClick }: { item: { id: string; label: string; icon: any }; active: boolean; onClick: () => void }) {
//   const Icon = item.icon;
//   return (
//     <button onClick={onClick} className="relative flex-1 flex flex-col items-center gap-1 py-2.5">
//       {active && <motion.span layoutId="nav-dot" transition={{ type: "spring", stiffness: 400, damping: 30 }} className="absolute top-1 size-1 rounded-full bg-primary pin-glow" />}
//       <Icon className={`size-4 transition-colors ${active ? "text-primary" : "text-foreground/45"}`} />
//       <span className={`font-mono-eco text-[8px] tracking-[0.3em] uppercase transition-colors ${active ? "text-primary" : "text-foreground/40"}`}>{item.label}</span>
//     </button>
//   );
// }

// /* ---------- Place Search ---------- */
// function PlaceSearch({ value, onChange, onCoords }: {
//   value: string;
//   onChange: (v: string) => void;
//   onCoords?: (lat: number, lng: number) => void;
// }) {
//   const [query, setQuery]     = useState(value);
//   const [results, setResults] = useState<string[]>([]);
//   const [open, setOpen]       = useState(false);
//   const timer      = useRef<ReturnType<typeof setTimeout> | null>(null);
//   const serviceRef = useRef<any>(null);
//   const sessionRef = useRef<any>(null);

//   useEffect(() => {
//     const init = () => {
//       const g = (window as any).google;
//       if (g?.maps?.places) {
//         serviceRef.current = new g.maps.places.AutocompleteService();
//         sessionRef.current = new g.maps.places.AutocompleteSessionToken();
//       }
//     };
//     if ((window as any).google?.maps?.places) init();
//     else {
//       const interval = setInterval(() => {
//         if ((window as any).google?.maps?.places) { init(); clearInterval(interval); }
//       }, 300);
//       return () => clearInterval(interval);
//     }
//   }, []);

//   // Sync when parent updates place (e.g. camera location detected)
//   useEffect(() => { setQuery(value); }, [value]);

//   const search = (q: string) => {
//     setQuery(q);
//     onChange(q);
//     if (timer.current) clearTimeout(timer.current);
//     if (q.length < 2) { setResults([]); setOpen(false); return; }
//     timer.current = setTimeout(() => {
//       if (serviceRef.current) {
//         serviceRef.current.getPlacePredictions(
//           { input: q, sessionToken: sessionRef.current },
//           (predictions: any[], status: string) => {
//             if (status === "OK" && predictions?.length) {
//               setResults(predictions.map((p: any) => p.description));
//               setOpen(true);
//               return;
//             }
//             fallbackSearch(q);
//           }
//         );
//       } else {
//         fallbackSearch(q);
//       }
//     }, 300);
//   };

//   const fallbackSearch = async (q: string) => {
//     try {
//       const r = await fetch(
//         `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&limit=5&accept-language=en`,
//         { headers: { "User-Agent": "EchoMap/1.0" } }
//       );
//       const data = await r.json();
//       setResults(data.map((x: any) => x.display_name));
//       setOpen(data.length > 0);
//     } catch { setOpen(false); }
//   };

//   const pick = async (desc: string) => {
//     const short = desc.split(",").slice(0, 3).join(",").trim();
//     setQuery(short);
//     onChange(short);
//     setResults([]);
//     setOpen(false);
//     const g = (window as any).google;
//     if (g?.maps?.places) sessionRef.current = new g.maps.places.AutocompleteSessionToken();
//     if (onCoords) {
//       try {
//         const geo = await fetch(
//           `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(desc)}&format=json&limit=1`,
//           { headers: { "User-Agent": "EchoMap/1.0" } }
//         );
//         const data = await geo.json();
//         if (data?.[0]) onCoords(parseFloat(data[0].lat), parseFloat(data[0].lon));
//       } catch {}
//     }
//   };

//   return (
//     <div className="mt-5 relative">
//       <input
//         value={query}
//         onChange={(e) => search(e.target.value)}
//         placeholder="Search for a place…"
//         autoComplete="off"
//         className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-foreground/30 focus:border-primary/50 outline-none transition-colors"
//       />
//       {open && results.length > 0 && (
//         <div className="absolute z-50 inset-x-0 top-full mt-1 glass-strong rounded-xl overflow-hidden shadow-2xl max-h-52 overflow-y-auto">
//           {results.map((r, i) => (
//             <button key={i} type="button" onClick={() => pick(r)}
//               className="w-full text-left px-4 py-3 text-xs text-foreground/80 hover:bg-white/10 transition-colors border-b border-white/5 last:border-0 flex items-center gap-2">
//               <MapPin className="size-3 text-primary shrink-0" />
//               <span className="line-clamp-2">{r}</span>
//             </button>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// function AvatarUpload({ user }: { user: any }) {
//   const { setAuth } = useStore();
//   const [uploading, setUploading] = useState(false);

//   const handleFile = async (file?: File) => {
//     if (!file) return;
//     setUploading(true);
//     try {
//       const compressed = await imageCompression(file, { maxSizeMB: 0.5, maxWidthOrHeight: 400, useWebWorker: true });
//       const res = await authApi.uploadAvatar(compressed);
//       // Refresh user to get new avatar
//       const me = await authApi.me();
//       setAuth({ ...me.data, avatar: res.data.avatar });
//     } catch {
//       toast.error("Could not update photo");
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <label className="relative cursor-pointer group mb-5">
//       <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
//         onChange={(e) => handleFile(e.target.files?.[0])} />
//       <div className="size-24 rounded-full overflow-hidden glass-strong flex items-center justify-center text-2xl font-display italic relative">
//         {user.avatar ? (
//           <img src={user.avatar} alt="" className="h-full w-full object-cover" />
//         ) : (
//           <span>{user.name?.[0]?.toUpperCase() ?? "?"}</span>
//         )}
//         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
//           {uploading ? <Loader2 className="size-5 animate-spin text-white" /> : <Camera className="size-5 text-white" />}
//         </div>
//       </div>
//     </label>
//   );
// }

// /* ---------- Push Toggle ---------- */
// function PushToggle() {
//   const [enabled, setEnabled] = useState(Notification.permission === "granted");
//   const [loading, setLoading] = useState(false);

//   const toggle = async () => {
//     if (enabled) return;
//     setLoading(true);
//     try {
//       const { data } = await pushApi.getVapidKey();
//       const permission = await Notification.requestPermission();
//       if (permission !== "granted") { toast.error("Permission denied"); return; }
//       const reg = await navigator.serviceWorker.ready;
//       const sub = await reg.pushManager.subscribe({
//         userVisibleOnly: true,
//         applicationServerKey: data.publicKey,
//       });
//       await pushApi.subscribe(sub);
//       setEnabled(true);
//       toast.success("Anniversary reminders enabled!");
//     } catch {
//       toast.error("Could not enable notifications");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!("Notification" in window) || !("serviceWorker" in navigator)) return null;

//   return (
//     <button onClick={toggle} disabled={enabled || loading}
//       className="mt-3 w-full py-3 rounded-2xl glass border border-white/10 text-sm text-foreground/60 hover:text-foreground flex items-center justify-center gap-2 transition-colors disabled:opacity-50">
//       {loading ? <Loader2 className="size-4 animate-spin" /> : enabled ? "✓ Anniversary reminders on" : "Enable anniversary reminders"}
//     </button>
//   );
// }


import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import {
  Plus, Map as MapIcon, Layers, Clock, User,
  ArrowLeft, X, Heart, Coffee, Music, Mountain,
  Camera, Sparkles, Upload, MapPin, LogOut, Loader2,
  Smile, CloudRain, Moon, HelpCircle, Star, Zap, Sun,
  Pencil, Share2, ChevronLeft, ChevronRight, Globe, Lock,
} from "lucide-react";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";
import { AmbientField } from "@/components/landing/AmbientField";
import { RealMapView } from "../map/MapView";
import { AuthModal } from "@/components/auth/AuthModal";
import { useStore } from "@/lib/store";
import imageCompression from "browser-image-compression";
import { authApi, memoriesApi, pushApi, type Memory } from "@/lib/api";



type Category = "love" | "café" | "music" | "wander" | "frame" | "happy" | "sad" | "depressed" | "confused" | "grateful" | "anxious";

const CATEGORIES: { id: Category; label: string; icon: typeof Heart; tint: string }[] = [
  { id: "love",      label: "Love",      icon: Heart,      tint: "from-rose-400/30 to-rose-400/0" },
  { id: "café",      label: "Café",      icon: Coffee,     tint: "from-amber-400/30 to-amber-400/0" },
  { id: "music",     label: "Music",     icon: Music,      tint: "from-violet-400/30 to-violet-400/0" },
  { id: "wander",    label: "Wander",    icon: Mountain,   tint: "from-teal-400/30 to-teal-400/0" },
  { id: "frame",     label: "Frame",     icon: Camera,     tint: "from-blue-400/30 to-blue-400/0" },
  { id: "happy",     label: "Happy",     icon: Smile,      tint: "from-yellow-400/30 to-yellow-400/0" },
  { id: "sad",       label: "Sad",       icon: CloudRain,  tint: "from-sky-400/30 to-sky-400/0" },
  { id: "depressed", label: "Low",       icon: Moon,       tint: "from-indigo-400/30 to-indigo-400/0" },
  { id: "confused",  label: "Confused",  icon: HelpCircle, tint: "from-orange-400/30 to-orange-400/0" },
  { id: "grateful",  label: "Grateful",  icon: Star,       tint: "from-pink-400/30 to-pink-400/0" },
  { id: "anxious",   label: "Anxious",   icon: Zap,        tint: "from-red-400/30 to-red-400/0" },
];

const ease = [0.16, 1, 0.3, 1] as const;
const GMAPS_KEY = "AIzaSyAlF4o6kyCOvsjD0M-8HzlVETIhQSeK_SE";

// FIND:
// async function reverseGeocode(lat: number, lng: number): Promise<string> {
//   try {
//     const r = await fetch(
//       `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GMAPS_KEY}`
//     );
//     const geo = await r.json();
//     if (geo.results?.[0]) {
//       const components = geo.results[0].address_components;
//       const get = (type: string) =>
//         components.find((c: any) => c.types.includes(type))?.long_name || "";
//       return [
//         get("route") || get("sublocality_level_1") || get("neighborhood"),
//         get("locality") || get("administrative_area_level_2"),
//         get("administrative_area_level_1"),
//         get("country"),
//       ].filter(Boolean).join(", ");
//     }
//   } catch {}
//   return "";
// }

// REPLACE WITH:
async function reverseGeocode(lat: number, lng: number): Promise<string> {
  // Try Google first
  try {
    const r = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GMAPS_KEY}`
    );
    const geo = await r.json();
    if (geo.results?.[0]) {
      const components = geo.results[0].address_components;
      const get = (type: string) =>
        components.find((c: any) => c.types.includes(type))?.long_name || "";
      const name = [
        get("route") || get("sublocality_level_1") || get("neighborhood"),
        get("locality") || get("administrative_area_level_2"),
        get("administrative_area_level_1"),
        get("country"),
      ].filter(Boolean).join(", ");
      if (name) return name;
    }
  } catch {}

  // Fallback to Nominatim
  try {
    const r = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
      { headers: { "User-Agent": "EchoMap/1.0" } }
    );
    const geo = await r.json();
    const a = geo.address || {};
    return [
      a.road || a.pedestrian || a.suburb || "",
      a.city || a.town || a.village || a.county || "",
      a.country || "",
    ].filter(Boolean).join(", ");
  } catch {}

  return "";
}

export function AppShell() {
  const { user, memories, isAuthLoading, setAuth, clearAuth, setMemories, addMemory, removeMemory, setAuthLoading, isDark, toggleTheme } = useStore();
  const [tab, setTab]                         = useState<"map" | "timeline" | "vault" | "me">("map");
  const [composer, setComposer]               = useState<{ lat: number; lng: number } | null>(null);
  const [selected, setSelected]               = useState<Memory | null>(null);
  const [showAuth, setShowAuth]               = useState(false);
  const [focusPin, setFocusPin]               = useState<{ lat: number; lng: number } | null>(null);
  const [loadingMemories, setLoadingMemories] = useState(false);
  const [showGlobal, setShowGlobal]           = useState(true);
  const [globalMemories, setGlobalMemories]   = useState<Memory[]>([]);
  const resetMapRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    authApi.me()
      .then((res) => setAuth(res.data))
      .catch(() => clearAuth())
      .finally(() => setAuthLoading(false));
  }, []);

  useEffect(() => {
    if (!user) return;
    setLoadingMemories(true);
    memoriesApi.getAll()
      .then((res) => setMemories(res.data))
      .catch(() => toast.error("Could not load memories"))
      .finally(() => setLoadingMemories(false));
  }, [user]);

  // Load global memories for map view
  useEffect(() => {
    if (!user) return;
    memoriesApi.getGlobalAuth()
      .then((res) => setGlobalMemories(res.data))
      .catch(() => {});
  }, [user]);

  const handleMapTap = (lat: number, lng: number) => {
    if (!user) { setShowAuth(true); return; }
    setComposer({ lat, lng });
  };

  const handleDeleteMemory = async (id: string) => {
    try {
      await memoriesApi.delete(id);
      removeMemory(id);
      setGlobalMemories(prev => prev.filter(m => m._id !== id));
      setSelected(null);
      toast.success("Memory removed");
    } catch {
      toast.error("Could not delete memory");
    }
  };

  // Combined map memories: own + global (deduped)
  const mapMemories = showGlobal
    ? [
        ...memories,
        ...globalMemories.filter(g => !memories.find(m => m._id === g._id)),
      ]
    : memories;

  if (isAuthLoading) {
    return (
      <div className="h-[100svh] w-screen bg-background flex items-center justify-center">
        <Loader2 className="size-6 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className={`${isDark ? "dark" : "app-theme-light"} relative h-[100svh] w-screen overflow-hidden bg-background text-foreground font-sans`}>
      <Toaster
        position="top-center"
        toastOptions={{
          style: { background: "oklch(0.17 0.04 270)", color: "oklch(0.96 0.01 240)", border: "1px solid oklch(0.96 0.01 240 / 0.12)" },
        }}
      />

      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 pt-5 pb-4">
        <Link to="/" className="size-10 rounded-full glass-strong flex items-center justify-center hover:bg-white/10 transition-colors">
          <ArrowLeft className="size-4" />
        </Link>
        <div className="flex flex-col items-center">
          <div className="font-display italic text-xl leading-none">EchoMap</div>
          <div className="font-mono-eco text-[8px] tracking-[0.4em] uppercase text-foreground/50 mt-1">
            {memories.length} memories anchored
          </div>
        </div>
        <div className="flex items-center gap-2">
          {tab === "map" && user && (
            <>
              {/* Global toggle on map */}
              <button
                onClick={() => setShowGlobal(v => !v)}
                title={showGlobal ? "Showing global memories" : "Only your memories"}
                className={`size-10 rounded-full glass-strong flex items-center justify-center transition-colors ${showGlobal ? "text-secondary" : "text-foreground/40"}`}
              >
                <Globe className="size-4" />
              </button>
              <button
                onClick={() => resetMapRef.current?.()}
                className="h-8 px-3 rounded-full glass-strong text-[10px] font-mono-eco tracking-[0.25em] uppercase text-foreground/70 hover:text-foreground hover:bg-white/10 transition-colors"
              >
                Reset
              </button>
            </>
          )}
          <button
            onClick={toggleTheme}
            className="size-10 rounded-full glass-strong flex items-center justify-center hover:bg-white/10 transition-colors text-foreground/70 hover:text-foreground"
          >
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button
            onClick={() => user ? setTab("me") : setShowAuth(true)}
            className="size-10 rounded-full glass-strong flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <User className="size-4" />
          </button>
        </div>
      </header>

      {/* Main views */}
      <AnimatePresence mode="wait">
        {tab === "map" && (
          <motion.div key="map" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
            {user ? (
              <RealMapView
                memories={mapMemories}
                onTap={handleMapTap}
                onPinClick={(m: Memory) => { setSelected(m); setFocusPin({ lat: m.lat, lng: m.lng }); }}
                focusPin={focusPin}
                onResetRef={(fn: () => void) => { resetMapRef.current = fn; }}
                isDark={isDark}
              />
            ) : (
              <GuestMapPlaceholder onSignIn={() => setShowAuth(true)} />
            )}

            {user && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 1, ease }}
                className="pointer-events-none absolute bottom-32 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-full font-mono-eco text-[9px] tracking-[0.35em] uppercase text-foreground/55"
              >
                Tap map to drop a pin
              </motion.div>
            )}

            {loadingMemories && (
              <div className="absolute top-20 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-full flex items-center gap-2 text-xs text-foreground/60">
                <Loader2 className="size-3 animate-spin" /> Loading memories…
              </div>
            )}
          </motion.div>
        )}
        {tab === "timeline" && <TimelineView key="t" memories={memories} onOpen={setSelected} />}
        {tab === "vault"    && <VaultView    key="v" memories={memories} onOpen={setSelected} />}
        {tab === "me"       && (
          <MeView key="m" memories={memories} user={user}
            onSignIn={() => setShowAuth(true)}
            onSignOut={async () => {
              try { await authApi.logout(); } catch {}
              clearAuth();
              setTab("map");
            }}
          />
        )}
      </AnimatePresence>

      <BottomNav tab={tab} setTab={setTab} onCreate={() => user ? setComposer({ lat: 20, lng: 0 }) : setShowAuth(true)} />

      <AnimatePresence>
        {composer && (
          <Composer
            key="composer"
            onClose={() => setComposer(null)}
            onSave={(m) => {
              addMemory(m);
              if (m.isPublic) setGlobalMemories(prev => [m, ...prev]);
              setComposer(null);
            }}
            coords={composer}
            fromPlus={composer.lat === 20 && composer.lng === 0}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selected && (
          <MemoryModal
            memory={selected}
            onClose={() => setSelected(null)}
            onLocate={() => { setFocusPin({ lat: selected.lat, lng: selected.lng }); setTab("map"); setSelected(null); }}
            onDelete={() => handleDeleteMemory(selected._id)}
            onUpdate={(updated) => {
              setMemories(memories.map((m) => m._id === updated._id ? updated : m));
              setSelected(updated);
              toast.success("Memory updated");
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAuth && <AuthModal key="auth" onClose={() => setShowAuth(false)} />}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Guest placeholder ---------- */
function GuestMapPlaceholder({ onSignIn }: { onSignIn: () => void }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-8 text-center">
      <AmbientField count={30} />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[35rem] rounded-full bg-accent/15 blur-[140px]" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="relative z-10 max-w-xs">
        <MapPin className="size-8 text-primary mx-auto mb-5" />
        <h2 className="font-display italic text-3xl mb-3">Your map is waiting.</h2>
        <p className="text-sm text-foreground/50 mb-6">Sign in to drop your first pin and build your living atlas.</p>
        <button onClick={onSignIn} className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium shadow-[0_8px_40px_-8px_var(--color-primary)] hover:scale-[1.03] transition-all">
          Sign in / Sign up
        </button>
      </motion.div>
    </div>
  );
}

/* ---------- Timeline ---------- */
function TimelineView({ memories, onOpen }: { memories: Memory[]; onOpen: (m: Memory) => void }) {
  const [q, setQ] = useState("");
  const filtered = q.trim()
    ? memories.filter((m) =>
        m.title.toLowerCase().includes(q.toLowerCase()) ||
        m.place.toLowerCase().includes(q.toLowerCase()) ||
        (m.body?.toLowerCase() || "").includes(q.toLowerCase())
      )
    : memories;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.5, ease }} className="absolute inset-0 pt-24 pb-32 px-6 overflow-y-auto">
      <div className="max-w-md mx-auto">
        <div className="font-mono-eco text-[10px] tracking-[0.4em] uppercase text-secondary mb-2">◦ Chronicle</div>
        <h2 className="font-display italic text-4xl mb-5">A walk through time.</h2>
        <div className="relative mb-8">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search memories…"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 pr-10 text-sm placeholder:text-foreground/30 focus:border-primary/50 outline-none transition-colors" />
          {q && (
            <button onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground/70">
              <X className="size-4" />
            </button>
          )}
        </div>
        {filtered.length === 0 && (
          <p className="text-foreground/40 text-sm">{q ? "No memories match your search." : "No memories yet. Drop a pin on the map."}</p>
        )}
        <div className="relative">
          <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-accent/40 to-transparent" />
          {filtered.map((m, i) => (
            <motion.button key={m._id} onClick={() => onOpen(m)}
              initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease, delay: i * 0.08 }}
              className="relative flex gap-5 mb-8 text-left w-full group">
              <span className="relative z-10 mt-1.5 size-2.5 rounded-full bg-primary pin-glow shrink-0 ml-[7px]" />
              <div className="flex-1 glass rounded-2xl p-4 hover:bg-white/[0.07] transition-colors">
                <div className="font-mono-eco text-[9px] tracking-[0.3em] uppercase text-primary mb-1">{m.date}</div>
                <div className="font-display italic text-xl">{m.title}</div>
                <div className="text-xs text-foreground/45 mt-1">{m.place}</div>
                {m.isPublic && <div className="mt-1 inline-flex items-center gap-1 font-mono-eco text-[8px] uppercase tracking-[0.2em] text-secondary"><Globe className="size-2.5" /> Public</div>}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- Vault ---------- */
function VaultView({ memories, onOpen }: { memories: Memory[]; onOpen: (m: Memory) => void }) {
  const withImages = memories.filter((m) => m.imageUrl || m.images?.length);
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.5, ease }} className="absolute inset-0 pt-24 pb-32 px-5 overflow-y-auto">
      <div className="font-mono-eco text-[10px] tracking-[0.4em] uppercase text-secondary mb-2">◦ The Vault</div>
      <h2 className="font-display italic text-4xl mb-8">Every light, kept.</h2>
      {withImages.length === 0 && <p className="text-foreground/40 text-sm">No photo memories yet. Add an image when anchoring a memory.</p>}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-10">
        {withImages.map((m, i) => {
          const thumb = m.images?.[0]?.url || m.imageUrl || "";
          const count = m.images?.length ?? (m.imageUrl ? 1 : 0);
          return (
            <motion.button key={m._id} onClick={() => onOpen(m)}
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease, delay: i * 0.06 }}
              className="group relative aspect-[3/4] rounded-xl overflow-hidden glass text-left">
              {thumb ? (
                <img src={thumb} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-accent/40 to-primary/20" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <div className="font-mono-eco text-[8px] tracking-[0.3em] uppercase text-primary mb-0.5">{m.date}</div>
                <div className="font-display italic text-xs leading-tight">{m.title}</div>
              </div>
              <span className="absolute top-2 right-2 size-2 rounded-full bg-primary pin-glow" />
              {count > 1 && (
                <div className="absolute top-2 left-2 glass px-1.5 py-0.5 rounded-full font-mono-eco text-[8px] text-foreground/70">{count}</div>
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

/* ---------- Me ---------- */
function MeView({ memories, user, onSignIn, onSignOut }: { memories: Memory[]; user: any; onSignIn: () => void; onSignOut: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.5, ease }} className="absolute inset-0 pt-24 pb-32 px-6 overflow-y-auto">
      <div className="max-w-md mx-auto">
        {!user ? (
          <div className="text-center mt-20">
            <p className="text-foreground/50 mb-6">Sign in to see your profile.</p>
            <button onClick={onSignIn} className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium">Sign in</button>
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center text-center">
              <AvatarUpload user={user} />
              <h2 className="font-display italic text-3xl mb-1">{user.name}</h2>
              <div className="font-mono-eco text-[10px] tracking-[0.4em] uppercase text-foreground/40">{user.email}</div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-10">
              {[
                { k: memories.length, l: "Pins" },
                { k: memories.filter((m) => m.imageUrl || m.images?.length).length, l: "Photos" },
                { k: new Set(memories.map((m) => m.category)).size, l: "Moods" },
              ].map((s) => (
                <div key={s.l} className="glass rounded-2xl py-5 text-center">
                  <div className="font-display italic text-3xl">{s.k}</div>
                  <div className="font-mono-eco text-[9px] tracking-[0.3em] uppercase text-foreground/40 mt-1">{s.l}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div className="glass rounded-2xl py-5 text-center">
                <div className="font-display italic text-3xl">{(() => {
                  if (memories.length === 0) return 0;
                  const dates = [...new Set(memories.map((m) => m.date))].sort().reverse();
                  let streak = 1;
                  for (let i = 0; i < dates.length - 1; i++) {
                    const a = new Date(dates[i]);
                    const b = new Date(dates[i + 1]);
                    if ((a.getTime() - b.getTime()) / (1000 * 60 * 60 * 24) <= 1) streak++; else break;
                  }
                  return streak;
                })()}</div>
                <div className="font-mono-eco text-[9px] tracking-[0.3em] uppercase text-foreground/40 mt-1">Day streak</div>
              </div>
              <div className="glass rounded-2xl py-5 text-center">
                <div className="font-display italic text-3xl">
                  {new Set(memories.map((m) => m.place.split(",").pop()?.trim())).size}
                </div>
                <div className="font-mono-eco text-[9px] tracking-[0.3em] uppercase text-foreground/40 mt-1">Countries</div>
              </div>
            </div>

            <div className="glass rounded-2xl py-4 text-center mt-3">
              <div className="font-mono-eco text-[9px] tracking-[0.3em] uppercase text-foreground/40">
                Member since {new Date(user.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
              </div>
            </div>

            <button onClick={onSignOut} className="mt-10 w-full py-3 rounded-2xl glass border border-white/10 text-sm text-foreground/60 hover:text-foreground flex items-center justify-center gap-2 transition-colors">
              <LogOut className="size-4" /> Sign out
            </button>
            <PushToggle />
          </>
        )}
      </div>
    </motion.div>
  );
}

/* ---------- Composer ---------- */
function Composer({ onClose, onSave, coords, fromPlus = false }: {
  onClose: () => void;
  onSave: (m: Memory) => void;
  coords: { lat: number; lng: number };
  fromPlus?: boolean;
}) {
  const [title, setTitle]               = useState("");
  const [body, setBody]                 = useState("");
  const [place, setPlace]               = useState("");
  const [category, setCategory]         = useState<Category>("love");
  const [photos, setPhotos]             = useState<File[]>([]);
  const [previews, setPreviews]         = useState<string[]>([]);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [saving, setSaving]             = useState(false);
  const [isPublic, setIsPublic]         = useState(false);
  const [composerCoords, setComposerCoords] = useState(coords);

  // Confirmation countdown state
  const [showConfirm, setShowConfirm]   = useState(false);
  const [countdown, setCountdown]       = useState(8);
  const countdownRef                    = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!coords || fromPlus) return;
    reverseGeocode(coords.lat, coords.lng).then(name => { if (name) setPlace(name); });
  }, [coords]);

  // Start countdown when confirm dialog opens
  useEffect(() => {
    if (!showConfirm) { setCountdown(8); if (countdownRef.current) clearInterval(countdownRef.current); return; }
    countdownRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) { clearInterval(countdownRef.current!); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => { if (countdownRef.current) clearInterval(countdownRef.current); };
  }, [showConfirm]);

  const handleFile = async (file?: File) => {
    if (!file) return;
    try {
      const compressed = await imageCompression(file, { maxSizeMB: 1, maxWidthOrHeight: 1200, useWebWorker: true });
      setPhotos(prev => [...prev, compressed]);
      setPreviews(prev => [...prev, URL.createObjectURL(compressed)]);
    } catch {
      setPhotos(prev => [...prev, file]);
      setPreviews(prev => [...prev, URL.createObjectURL(file)]);
    }
  };

  const handleCameraCapture = async (file?: File) => {
    if (!file) return;
    const locationPromise = new Promise<{ lat: number; lng: number } | null>((resolve) => {
      if (!navigator.geolocation) { resolve(null); return; }
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => resolve(null),
        { timeout: 8000, maximumAge: 0 }
      );
    });
    await handleFile(file);
    const location = await locationPromise;
    if (location) {
      setComposerCoords(location);
      const name = await reverseGeocode(location.lat, location.lng);
      if (name) setPlace(name);
      toast.success("Location detected!");
    }
  };

  const removePhoto = (idx: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== idx));
    setPreviews(prev => prev.filter((_, i) => i !== idx));
    setPreviewIndex(prev => Math.max(0, prev - (idx <= prev ? 1 : 0)));
  };

  const doSave = async () => {
    setSaving(true);
    setShowConfirm(false);
    try {
      const fd = new FormData();
      fd.append("title", title);
      fd.append("body", body);
      fd.append("place", place || "Unknown place");
      fd.append("category", category);
      fd.append("lat", String(composerCoords.lat));
      fd.append("lng", String(composerCoords.lng));
      fd.append("date", new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }));
      fd.append("isPublic", String(isPublic));
      photos.forEach(p => fd.append("images", p));

      const res = await memoriesApi.create(fd);
      onSave(res.data);
      toast.success(isPublic ? "Memory shared with the world!" : "Memory anchored!");
    } catch {
      toast.error("Could not save memory");
    } finally {
      setSaving(false);
    }
  };

  const handleSave = () => {
    if (!title.trim()) return;
    // FIND:
// const coordsUnchanged = composerCoords.lat === 20 && composerCoords.lng === 0;
// if (fromPlus && coordsUnchanged && !place.trim()) {
//   toast.error("Please search and select a location first");
//   return;
// }

// REPLACE WITH:
const coordsUnchanged = (composerCoords.lat === 20 && composerCoords.lng === 0)
  || (composerCoords.lat === 0.001 && composerCoords.lng === 0.001);
if (fromPlus && coordsUnchanged) {
  if (!place.trim()) {
    toast.error("Please search and select a location first");
  } else {
    toast.error("Could not find coordinates for that location. Try a more specific place name.");
  }
  return;
}
    if (isPublic) {
      // Show confirmation dialog with countdown
      setShowConfirm(true);
    } else {
      doSave();
    }
  };

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm" onClick={onClose} />

      {/* Public memory confirmation dialog */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-[60] max-w-sm mx-auto"
          >
            <div className="glass-strong rounded-3xl p-7 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)]">
              <div className="flex items-center gap-3 mb-4">
                <Globe className="size-5 text-secondary" />
                <h3 className="font-display italic text-xl">Make this public?</h3>
              </div>
              <p className="text-sm text-foreground/60 leading-relaxed mb-2">
                This memory will be visible to <strong className="text-foreground/80">everyone</strong> on EchoMap — anonymously, without your name or profile.
              </p>
              <p className="text-sm text-foreground/60 leading-relaxed mb-6">
                It will appear on the global map and may be featured on the homepage. You can delete it at any time.
              </p>
              <div className="flex gap-3">
                <button onClick={() => setShowConfirm(false)}
                  className="flex-1 py-3 rounded-2xl glass text-sm transition-colors hover:bg-white/[0.08]">
                  Cancel
                </button>
                <button
                  onClick={doSave}
                  disabled={countdown > 0}
                  className="flex-1 py-3 rounded-2xl bg-secondary text-background text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
                >
                  {countdown > 0 ? `Wait ${countdown}s` : "Yes, share it"}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
        transition={{ duration: 0.55, ease }}
        drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.4 }}
        onDragEnd={(_, info) => info.offset.y > 120 && onClose()}
        className="fixed inset-x-0 bottom-0 z-50 max-h-[92svh]"
      >
        <div className="glass-strong rounded-t-[2rem] shadow-[0_-30px_80px_-20px_rgba(0,0,0,0.6)] px-6 pt-3 overflow-y-auto max-h-[92svh]"
          style={{ paddingBottom: "max(32px, env(safe-area-inset-bottom))" }}>
          <div className="w-10 h-1 bg-foreground/20 rounded-full mx-auto mb-5" />
          <div className="flex items-center justify-between mb-1">
            <div>
              <div className="font-display italic text-2xl">New Memory</div>
              <div className="font-mono-eco text-[9px] tracking-[0.35em] uppercase text-secondary mt-1">
                {composerCoords.lat.toFixed(4)}° / {composerCoords.lng.toFixed(4)}°
              </div>
            </div>
            <button onClick={onClose} className="size-9 rounded-full glass flex items-center justify-center hover:bg-white/10"><X className="size-4" /></button>
          </div>

          {/* Privacy toggle */}
          <div className="mt-4 flex items-center justify-between glass rounded-2xl px-4 py-3">
            <div className="flex items-center gap-2">
              {isPublic ? <Globe className="size-4 text-secondary" /> : <Lock className="size-4 text-foreground/50" />}
              <div>
                <div className="text-sm font-medium">{isPublic ? "Public" : "Private"}</div>
                <div className="font-mono-eco text-[8px] tracking-[0.2em] uppercase text-foreground/40">
                  {isPublic ? "Visible to everyone, anonymously" : "Only visible to you"}
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsPublic(v => !v)}
              className={`relative w-11 h-6 rounded-full transition-colors ${isPublic ? "bg-secondary" : "bg-foreground/20"}`}
            >
              <span className={`absolute top-1 size-4 rounded-full bg-white shadow transition-transform ${isPublic ? "translate-x-6" : "translate-x-1"}`} />
            </button>
          </div>

          {/* Category */}
          <div className="mt-5">
            <div className="font-mono-eco text-[9px] tracking-[0.3em] uppercase text-foreground/40 mb-3">The feeling</div>
            <div className="flex gap-2 overflow-x-auto -mx-2 px-2 pb-1 no-scrollbar">
              {CATEGORIES.map((c) => {
                const Icon = c.icon;
                const active = category === c.id;
                return (
                  <motion.button key={c.id} onClick={() => setCategory(c.id)} whileTap={{ scale: 0.92 }} animate={{ scale: active ? 1.04 : 1 }}
                    className={`relative shrink-0 px-4 py-2.5 rounded-2xl border flex items-center gap-2 transition-all overflow-hidden ${active ? "border-primary/50 bg-primary/15 text-foreground" : "border-white/10 bg-white/5 text-foreground/70 hover:text-foreground"}`}>
                    {active && <motion.span layoutId="cat-bg" className={`absolute inset-0 bg-gradient-to-br ${c.tint}`} />}
                    <Icon className="size-3.5 relative z-10" />
                    <span className="relative z-10 text-xs font-medium">{c.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="mt-6">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Give it a name…"
              className="w-full bg-transparent font-display italic text-2xl placeholder:text-foreground/25 border-b border-foreground/10 focus:border-primary/60 outline-none py-2 transition-colors" />
          </div>

          <PlaceSearch value={place} onChange={setPlace} onCoords={(lat, lng) => setComposerCoords({ lat, lng })} />

          <div className="mt-3">
            <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="What was the feeling?" rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-foreground/30 focus:border-primary/50 outline-none transition-colors resize-none" />
          </div>

          {/* Photo section */}
          <div className="mt-3">
            <AnimatePresence mode="wait">
              {previews.length > 0 ? (
                <motion.div key="preview" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10">
                  <img src={previews[previewIndex]} alt="" className="h-full w-full object-cover" />
                  {previews.length > 1 && (
                    <>
                      <button type="button" onClick={() => setPreviewIndex(i => Math.max(0, i - 1))} disabled={previewIndex === 0}
                        className="absolute left-2 top-1/2 -translate-y-1/2 size-8 rounded-full glass-strong flex items-center justify-center disabled:opacity-30">
                        <ChevronLeft className="size-4" />
                      </button>
                      <button type="button" onClick={() => setPreviewIndex(i => Math.min(previews.length - 1, i + 1))} disabled={previewIndex === previews.length - 1}
                        className="absolute right-10 top-1/2 -translate-y-1/2 size-8 rounded-full glass-strong flex items-center justify-center disabled:opacity-30">
                        <ChevronRight className="size-4" />
                      </button>
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono-eco text-[9px] text-white/60 glass px-2 py-0.5 rounded-full">
                        {previewIndex + 1} / {previews.length}
                      </div>
                    </>
                  )}
                  <button type="button" onClick={() => removePhoto(previewIndex)}
                    className="absolute top-2 right-2 size-8 rounded-full glass-strong flex items-center justify-center hover:bg-destructive/80">
                    <X className="size-3.5" />
                  </button>
                  {/* Add more — gallery */}
                  <label className="absolute top-2 left-2 cursor-pointer">
                    <input type="file" accept="image/*" multiple className="absolute inset-0 opacity-0 cursor-pointer w-px h-px"
                      onChange={(e) => Array.from(e.target.files || []).forEach(f => handleFile(f))} />
                    <div className="size-8 rounded-full glass-strong flex items-center justify-center hover:bg-white/20"><Upload className="size-3.5" /></div>
                  </label>
                  {/* Add more — camera */}
                  <label className="absolute top-2 left-10 cursor-pointer">
                    <input type="file" accept="image/*" capture="environment" className="absolute inset-0 opacity-0 cursor-pointer w-px h-px"
                      onChange={(e) => handleCameraCapture(e.target.files?.[0])} />
                    <div className="size-8 rounded-full glass-strong flex items-center justify-center hover:bg-white/20"><Camera className="size-3.5" /></div>
                  </label>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 gap-2">
                  <label className="relative cursor-pointer">
                    <input type="file" accept="image/*" multiple className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={(e) => Array.from(e.target.files || []).forEach(f => handleFile(f))} />
                    <div className="flex flex-col items-center justify-center gap-2 py-6 rounded-xl border border-dashed border-white/15 bg-white/[0.03] text-foreground/50 hover:border-primary/40 hover:text-foreground/80 transition-colors">
                      <Upload className="size-5" />
                      <span className="font-mono-eco text-[9px] tracking-[0.3em] uppercase">Gallery</span>
                    </div>
                  </label>
                  <label className="relative cursor-pointer">
                    <input type="file" accept="image/*" capture="environment" className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={(e) => handleCameraCapture(e.target.files?.[0])} />
                    <div className="flex flex-col items-center justify-center gap-2 py-6 rounded-xl border border-dashed border-white/15 bg-white/[0.03] text-foreground/50 hover:border-primary/40 hover:text-foreground/80 transition-colors">
                      <Camera className="size-5" />
                      <span className="font-mono-eco text-[9px] tracking-[0.3em] uppercase">Camera</span>
                    </div>
                  </label>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button disabled={!title.trim() || saving} onClick={handleSave}
            className="mt-6 w-full py-4 rounded-2xl bg-primary text-primary-foreground font-medium flex items-center justify-center gap-2 disabled:opacity-40 shadow-[0_8px_40px_-8px_var(--color-primary)] hover:scale-[1.01] active:scale-[0.99] transition-all">
            {saving ? <Loader2 className="size-4 animate-spin" /> : <><Sparkles className="size-4" /> Anchor to map</>}
          </button>
        </div>
      </motion.div>
    </>
  );
}

/* ---------- Image Carousel ---------- */
function ImageCarousel({ images, place }: { images: string[]; place: string }) {
  const [idx, setIdx] = useState(0);
  return (
    <div className="relative w-full shrink-0">
      <motion.img key={idx} src={images[idx]} alt=""
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
        className="w-full object-contain max-h-[55vh]" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent pointer-events-none" />
      {images.length > 1 && (
        <>
          <button onClick={() => setIdx(i => Math.max(0, i - 1))} disabled={idx === 0}
            className="absolute left-3 top-1/2 -translate-y-1/2 size-8 rounded-full glass-strong flex items-center justify-center disabled:opacity-30 z-10">
            <ChevronLeft className="size-4" />
          </button>
          <button onClick={() => setIdx(i => Math.min(images.length - 1, i + 1))} disabled={idx === images.length - 1}
            className="absolute right-3 top-1/2 -translate-y-1/2 size-8 rounded-full glass-strong flex items-center justify-center disabled:opacity-30 z-10">
            <ChevronRight className="size-4" />
          </button>
          <div className="absolute top-3 left-1/2 -translate-x-1/2 font-mono-eco text-[9px] text-white/60 glass px-2 py-1 rounded-full z-10">
            {idx + 1} / {images.length}
          </div>
        </>
      )}
      <div className="absolute bottom-4 left-5 flex items-center gap-2 z-10">
        <span className="size-2 rounded-full bg-primary pin-glow" />
        <span className="font-mono-eco text-[9px] tracking-[0.35em] uppercase text-foreground/80">{place}</span>
      </div>
    </div>
  );
}

/* ---------- Memory Modal ---------- */
function MemoryModal({ memory, onClose, onLocate, onDelete, onUpdate }: {
  memory: Memory;
  onClose: () => void;
  onLocate: () => void;
  onDelete: () => void;
  onUpdate: (updated: Memory) => void;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [editMode, setEditMode]           = useState(false);
  const [title, setTitle]                 = useState(memory.title);
  const [body, setBody]                   = useState(memory.body);
  const [saving, setSaving]               = useState(false);
  const [shareUrl, setShareUrl]           = useState("");
  const [sharing, setSharing]             = useState(false);

  const handleShare = async () => {
    setSharing(true);
    try {
      const res = await memoriesApi.share(memory._id);
      const url = `${window.location.origin}/shared/${res.data.shareToken}`;
      setShareUrl(url);
      await navigator.clipboard.writeText(url);
      toast.success("Share link copied!");
    } catch {
      toast.error("Could not generate share link");
    } finally {
      setSharing(false);
    }
  };

  const saveEdit = async () => {
    if (!title.trim()) return;
    setSaving(true);
    try {
      const res = await memoriesApi.update(memory._id, { title, body });
      onUpdate(res.data);
      setEditMode(false);
    } catch {
      toast.error("Could not update memory");
    } finally {
      setSaving(false);
    }
  };

  const imgs = memory.images?.length
    ? memory.images.map(i => i.url)
    : memory.imageUrl ? [memory.imageUrl] : [];

  // Global memories (no userId on them) can't be edited/deleted by viewer
  const isOwn = !!memory.userId;

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-40 bg-background/85 backdrop-blur-xl" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 30, filter: "blur(12px)" }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ duration: 0.6, ease }}
        className="fixed inset-x-4 top-16 bottom-24 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[28rem] z-50 glass-strong rounded-3xl overflow-hidden flex flex-col"
      >
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
          {isOwn && !editMode && (
            <button onClick={() => setEditMode(true)}
              className="size-9 rounded-full glass-strong flex items-center justify-center hover:bg-white/10 text-foreground/60 hover:text-foreground transition-colors">
              <Pencil className="size-3.5" />
            </button>
          )}
          <button onClick={onClose} className="size-9 rounded-full glass-strong flex items-center justify-center hover:bg-white/10">
            <X className="size-4" />
          </button>
        </div>

        {imgs.length > 0 && <ImageCarousel images={imgs} place={memory.place} />}

        <div className="p-6 overflow-y-auto flex-1">
          {imgs.length === 0 && (
            <div className="flex items-center gap-2 mb-3">
              <span className="size-2 rounded-full bg-primary pin-glow" />
              <span className="font-mono-eco text-[9px] tracking-[0.35em] uppercase text-foreground/60">{memory.place}</span>
            </div>
          )}

          {memory.isPublic && (
            <div className="inline-flex items-center gap-1.5 mb-3 font-mono-eco text-[8px] uppercase tracking-[0.2em] text-secondary glass px-2.5 py-1 rounded-full">
              <Globe className="size-3" /> Anonymous · Public memory
            </div>
          )}

          {memory.date && (
            <div className="font-mono-eco text-[9px] tracking-[0.35em] uppercase text-primary mb-2">{memory.date}</div>
          )}

          {editMode ? (
            <div className="space-y-3">
              <input value={title} onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-display italic text-2xl placeholder:text-foreground/25 focus:border-primary/60 outline-none transition-colors"
                placeholder="Title…" />
              <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={5}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-foreground/30 focus:border-primary/50 outline-none transition-colors resize-none"
                placeholder="What was the feeling?" />
              <div className="flex gap-2 pt-1">
                <button onClick={() => { setEditMode(false); setTitle(memory.title); setBody(memory.body); }}
                  className="flex-1 py-3 rounded-2xl glass text-sm transition-colors hover:bg-white/[0.08]">Cancel</button>
                <button onClick={saveEdit} disabled={saving || !title.trim()}
                  className="flex-1 py-3 rounded-2xl bg-primary text-primary-foreground text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-40 transition-all">
                  {saving ? <Loader2 className="size-3.5 animate-spin" /> : "Save"}
                </button>
              </div>
            </div>
          ) : (
            <>
              <h3 className="font-display italic text-3xl leading-tight mb-4">{memory.title}</h3>
              <p className="text-foreground/65 leading-relaxed">{memory.body}</p>

              <div className="mt-8 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <button onClick={onLocate}
                    className="flex-1 py-3 rounded-2xl glass hover:bg-white/[0.08] text-sm transition-colors flex items-center justify-center gap-2">
                    <MapPin className="size-3.5" /> Locate
                  </button>
                  {isOwn && (
                    <button onClick={handleShare} disabled={sharing}
                      className="flex-1 py-3 rounded-2xl glass hover:bg-white/[0.08] text-sm transition-colors flex items-center justify-center gap-2">
                      {sharing ? <Loader2 className="size-3.5 animate-spin" /> : <><Share2 className="size-3.5" /> Share</>}
                    </button>
                  )}
                </div>

                {shareUrl && (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[10px] text-foreground/50 truncate flex-1">{shareUrl}</span>
                    <button onClick={() => { navigator.clipboard.writeText(shareUrl); toast.success("Copied!"); }}
                      className="text-[10px] text-primary shrink-0">Copy</button>
                  </div>
                )}

                {isOwn && (
                  <div className="flex items-center gap-2">
                    {!confirmDelete ? (
                      <button onClick={() => setConfirmDelete(true)}
                        className="flex-1 py-3 rounded-2xl glass border border-destructive/40 text-destructive/80 hover:bg-destructive/10 text-sm flex items-center justify-center gap-2 transition-colors">
                        <X className="size-3.5" /> Delete
                      </button>
                    ) : (
                      <button onClick={onDelete}
                        className="flex-1 py-3 rounded-2xl bg-destructive text-white text-sm flex items-center justify-center gap-2">
                        Confirm delete
                      </button>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </motion.div>
    </>
  );
}

/* ---------- Bottom nav ---------- */
function BottomNav({ tab, setTab, onCreate }: { tab: string; setTab: (t: any) => void; onCreate: () => void }) {
  const items = [
    { id: "map",      label: "Map",       icon: MapIcon },
    { id: "timeline", label: "Chronicle", icon: Clock },
    { id: "vault",    label: "Vault",     icon: Layers },
    { id: "me",       label: "Me",        icon: User },
  ];
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 w-[min(92vw,28rem)]">
      <motion.button onClick={onCreate} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.9 }}
        className="absolute left-1/2 -translate-x-1/2 -top-7 z-10 size-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-[0_10px_60px_-5px_var(--color-primary)]">
        <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
        <Plus className="size-7 relative" />
      </motion.button>
      <div className="glass-strong rounded-[2rem] p-1.5 flex items-center justify-between">
        {items.slice(0, 2).map((it) => <NavItem key={it.id} item={it} active={tab === it.id} onClick={() => setTab(it.id)} />)}
        <div className="size-14 shrink-0" />
        {items.slice(2).map((it) => <NavItem key={it.id} item={it} active={tab === it.id} onClick={() => setTab(it.id)} />)}
      </div>
    </div>
  );
}

function NavItem({ item, active, onClick }: { item: { id: string; label: string; icon: any }; active: boolean; onClick: () => void }) {
  const Icon = item.icon;
  return (
    <button onClick={onClick} className="relative flex-1 flex flex-col items-center gap-1 py-2.5">
      {active && <motion.span layoutId="nav-dot" transition={{ type: "spring", stiffness: 400, damping: 30 }} className="absolute top-1 size-1 rounded-full bg-primary pin-glow" />}
      <Icon className={`size-4 transition-colors ${active ? "text-primary" : "text-foreground/45"}`} />
      <span className={`font-mono-eco text-[8px] tracking-[0.3em] uppercase transition-colors ${active ? "text-primary" : "text-foreground/40"}`}>{item.label}</span>
    </button>
  );
}

/* ---------- Place Search ---------- */
function PlaceSearch({ value, onChange, onCoords }: { value: string; onChange: (v: string) => void; onCoords?: (lat: number, lng: number) => void }) {
  const [query, setQuery]     = useState(value);
  const [results, setResults] = useState<string[]>([]);
  const [open, setOpen]       = useState(false);
  const timer      = useRef<ReturnType<typeof setTimeout> | null>(null);
  const serviceRef = useRef<any>(null);
  const sessionRef = useRef<any>(null);

  useEffect(() => {
    const init = () => {
      const g = (window as any).google;
      if (g?.maps?.places) {
        serviceRef.current = new g.maps.places.AutocompleteService();
        sessionRef.current = new g.maps.places.AutocompleteSessionToken();
      }
    };
    if ((window as any).google?.maps?.places) init();
    else {
      const interval = setInterval(() => {
        if ((window as any).google?.maps?.places) { init(); clearInterval(interval); }
      }, 300);
      return () => clearInterval(interval);
    }
  }, []);

  useEffect(() => { setQuery(value); }, [value]);

  const search = (q: string) => {
    setQuery(q); onChange(q);
    if (timer.current) clearTimeout(timer.current);
    if (q.length < 2) { setResults([]); setOpen(false); return; }
    timer.current = setTimeout(() => {
      if (serviceRef.current) {
        serviceRef.current.getPlacePredictions(
          { input: q, sessionToken: sessionRef.current },
          (predictions: any[], status: string) => {
            if (status === "OK" && predictions?.length) { setResults(predictions.map((p: any) => p.description)); setOpen(true); return; }
            fallbackSearch(q);
          }
        );
      } else { fallbackSearch(q); }
    }, 300);
  };

  const fallbackSearch = async (q: string) => {
    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&limit=5&accept-language=en`, { headers: { "User-Agent": "EchoMap/1.0" } });
      const data = await r.json();
      setResults(data.map((x: any) => x.display_name));
      setOpen(data.length > 0);
    } catch { setOpen(false); }
  };

  const pick = async (desc: string) => {
    const short = desc.split(",").slice(0, 3).join(",").trim();
    setQuery(short); onChange(short); setResults([]); setOpen(false);
    const g = (window as any).google;
    if (g?.maps?.places) sessionRef.current = new g.maps.places.AutocompleteSessionToken();
    // REPLACE the entire if (onCoords) block with:
if (onCoords) {
  try {
    // Try Google Geocoding first — most accurate for Google Places results
    const geoRes = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(desc)}&key=AIzaSyAlF4o6kyCOvsjD0M-8HzlVETIhQSeK_SE`
    );
    const geoData = await geoRes.json();
    if (geoData.results?.[0]?.geometry?.location) {
      const { lat, lng } = geoData.results[0].geometry.location;
      onCoords(lat, lng);
      return;
    }
  } catch {}

  // Fallback to Nominatim
  try {
    const geo = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(desc)}&format=json&limit=1`,
      { headers: { "User-Agent": "EchoMap/1.0" } }
    );
    const data = await geo.json();
    if (data?.[0]) {
      onCoords(parseFloat(data[0].lat), parseFloat(data[0].lon));
      return;
    }
  } catch {}

  // Last resort — don't use 0.001 sentinel anymore
  // Just leave coords as-is and let place name carry it

}
  };

  return (
    <div className="mt-5 relative">
      <input value={query} onChange={(e) => search(e.target.value)} placeholder="Search for a place…" autoComplete="off"
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-foreground/30 focus:border-primary/50 outline-none transition-colors" />
      {open && results.length > 0 && (
        <div className="absolute z-50 inset-x-0 top-full mt-1 glass-strong rounded-xl overflow-hidden shadow-2xl max-h-52 overflow-y-auto">
          {results.map((r, i) => (
            <button key={i} type="button" onClick={() => pick(r)}
              className="w-full text-left px-4 py-3 text-xs text-foreground/80 hover:bg-white/10 transition-colors border-b border-white/5 last:border-0 flex items-center gap-2">
              <MapPin className="size-3 text-primary shrink-0" />
              <span className="line-clamp-2">{r}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- Avatar Upload ---------- */
function AvatarUpload({ user }: { user: any }) {
  const { setAuth } = useStore();
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const compressed = await imageCompression(file, { maxSizeMB: 0.5, maxWidthOrHeight: 400, useWebWorker: true });
      const res = await authApi.uploadAvatar(compressed);
      const me = await authApi.me();
      setAuth({ ...me.data, avatar: res.data.avatar });
    } catch {
      toast.error("Could not update photo");
    } finally {
      setUploading(false);
    }
  };

  return (
    <label className="relative cursor-pointer group mb-5">
      <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
        onChange={(e) => handleFile(e.target.files?.[0])} />
      <div className="size-24 rounded-full overflow-hidden glass-strong flex items-center justify-center text-2xl font-display italic relative">
        {user.avatar ? (
          <img src={user.avatar} alt="" className="h-full w-full object-cover" />
        ) : (
          <span>{user.name?.[0]?.toUpperCase() ?? "?"}</span>
        )}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          {uploading ? <Loader2 className="size-5 animate-spin text-white" /> : <Camera className="size-5 text-white" />}
        </div>
      </div>
    </label>
  );
}

/* ---------- Push Toggle ---------- */
function PushToggle() {
  const [enabled, setEnabled] = useState(Notification.permission === "granted");
  const [loading, setLoading] = useState(false);

  const toggle = async () => {
    if (enabled) return;
    setLoading(true);
    try {
      const { data } = await pushApi.getVapidKey();
      const permission = await Notification.requestPermission();
      if (permission !== "granted") { toast.error("Permission denied"); return; }
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: data.publicKey });
      await pushApi.subscribe(sub);
      setEnabled(true);
      toast.success("Anniversary reminders enabled!");
    } catch {
      toast.error("Could not enable notifications");
    } finally {
      setLoading(false);
    }
  };

  if (!("Notification" in window) || !("serviceWorker" in navigator)) return null;

  return (
    <button onClick={toggle} disabled={enabled || loading}
      className="mt-3 w-full py-3 rounded-2xl glass border border-white/10 text-sm text-foreground/60 hover:text-foreground flex items-center justify-center gap-2 transition-colors disabled:opacity-50">
      {loading ? <Loader2 className="size-4 animate-spin" /> : enabled ? "✓ Anniversary reminders on" : "Enable anniversary reminders"}
    </button>
  );
}