import { portfolio as p } from "./content";
import { Graph, Theme, EvidenceLinks } from "./interactive";

const ui=p.ui;
const arrowPaths = {
  down: "M8 2v11m-4-4 4 4 4-4",
  up: "M8 14V3m-4 4 4-4 4 4",
  external: "M3 13 13 3M5 3h8v8",
  diagonal: "m3 3 10 10m-8 0h8V5",
};

function Arrow({direction = "down"}: {direction?: keyof typeof arrowPaths}) {
  return <svg className="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d={arrowPaths[direction]}/>
  </svg>;
}
export default function Page() {
  return <><EvidenceLinks/><a className="skip" href="#main">{ui.skip}</a>
  <header id="top"><div className="wrap bar flex items-center justify-between"><a href="#top" className="brand" aria-label={p.name+" "+ui.home}><span className="brandmark">{p.initials}</span><span>{p.name}</span></a><nav aria-label={ui.navigation}>{p.nav.map(([label,id])=><a key={id} href={"#"+id}>{label}</a>)}<Theme/></nav></div></header>
  <main className="wrap" id="main"><section className="hero">
    <div><div className="role"><i aria-hidden="true"/>{p.role}</div><h1>{p.name}</h1><p className="statement">{p.statement}</p>
    <p className="location"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></svg>{p.location}<a className="heroEmail" href={"mailto:"+p.email}>{p.email}</a></p>
    <div className="actions"><a className="primary" href="#projects">{ui.projects} <Arrow/></a>{p.resume&&<a className="secondary" download href={p.resume}>{ui.resume} <Arrow/></a>}{p.github&&<a href={p.github}>{ui.github} <Arrow direction="external"/></a>}</div></div>
    <Graph/>
  </section>
  <div className="metrics">{p.evidence.map(m=><a key={m.target} href={"#"+m.target}><small>{m.project}</small><strong>{m.value}</strong><span>{m.label}</span><i className="metricArrow" aria-hidden="true"><Arrow direction="diagonal"/></i></a>)}</div>
  <section id="projects" className="section"><h2>{ui.selected}</h2><div className="projects">{p.projects.map(item=><details id={"project-"+item.id} key={item.id}><summary><div><small>{item.field}</small><h3>{item.title}</h3><p>{item.problem}</p></div><time>{item.date}</time><span className="expand" aria-hidden="true"/></summary><div className="details">{[[ui.built,item.built],[ui.outcome,item.outcome]].map(([label,body])=><div key={label}><h4>{label}</h4><p>{body}</p></div>)}
    <div className="project-links">{item.links.map(link=>(
      <a key={link.href} href={link.href} aria-label={item.title+" — "+link.label}>{link.label} <Arrow direction="external"/></a>
    ))}</div></div></details>)}</div></section>
  <section id="experience" className="section"><h2>{ui.experience}</h2><p className="about">{p.about}</p>{p.experience.map(e=><article className="position" key={e.id} id={e.id}><div><time>{e.date}</time><h3>{e.org}</h3><small>{e.unit}</small></div><div><h4>{e.role}</h4><p>{e.body}</p></div></article>)}</section>
  <section className="section"><h2>{ui.skills}</h2><div className="skillgrid">{p.skills.map(([group,list])=><div key={group}><h3>{group}</h3><p>{list}</p></div>)}</div></section>
  <section className="section"><h2>{ui.background}</h2><div className="background">{p.background.map(([label,date,body])=><article key={label}><small>{date}</small><h3>{label}</h3><p>{body}</p></article>)}</div></section>
  <section id="contact" className="section contact"><h2>{ui.contact}</h2><a className="email" href={"mailto:"+p.email}>{p.email} <Arrow direction="external"/></a><div className="actions"><a href={p.github}>{ui.github} <Arrow direction="external"/></a>{p.linkedin&&<a href={p.linkedin}>{ui.linkedin} <Arrow direction="external"/></a>}</div></section>
  </main><footer className="wrap flex items-center justify-between"><small>{p.name}</small><a href="#top">{ui.top} <Arrow direction="up"/></a></footer></>
}
