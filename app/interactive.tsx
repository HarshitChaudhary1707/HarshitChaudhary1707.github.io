"use client";
import { useEffect, useState } from "react";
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

// Project a twisted toroidal mesh into two dimensions. Depth controls density and contrast.
const rings=58, strands=16;
const mesh=Array.from({length:rings},(_,i)=>Array.from({length:strands},(_,j)=>{
  const a=2*Math.PI*i/rings, b=2*Math.PI*j/strands + a*2, r=112+37*Math.cos(b);
  const x=r*Math.cos(a), y=r*Math.sin(a), z=35*Math.sin(b)+26*Math.sin(a*2);
  const v=y*.55-z*.84;
  return {x:210+x*.86-v*.51,y:145+x*.51+v*.86, depth:y*.84+z*.55};
}));
const layers=Array.from({length:8},()=>({edges:"",nodes:""}));
const xy=(point:{x:number,y:number})=>point.x.toFixed(1)+","+point.y.toFixed(1);
mesh.forEach((ring,i)=>ring.forEach((pt,j)=>{
  const layer=layers[Math.min(7,Math.max(0,Math.floor((pt.depth+155)/310*8)))];
  layer.edges+="M"+xy(pt)+"L"+xy(mesh[(i+1)%rings][j]);
  if(i%2===0)layer.edges+="M"+xy(pt)+"L"+xy(ring[(j+1)%strands]);
  if((i+j)%4===0)layer.nodes+="M"+xy(pt)+"h.1";
}));
export function Graph() {
  const reduce=useReducedMotion(), x=useMotionValue(0), y=useMotionValue(0);
  const dx=useSpring(x,{stiffness:100,damping:24}),dy=useSpring(y,{stiffness:100,damping:24});
  return <div className="graph" aria-hidden="true" onPointerMove={e=>{
    if(reduce || e.pointerType==="touch")return;
    const r=e.currentTarget.getBoundingClientRect(); x.set(16*((e.clientX-r.left)/r.width-.5));y.set(12*((e.clientY-r.top)/r.height-.5));
  }} onPointerLeave={()=>{x.set(0);y.set(0)}}>
    <svg viewBox="0 0 420 290" fill="none"><defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".75" fill="currentColor" opacity=".22"/></pattern></defs>
    <rect x="0" y="0" width="420" height="290" fill="url(#dots)"/>
    <motion.g style={reduce?{}:{x:dx,y:dy}}><g className="mesh-orbit">{layers.map((layer,i)=><g key={i} opacity={.28+i*.09}><path d={layer.edges} stroke="currentColor" strokeWidth=".7"/><path d={layer.nodes} stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"/></g>)}</g></motion.g>
    </svg>
  </div>
}
