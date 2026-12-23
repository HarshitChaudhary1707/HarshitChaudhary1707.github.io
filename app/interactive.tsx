"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { portfolio } from "./content";

export function EvidenceLinks() {
  useEffect(()=>{
    function reveal() {
      const target=document.getElementById(location.hash.slice(1));
      if(target instanceof HTMLDetailsElement) target.open=true;
    }
    function activate(event: MouseEvent) {
      const link=event.target instanceof Element ? event.target.closest(".metrics a") : null;
      if(link instanceof HTMLAnchorElement && !event.ctrlKey && !event.metaKey) {
        const target=document.getElementById(link.hash.slice(1));
        if(target instanceof HTMLDetailsElement) target.open=true;
      }
    }
    reveal();
    window.addEventListener("hashchange",reveal);
    document.addEventListener("click",activate);
    return ()=>{window.removeEventListener("hashchange",reveal);document.removeEventListener("click",activate)};
  },[]);
  return null;
}

export function Theme() {
  const [light,setLight] = useState(false);
  useEffect(()=>setLight(document.documentElement.dataset.theme==="light"),[]);
  return <button className="theme" aria-label={portfolio.ui.theme} aria-pressed={light} title={portfolio.ui.theme} onClick={()=>{
    const mode=light?"dark":"light";
    document.documentElement.dataset.theme=mode;
    setLight(!light);
    try {localStorage.setItem("theme", mode)} catch {}
  }}><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{light?<path d="M20 14.7A8.8 8.8 0 0 1 9.3 4 8.8 8.8 0 1 0 20 14.7Z"/>:<><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>}</svg></button>;
}

// Each ring follows the head along the same figure eight with a short delay.
const tau = 2 * Math.PI;
const sections = 48;
const sides = 12;
const loopDuration = 14000;

function snakePaths(phase: number) {
  const rings = Array.from({length: sections}, (_, i) => {
    const along = i / (sections - 1);
    const t = phase - along * 3.85;
    const cx = 210 + 151 * Math.sin(t);
    const cy = 145 + 72 * Math.sin(2 * t);
    const dx = 151 * Math.cos(t);
    const dy = 144 * Math.cos(2 * t);
    const length = Math.hypot(dx, dy);
    const nose = Math.min(1, Math.sqrt(along * 18));
    const radius = 1 + 20 * nose * Math.pow(1 - along, .55);
    return Array.from({length: sides}, (_, j) => {
      const angle = tau * j / sides + along * .8;
      const offset = radius * Math.cos(angle);
      const x = cx - dy / length * offset;
      const y = cy + dx / length * offset + radius * .42 * Math.sin(angle);
      return x.toFixed(1) + "," + y.toFixed(1);
    });
  });
  let hoops = "", rails = "", nodes = "";
  for (let i = 0; i < sections; i++) {
    hoops += "M" + rings[i].join("L") + "Z";
    if (i % 3 === 0) {
      for (let j = 0; j < sides; j += 3) nodes += "M" + rings[i][j] + "h.1";
    }
  }
  for (let j = 0; j < sides; j++) rails += "M" + rings.map(ring => ring[j]).join("L");
  return [hoops, rails, nodes];
}
const restingPaths = snakePaths(1.8);

function SnakeMesh() {
  const group = useRef<SVGGElement>(null);
  useEffect(() => {
    const element = group.current;
    if (!element) return;
    const paths = element.querySelectorAll("path");
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, frame = 0, elapsed = 0, previous = 0;
    const draw = (values: string[]) => values.forEach((value, i) => paths[i].setAttribute("d", value));
    function tick(now: number) {
      if (!previous) previous = now;
      const delta = now - previous;
      if (delta >= 1000 / 30) {
        elapsed = (elapsed + delta) % loopDuration;
        previous = now;
        draw(snakePaths(1.8 + tau * elapsed / loopDuration));
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (preference.matches) {
        elapsed = 0;
        draw(restingPaths);
      } else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {visible = entry.isIntersecting; sync();});
    observer.observe(element);
    preference.addEventListener("change",sync);
    document.addEventListener("visibilitychange",sync);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change",sync);
      document.removeEventListener("visibilitychange",sync);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <g ref={group} className="snake-mesh" stroke="currentColor">
    <path d={restingPaths[0]} opacity=".48" strokeWidth=".75"/>
    <path d={restingPaths[1]} opacity=".78" strokeWidth=".85"/>
    <path d={restingPaths[2]} strokeWidth="2.6" strokeLinecap="round"/>
  </g>;
}
export function Graph() {
  const reduce=useReducedMotion(), x=useMotionValue(0), y=useMotionValue(0);
  const dx=useSpring(x,{stiffness:100,damping:24}),dy=useSpring(y,{stiffness:100,damping:24});
  return <div className="graph" aria-hidden="true" onPointerMove={e=>{
    if(reduce || e.pointerType==="touch")return;
    const r=e.currentTarget.getBoundingClientRect(); x.set(16*((e.clientX-r.left)/r.width-.5));y.set(12*((e.clientY-r.top)/r.height-.5));
  }} onPointerLeave={()=>{x.set(0);y.set(0)}}>
    <svg viewBox="0 0 420 290" fill="none"><defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".75" fill="currentColor" opacity=".22"/></pattern></defs>
    <rect x="0" y="0" width="420" height="290" fill="url(#dots)"/>
    <motion.g style={reduce?{}:{x:dx,y:dy}}><SnakeMesh/></motion.g>
    </svg>
  </div>
}
