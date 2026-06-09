// import { motion, useScroll, useTransform } from "framer-motion";
// import { useRef } from "react";
// import { Link } from "@tanstack/react-router";
// import { ArrowUpRight, MapPin, Sparkles, Quote } from "lucide-react";
// import heroMap from "@/assets/hero-map.jpg";
// import sohoImg from "@/assets/memory-soho.jpg";
// import peakImg from "@/assets/memory-peak.jpg";
// import jazzImg from "@/assets/memory-jazz.jpg";
// import test1 from "@/assets/testimonial-1.jpg";
// import test2 from "@/assets/testimonial-2.jpg";
// import test3 from "@/assets/testimonial-3.jpg";
// import { AmbientField } from "./AmbientField";

// const ease = [0.16, 1, 0.3, 1] as const;

// const memories = [
//   {
//     date: "OCT 14, 2019",
//     place: "Soho, London",
//     title: "The rain in Soho",
//     body: "The exact corner where we realized everything was about to change. Streetlight on the wet pavement like a held breath.",
//     img: sohoImg,
//     tilt: 0,
//   },
//   {
//     date: "AUG 03, 2022",
//     place: "Annapurna, Nepal",
//     title: "Peak of Quiet",
//     body: "Zero signal. Just the wind and the feeling of being small in a way that finally made sense.",
//     img: peakImg,
//     tilt: 12,
//   },
//   {
//     date: "DEC 24, 2023",
//     place: "Blue Note, NYC",
//     title: "Blue Note Midnight",
//     body: "The trumpet player missed a note, and somehow that was the part I keep replaying.",
//     img: jazzImg,
//     tilt: 0,
//   },
// ];

// const testimonials = [
//   {
//     quote: "It's like finding a handwritten letter in the street, left for me by my younger self. EchoMap turned my geography into a biography.",
//     name: "Elena Vasse",
//     role: "Writer · Lisbon",
//     img: test1,
//   },
//   {
//     quote: "I dropped a pin where my father grew up. Three years later my daughter opened it and cried. Worth every cent.",
//     name: "Marco Renzi",
//     role: "Architect · Milan",
//     img: test2,
//   },
//   {
//     quote: "Half my life lives on this map now. It's the only app I'm afraid of losing.",
//     name: "Aki Tanaka",
//     role: "Filmmaker · Tokyo",
//     img: test3,
//   },
// ];

// function Nav() {
//   return (
//     <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-5 md:px-10 backdrop-blur-xl bg-background/40 border-b border-border">
//       <Link to="/" className="flex items-center gap-2.5">
//         <div className="relative">
//           <span className="block size-2.5 rounded-full bg-primary pin-glow" />
//         </div>
//         <span className="font-display italic text-2xl tracking-tight text-foreground">EchoMap</span>
//       </Link>
//       <div className="hidden md:flex gap-10 font-mono-eco text-[10px] uppercase tracking-[0.3em] text-foreground/60">
//         <a href="#archive" className="hover:text-primary transition-colors">The Archive</a>
//         <a href="#pulse" className="hover:text-primary transition-colors">The Pulse</a>
//         <a href="#voices" className="hover:text-primary transition-colors">Voices</a>
//       </div>
//       <Link
//         to="/app"
//         className="group flex items-center gap-2 px-5 py-2 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:scale-[1.03] transition-transform"
//       >
//         Drop a Pin
//         <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//       </Link>
//     </nav>
//   );
// }

// function Hero() {
//   const ref = useRef<HTMLDivElement>(null);
//   const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
//   const mapY = useTransform(scrollYProgress, [0, 1], [0, 200]);
//   const mapScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
//   const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
//   const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

//   return (
//     <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
//       <motion.div style={{ y: mapY, scale: mapScale }} className="absolute inset-0">
//         <img src={heroMap} alt="" className="h-full w-full object-cover opacity-60" fetchPriority="high" />
//         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-background)_85%)]" />
//         <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
//         <div className="absolute inset-0 noise opacity-[0.06] mix-blend-overlay" />
//       </motion.div>

//       <AmbientField count={42} />

//       <div className="pointer-events-none absolute -top-40 -left-40 size-[40rem] rounded-full bg-accent/20 blur-[140px]" />
//       <div className="pointer-events-none absolute -bottom-40 -right-40 size-[40rem] rounded-full bg-secondary/10 blur-[160px]" />

//       <motion.div
//         style={{ y: textY, opacity: textOpacity }}
//         className="relative z-10 flex flex-col items-center text-center px-6 pt-28 pb-24 md:pt-40 max-w-5xl mx-auto"
//       >
//         <motion.div
//           initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
//           animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//           transition={{ duration: 0.9, ease }}
//           className="font-mono-eco text-[10px] uppercase tracking-[0.45em] text-secondary mb-10 flex items-center gap-3"
//         >
//           <span className="inline-block size-1.5 rounded-full bg-secondary teal-glow" />
//           40.7128° N, 74.0060° W — Signal Found
//         </motion.div>

//         <motion.h1
//           initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
//           animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//           transition={{ duration: 1.4, ease, delay: 0.15 }}
//           className="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight text-balance mb-10"
//         >
//           Some places hold more than coordinates&nbsp;—{" "}
//           <span className="italic text-primary">they hold who we were.</span>
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0, y: 16 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1.1, ease, delay: 0.5 }}
//           className="max-w-xl text-lg text-foreground/65 font-light leading-relaxed mb-12 text-pretty"
//         >
//           A digital cartography of feeling. Anchor your most vital memories to the earth's surface
//           and watch them twinkle across the map of time.
//         </motion.p>

//         <motion.div
//           initial={{ opacity: 0, y: 12 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1, ease, delay: 0.75 }}
//           className="flex flex-col sm:flex-row items-center gap-4"
//         >
//           <Link
//             to="/app"
//             className="group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-medium shadow-[0_8px_40px_-8px_var(--color-primary)] hover:shadow-[0_12px_60px_-8px_var(--color-primary)] transition-all hover:scale-[1.03]"
//           >
//             Begin your archive
//             <Sparkles className="size-4" />
//           </Link>
//           <a
//             href="#archive"
//             className="px-7 py-3.5 rounded-full glass text-foreground/85 hover:text-foreground hover:border-foreground/30 transition-all text-sm"
//           >
//             View the world atlas
//           </a>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1.4, ease, delay: 1.1 }}
//           className="hidden md:block absolute right-[8%] top-[38%] rotate-3"
//         >
//           <FloatingPinCard />
//         </motion.div>
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1.4, ease, delay: 1.3 }}
//           className="hidden md:block absolute left-[6%] top-[55%] -rotate-6"
//         >
//           <FloatingPinCard variant="alt" />
//         </motion.div>
//       </motion.div>

//       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-50">
//         <span className="font-mono-eco text-[9px] uppercase tracking-[0.4em]">Scroll to remember</span>
//         <div className="w-px h-12 bg-gradient-to-b from-foreground to-transparent" />
//       </div>
//     </section>
//   );
// }

// function FloatingPinCard({ variant = "default" }: { variant?: "default" | "alt" }) {
//   const data = variant === "alt"
//     ? { place: "Reykjavik, IS", title: "Aurora at 3am", date: "FEB 09, 2021", img: peakImg }
//     : { place: "Café de Flore, FR", title: "Two espressos", date: "MAR 22, 2019", img: jazzImg };
//   return (
//     <div className="glass-strong rounded-2xl p-3 w-56 shadow-[0_20px_80px_-20px_rgba(0,0,0,0.6)]">
//       <div className="relative overflow-hidden rounded-xl mb-3 aspect-[4/3]">
//         <img src={data.img} alt="" className="h-full w-full object-cover" loading="lazy" />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
//         <span className="absolute bottom-2 left-2 size-2 rounded-full bg-primary pin-glow" />
//       </div>
//       <div className="font-mono-eco text-[8px] tracking-[0.3em] text-primary uppercase mb-1">{data.date}</div>
//       <div className="font-display italic text-lg leading-tight">{data.title}</div>
//       <div className="text-[10px] text-foreground/45 mt-1">{data.place}</div>
//     </div>
//   );
// }

// function Archive() {
//   return (
//     <section id="archive" className="relative py-32 md:py-44 px-6">
//       <div className="max-w-6xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           transition={{ duration: 1, ease }}
//           className="mb-20 max-w-2xl"
//         >
//           <div className="font-mono-eco text-[10px] uppercase tracking-[0.4em] text-secondary mb-6">◦ The Archive</div>
//           <h2 className="font-display text-4xl md:text-6xl italic leading-[1.05] text-balance">
//             A living artifact of the human experience.
//           </h2>
//           <p className="mt-6 text-foreground/55 text-lg max-w-lg">
//             Pins are not markers. They are containers for sound, sight, and the way the light hit
//             the pavement that one specific afternoon.
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
//           {memories.map((m, i) => (
//             <motion.article
//               key={m.title}
//               initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
//               whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//               viewport={{ once: true, margin: "-80px" }}
//               transition={{ duration: 1, ease, delay: i * 0.12 }}
//               className={`group relative ${i === 1 ? "md:mt-16" : ""}`}
//             >
//               <div className="relative rounded-3xl p-1 bg-gradient-to-b from-white/10 to-transparent">
//                 <div className="glass rounded-[22px] p-5 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_30px_80px_-30px_var(--color-primary)]">
//                   <div className="relative overflow-hidden rounded-xl aspect-[4/3] mb-5">
//                     <img src={m.img} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110" />
//                     <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
//                     <div className="absolute bottom-3 left-3 flex items-center gap-2">
//                       <span className="size-2 rounded-full bg-primary pin-glow" />
//                       <span className="font-mono-eco text-[9px] uppercase tracking-[0.3em] text-foreground/80">{m.place}</span>
//                     </div>
//                   </div>
//                   <div className="font-mono-eco text-[9px] tracking-[0.3em] text-primary mb-2">{m.date}</div>
//                   <h3 className="font-display text-2xl italic mb-2">{m.title}</h3>
//                   <p className="text-sm text-foreground/55 leading-relaxed">{m.body}</p>
//                 </div>
//               </div>
//             </motion.article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function Pulse() {
//   return (
//     <section id="pulse" className="relative py-32 md:py-44 px-6 overflow-hidden">
//       <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent" />
//       <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[35rem] rounded-full bg-accent/15 blur-[120px]" />
//       <div className="pointer-events-none absolute top-10 right-10 size-[20rem] rounded-full bg-secondary/10 blur-[100px]" />

//       <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative">
//         <div>
//           <div className="font-mono-eco text-[10px] uppercase tracking-[0.4em] text-secondary mb-6">◦ The Pulse</div>
//           <h2 className="font-display text-4xl md:text-6xl italic leading-[1.05] mb-8 text-balance">The pulse, in your palm.</h2>
//           <p className="text-lg text-foreground/55 mb-10 max-w-md leading-relaxed">
//             EchoMap is built for the quiet moments. Tap anywhere on the map, let the bottom sheet
//             rise, and leave a whisper that will outlive the day.
//           </p>
//           <ul className="space-y-7">
//             {[
//               { title: "Coordinate anchors", body: "Pins carry sound, photo, and sentiment — not just location." },
//               { title: "Temporal scrubbing", body: "Step through years on a single street corner; see who else stood there." },
//               { title: "Private by design", body: "End-to-end encrypted. Your past belongs only to you." },
//             ].map((f, i) => (
//               <motion.li
//                 key={f.title}
//                 initial={{ opacity: 0, x: -20 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.7, ease, delay: i * 0.1 }}
//                 className="flex gap-4"
//               >
//                 <div className="shrink-0 size-10 rounded-2xl glass flex items-center justify-center">
//                   <span className="size-2 rounded-full bg-primary pin-glow" />
//                 </div>
//                 <div>
//                   <div className="font-medium text-foreground mb-1">{f.title}</div>
//                   <div className="text-sm text-foreground/50 max-w-sm">{f.body}</div>
//                 </div>
//               </motion.li>
//             ))}
//           </ul>
//         </div>

//         <motion.div
//           initial={{ opacity: 0, y: 60 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-80px" }}
//           transition={{ duration: 1.2, ease }}
//           className="relative mx-auto"
//         >
//           <div className="relative mx-auto w-[300px] aspect-[9/19] bg-black rounded-[3rem] border-[10px] border-white/5 overflow-hidden shadow-[0_50px_120px_-30px_rgba(0,0,0,0.8)]">
//             <div className="absolute inset-0 bg-background">
//               <img src={heroMap} alt="" className="h-full w-full object-cover opacity-50" loading="lazy" />
//               <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
//               <AmbientField count={14} />
//               <div className="absolute top-[34%] left-1/2 -translate-x-1/2 flex flex-col items-center">
//                 <span className="relative size-3 rounded-full bg-primary pin-glow">
//                   <span className="absolute inset-0 rounded-full bg-primary" style={{ animation: "ping-soft 2.4s cubic-bezier(0,0,0.2,1) infinite" }} />
//                 </span>
//               </div>
//             </div>
//             <div className="absolute inset-x-2 bottom-2">
//               <div className="glass-strong rounded-[1.75rem] p-5 shadow-2xl">
//                 <div className="w-10 h-1 bg-foreground/20 rounded-full mx-auto mb-5" />
//                 <div className="flex items-center gap-3 mb-5">
//                   <div className="size-11 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center">
//                     <span className="size-2.5 rounded-full bg-primary pin-glow" />
//                   </div>
//                   <div>
//                     <div className="font-display italic text-lg leading-tight">New Memory</div>
//                     <div className="font-mono-eco text-[8px] tracking-[0.3em] uppercase text-foreground/40 mt-0.5">Waiting for context…</div>
//                   </div>
//                 </div>
//                 <div className="space-y-2.5">
//                   <div className="h-9 rounded-xl border border-white/5 bg-white/5 flex items-center px-3 text-[11px] text-foreground/40">Where did it happen?</div>
//                   <div className="h-20 rounded-xl border border-white/5 bg-white/5 p-3 text-[11px] text-foreground/40">What was the feeling?</div>
//                   <div className="h-9 rounded-xl bg-primary text-primary-foreground font-medium text-[11px] flex items-center justify-center">Anchor to map</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="absolute -inset-10 -z-10 bg-primary/10 blur-[80px] rounded-full" />
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// function Voices() {
//   return (
//     <section id="voices" className="relative py-32 md:py-44 px-6">
//       <div className="max-w-6xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1, ease }}
//           className="text-center mb-20"
//         >
//           <div className="font-mono-eco text-[10px] uppercase tracking-[0.4em] text-secondary mb-6">◦ Voices in the Archive</div>
//           <h2 className="font-display text-4xl md:text-5xl italic max-w-2xl mx-auto text-balance">From the keepers of moments.</h2>
//         </motion.div>
//         <div className="grid md:grid-cols-3 gap-6">
//           {testimonials.map((t, i) => (
//             <motion.figure
//               key={t.name}
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-80px" }}
//               transition={{ duration: 1, ease, delay: i * 0.15 }}
//               className="glass rounded-3xl p-7 flex flex-col h-full hover:bg-white/[0.07] transition-colors"
//             >
//               <Quote className="size-5 text-primary/60 mb-5" />
//               <blockquote className="font-display italic text-xl leading-snug text-foreground/90 mb-8 flex-1">
//                 &ldquo;{t.quote}&rdquo;
//               </blockquote>
//               <figcaption className="flex items-center gap-3 mt-auto">
//                 <img src={t.img} alt={t.name} loading="lazy" className="size-11 rounded-full object-cover ring-1 ring-foreground/10" />
//                 <div>
//                   <div className="text-sm font-medium">{t.name}</div>
//                   <div className="font-mono-eco text-[9px] uppercase tracking-[0.25em] text-foreground/40 mt-0.5">{t.role}</div>
//                 </div>
//               </figcaption>
//             </motion.figure>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function FinalCTA() {
//   return (
//     <section className="relative py-32 md:py-48 px-6 overflow-hidden">
//       <AmbientField count={24} />
//       <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-accent/15 to-transparent" />
//       <motion.div
//         initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
//         whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//         viewport={{ once: true }}
//         transition={{ duration: 1.2, ease }}
//         className="relative max-w-3xl mx-auto text-center"
//       >
//         <MapPin className="size-7 mx-auto mb-8 text-primary pin-glow rounded-full p-1" />
//         <h2 className="font-display text-5xl md:text-7xl italic leading-[1] mb-10 text-balance">Leave a light where you were.</h2>
//         <p className="text-foreground/55 mb-12 text-lg max-w-md mx-auto">Your first pin takes ten seconds. It might outlive everything else.</p>
//         <Link
//           to="/app"
//           className="group inline-flex items-center gap-3 px-10 py-4 rounded-full bg-primary text-primary-foreground font-medium shadow-[0_8px_40px_-8px_var(--color-primary)] hover:shadow-[0_16px_60px_-8px_var(--color-primary)] hover:scale-[1.04] transition-all"
//         >
//           Enter the map
//           <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//         </Link>
//       </motion.div>
//     </section>
//   );
// }

// function Footer() {
//   return (
//     <footer className="relative py-16 px-6 border-t border-border">
//       <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">
//         <div className="max-w-sm">
//           <div className="font-display italic text-3xl mb-4">EchoMap</div>
//           <p className="text-sm text-foreground/40 leading-relaxed">
//             A bridge between geography and nostalgia. Every coordinate is a story waiting to be remembered.
//           </p>
//         </div>
//         <div className="grid grid-cols-2 gap-12 font-mono-eco text-[10px] uppercase tracking-[0.3em] text-foreground/45">
//           <div className="flex flex-col gap-3">
//             <Link to="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
//             <Link to="/ethics" className="hover:text-primary transition-colors">Ethics</Link>
//             <Link to="/terms" className="hover:text-primary transition-colors">Terms</Link>
//           </div>
//           <div className="flex flex-col gap-3">
//             <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
//           </div>
//         </div>
//       </div>
//       <div className="max-w-6xl mx-auto mt-12 font-mono-eco text-[9px] tracking-[0.3em] uppercase text-foreground/30">
//         Made for the keepers of moments — © {new Date().getFullYear()}
//       </div>
//     </footer>
//   );
// }

// export function Landing() {
//   return (
//     <div className="dark relative min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary overflow-x-hidden">
//       <Nav />
//       <Hero />
//       <Archive />
//       <Pulse />
//       <Voices />
//       <FinalCTA />
//       <Footer />
//     </div>
//   );
// }

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Sparkles, Quote } from "lucide-react";
import heroMap from "@/assets/hero-map.jpg";
import sohoImg from "@/assets/memory-soho.jpg";
import peakImg from "@/assets/memory-peak.jpg";
import jazzImg from "@/assets/memory-jazz.jpg";
import test1 from "@/assets/testimonial-1.jpg";
import test2 from "@/assets/testimonial-2.jpg";
import test3 from "@/assets/testimonial-3.jpg";
import { AmbientField } from "./AmbientField";
import { memoriesApi } from "@/lib/api";

const ease = [0.16, 1, 0.3, 1] as const;

// Hardcoded fallback memories — shown when no public memories exist yet
const FALLBACK_MEMORIES = [
  {
    _id: "fallback-1",
    date: "OCT 14, 2019",
    place: "Soho, London",
    title: "The rain in Soho",
    body: "The exact corner where we realized everything was about to change. Streetlight on the wet pavement like a held breath.",
    imageUrl: sohoImg,
    isFallback: true,
  },
  {
    _id: "fallback-2",
    date: "AUG 03, 2022",
    place: "Annapurna, Nepal",
    title: "Peak of Quiet",
    body: "Zero signal. Just the wind and the feeling of being small in a way that finally made sense.",
    imageUrl: peakImg,
    isFallback: true,
  },
  {
    _id: "fallback-3",
    date: "DEC 24, 2023",
    place: "Blue Note, NYC",
    title: "Blue Note Midnight",
    body: "The trumpet player missed a note, and somehow that was the part I keep replaying.",
    imageUrl: jazzImg,
    isFallback: true,
  },
];

const testimonials = [
  {
    quote: "It's like finding a handwritten letter in the street, left for me by my younger self. EchoMap turned my geography into a biography.",
    name: "Elena Vasse",
    role: "Writer · Lisbon",
    img: test1,
  },
  {
    quote: "I dropped a pin where my father grew up. Three years later my daughter opened it and cried. Worth every cent.",
    name: "Marco Renzi",
    role: "Architect · Milan",
    img: test2,
  },
  {
    quote: "Half my life lives on this map now. It's the only app I'm afraid of losing.",
    name: "Aki Tanaka",
    role: "Filmmaker · Tokyo",
    img: test3,
  },
];

function Nav() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-5 md:px-10 backdrop-blur-xl bg-background/40 border-b border-border">
      <Link to="/" className="flex items-center gap-2.5">
        <div className="relative">
          <span className="block size-2.5 rounded-full bg-primary pin-glow" />
        </div>
        <span className="font-display italic text-2xl tracking-tight text-foreground">EchoMap</span>
      </Link>
      <div className="hidden md:flex gap-10 font-mono-eco text-[10px] uppercase tracking-[0.3em] text-foreground/60">
        <a href="#archive" className="hover:text-primary transition-colors">The Archive</a>
        <a href="#pulse" className="hover:text-primary transition-colors">The Pulse</a>
        <a href="#voices" className="hover:text-primary transition-colors">Voices</a>
      </div>
      <Link
        to="/app"
        className="group flex items-center gap-2 px-5 py-2 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:scale-[1.03] transition-transform"
      >
        Drop a Pin
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </nav>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mapY      = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const mapScale  = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY     = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      <motion.div style={{ y: mapY, scale: mapScale }} className="absolute inset-0">
        <img src={heroMap} alt="" className="h-full w-full object-cover opacity-60" fetchPriority="high" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-background)_85%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
        <div className="absolute inset-0 noise opacity-[0.06] mix-blend-overlay" />
      </motion.div>

      <AmbientField count={42} />

      <div className="pointer-events-none absolute -top-40 -left-40 size-[40rem] rounded-full bg-accent/20 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 size-[40rem] rounded-full bg-secondary/10 blur-[160px]" />

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 flex flex-col items-center text-center px-6 pt-28 pb-24 md:pt-40 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease }}
          className="font-mono-eco text-[10px] uppercase tracking-[0.45em] text-secondary mb-10 flex items-center gap-3"
        >
          <span className="inline-block size-1.5 rounded-full bg-secondary teal-glow" />
          40.7128° N, 74.0060° W — Signal Found
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.4, ease, delay: 0.15 }}
          className="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight text-balance mb-10"
        >
          Some places hold more than coordinates&nbsp;—{" "}
          <span className="italic text-primary">they hold who we were.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.5 }}
          className="max-w-xl text-lg text-foreground/65 font-light leading-relaxed mb-12 text-pretty"
        >
          A digital cartography of feeling. Anchor your most vital memories to the earth's surface
          and watch them twinkle across the map of time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.75 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            to="/app"
            className="group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-medium shadow-[0_8px_40px_-8px_var(--color-primary)] hover:shadow-[0_12px_60px_-8px_var(--color-primary)] transition-all hover:scale-[1.03]"
          >
            Begin your archive
            <Sparkles className="size-4" />
          </Link>
          <a
            href="#archive"
            className="px-7 py-3.5 rounded-full glass text-foreground/85 hover:text-foreground hover:border-foreground/30 transition-all text-sm"
          >
            View the world atlas
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease, delay: 1.1 }}
          className="hidden md:block absolute right-[8%] top-[38%] rotate-3"
        >
          <FloatingPinCard />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease, delay: 1.3 }}
          className="hidden md:block absolute left-[6%] top-[55%] -rotate-6"
        >
          <FloatingPinCard variant="alt" />
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-50">
        <span className="font-mono-eco text-[9px] uppercase tracking-[0.4em]">Scroll to remember</span>
        <div className="w-px h-12 bg-gradient-to-b from-foreground to-transparent" />
      </div>
    </section>
  );
}

function FloatingPinCard({ variant = "default" }: { variant?: "default" | "alt" }) {
  const data = variant === "alt"
    ? { place: "Reykjavik, IS", title: "Aurora at 3am", date: "FEB 09, 2021", img: peakImg }
    : { place: "Café de Flore, FR", title: "Two espressos", date: "MAR 22, 2019", img: jazzImg };
  return (
    <div className="glass-strong rounded-2xl p-3 w-56 shadow-[0_20px_80px_-20px_rgba(0,0,0,0.6)]">
      <div className="relative overflow-hidden rounded-xl mb-3 aspect-[4/3]">
        <img src={data.img} alt="" className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <span className="absolute bottom-2 left-2 size-2 rounded-full bg-primary pin-glow" />
      </div>
      <div className="font-mono-eco text-[8px] tracking-[0.3em] text-primary uppercase mb-1">{data.date}</div>
      <div className="font-display italic text-lg leading-tight">{data.title}</div>
      <div className="text-[10px] text-foreground/45 mt-1">{data.place}</div>
    </div>
  );
}

// ── Archive section — fetches real public memories, falls back to hardcoded ──
function Archive() {
  const [memories, setMemories] = useState<any[]>(FALLBACK_MEMORIES);
  const [isReal, setIsReal]     = useState(false);

  useEffect(() => {
    memoriesApi.getGlobalPublic()
      .then((res) => {
        if (res.data.length > 0) {
          // Fill up to 3 — pad with fallbacks if fewer than 3 real ones exist
          const real = res.data.slice(0, 3);
          const padded = real.length < 3
            ? [...real, ...FALLBACK_MEMORIES.slice(real.length)]
            : real;
          setMemories(padded);
          setIsReal(true);
        }
      })
      .catch(() => {}); // silently use fallback on error
  }, []);

  return (
    <section id="archive" className="relative py-32 md:py-44 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease }}
          className="mb-20 max-w-2xl"
        >
          <div className="font-mono-eco text-[10px] uppercase tracking-[0.4em] text-secondary mb-6">◦ The Archive</div>
          <h2 className="font-display text-4xl md:text-6xl italic leading-[1.05] text-balance">
            A living artifact of the human experience.
          </h2>
          <p className="mt-6 text-foreground/55 text-lg max-w-lg">
            Pins are not markers. They are containers for sound, sight, and the way the light hit
            the pavement that one specific afternoon.
          </p>
          {isReal && (
            <p className="mt-3 font-mono-eco text-[9px] uppercase tracking-[0.3em] text-secondary/70">
              ◦ Real memories, shared anonymously by the community
            </p>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {memories.map((m, i) => (
            <motion.article
              key={m._id}
              initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, ease, delay: i * 0.12 }}
              className={`group relative ${i === 1 ? "md:mt-16" : ""}`}
            >
              <div className="relative rounded-3xl p-1 bg-gradient-to-b from-white/10 to-transparent">
                <div className="glass rounded-[22px] p-5 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_30px_80px_-30px_var(--color-primary)]">
                  <div className="relative overflow-hidden rounded-xl aspect-[4/3] mb-5">
                    <img
                      src={m.imageUrl || m.images?.[0]?.url}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <span className="size-2 rounded-full bg-primary pin-glow" />
                      <span className="font-mono-eco text-[9px] uppercase tracking-[0.3em] text-foreground/80">{m.place}</span>
                    </div>
                  </div>
                  {!m.isFallback && (
                    <div className="font-mono-eco text-[8px] tracking-[0.25em] uppercase text-secondary/60 mb-1">Anonymous memory</div>
                  )}
                  {m.date && (
                    <div className="font-mono-eco text-[9px] tracking-[0.3em] text-primary mb-2">{m.date}</div>
                  )}
                  <h3 className="font-display text-2xl italic mb-2">{m.title}</h3>
                  <p className="text-sm text-foreground/55 leading-relaxed">{m.body}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pulse() {
  return (
    <section id="pulse" className="relative py-32 md:py-44 px-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[35rem] rounded-full bg-accent/15 blur-[120px]" />
      <div className="pointer-events-none absolute top-10 right-10 size-[20rem] rounded-full bg-secondary/10 blur-[100px]" />

      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative">
        <div>
          <div className="font-mono-eco text-[10px] uppercase tracking-[0.4em] text-secondary mb-6">◦ The Pulse</div>
          <h2 className="font-display text-4xl md:text-6xl italic leading-[1.05] mb-8 text-balance">The pulse, in your palm.</h2>
          <p className="text-lg text-foreground/55 mb-10 max-w-md leading-relaxed">
            EchoMap is built for the quiet moments. Tap anywhere on the map, let the bottom sheet
            rise, and leave a whisper that will outlive the day.
          </p>
          <ul className="space-y-7">
            {[
              { title: "Coordinate anchors", body: "Pins carry sound, photo, and sentiment — not just location." },
              { title: "Temporal scrubbing", body: "Step through years on a single street corner; see who else stood there." },
              { title: "Private by design", body: "End-to-end encrypted. Your past belongs only to you." },
            ].map((f, i) => (
              <motion.li
                key={f.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease, delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="shrink-0 size-10 rounded-2xl glass flex items-center justify-center">
                  <span className="size-2 rounded-full bg-primary pin-glow" />
                </div>
                <div>
                  <div className="font-medium text-foreground mb-1">{f.title}</div>
                  <div className="text-sm text-foreground/50 max-w-sm">{f.body}</div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease }}
          className="relative mx-auto"
        >
          <div className="relative mx-auto w-[300px] aspect-[9/19] bg-black rounded-[3rem] border-[10px] border-white/5 overflow-hidden shadow-[0_50px_120px_-30px_rgba(0,0,0,0.8)]">
            <div className="absolute inset-0 bg-background">
              <img src={heroMap} alt="" className="h-full w-full object-cover opacity-50" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
              <AmbientField count={14} />
              <div className="absolute top-[34%] left-1/2 -translate-x-1/2 flex flex-col items-center">
                <span className="relative size-3 rounded-full bg-primary pin-glow">
                  <span className="absolute inset-0 rounded-full bg-primary" style={{ animation: "ping-soft 2.4s cubic-bezier(0,0,0.2,1) infinite" }} />
                </span>
              </div>
            </div>
            <div className="absolute inset-x-2 bottom-2">
              <div className="glass-strong rounded-[1.75rem] p-5 shadow-2xl">
                <div className="w-10 h-1 bg-foreground/20 rounded-full mx-auto mb-5" />
                <div className="flex items-center gap-3 mb-5">
                  <div className="size-11 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center">
                    <span className="size-2.5 rounded-full bg-primary pin-glow" />
                  </div>
                  <div>
                    <div className="font-display italic text-lg leading-tight">New Memory</div>
                    <div className="font-mono-eco text-[8px] tracking-[0.3em] uppercase text-foreground/40 mt-0.5">Waiting for context…</div>
                  </div>
                </div>
                <div className="space-y-2.5">
                  <div className="h-9 rounded-xl border border-white/5 bg-white/5 flex items-center px-3 text-[11px] text-foreground/40">Where did it happen?</div>
                  <div className="h-20 rounded-xl border border-white/5 bg-white/5 p-3 text-[11px] text-foreground/40">What was the feeling?</div>
                  <div className="h-9 rounded-xl bg-primary text-primary-foreground font-medium text-[11px] flex items-center justify-center">Anchor to map</div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -inset-10 -z-10 bg-primary/10 blur-[80px] rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}

function Voices() {
  return (
    <section id="voices" className="relative py-32 md:py-44 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="text-center mb-20"
        >
          <div className="font-mono-eco text-[10px] uppercase tracking-[0.4em] text-secondary mb-6">◦ Voices in the Archive</div>
          <h2 className="font-display text-4xl md:text-5xl italic max-w-2xl mx-auto text-balance">From the keepers of moments.</h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, ease, delay: i * 0.15 }}
              className="glass rounded-3xl p-7 flex flex-col h-full hover:bg-white/[0.07] transition-colors"
            >
              <Quote className="size-5 text-primary/60 mb-5" />
              <blockquote className="font-display italic text-xl leading-snug text-foreground/90 mb-8 flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-3 mt-auto">
                <img src={t.img} alt={t.name} loading="lazy" className="size-11 rounded-full object-cover ring-1 ring-foreground/10" />
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="font-mono-eco text-[9px] uppercase tracking-[0.25em] text-foreground/40 mt-0.5">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative py-32 md:py-48 px-6 overflow-hidden">
      <AmbientField count={24} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-accent/15 to-transparent" />
      <motion.div
        initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease }}
        className="relative max-w-3xl mx-auto text-center"
      >
        <MapPin className="size-7 mx-auto mb-8 text-primary pin-glow rounded-full p-1" />
        <h2 className="font-display text-5xl md:text-7xl italic leading-[1] mb-10 text-balance">Leave a light where you were.</h2>
        <p className="text-foreground/55 mb-12 text-lg max-w-md mx-auto">Your first pin takes ten seconds. It might outlive everything else.</p>
        <Link
          to="/app"
          className="group inline-flex items-center gap-3 px-10 py-4 rounded-full bg-primary text-primary-foreground font-medium shadow-[0_8px_40px_-8px_var(--color-primary)] hover:shadow-[0_16px_60px_-8px_var(--color-primary)] hover:scale-[1.04] transition-all"
        >
          Enter the map
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative py-16 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">
        <div className="max-w-sm">
          <div className="font-display italic text-3xl mb-4">EchoMap</div>
          <p className="text-sm text-foreground/40 leading-relaxed">
            A bridge between geography and nostalgia. Every coordinate is a story waiting to be remembered.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-12 font-mono-eco text-[10px] uppercase tracking-[0.3em] text-foreground/45">
          <div className="flex flex-col gap-3">
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
            <Link to="/ethics" className="hover:text-primary transition-colors">Ethics</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms</Link>
          </div>
          <div className="flex flex-col gap-3">
            <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-12 font-mono-eco text-[9px] tracking-[0.3em] uppercase text-foreground/30">
        Made for the keepers of moments — © {new Date().getFullYear()}
      </div>
    </footer>
  );
}

export function Landing() {
  return (
    <div className="dark relative min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary overflow-x-hidden">
      <Nav />
      <Hero />
      <Archive />
      <Pulse />
      <Voices />
      <FinalCTA />
      <Footer />
    </div>
  );
}