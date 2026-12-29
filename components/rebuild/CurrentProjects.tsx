"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { filterPrefix } from "@/lib/portfolio-filters";
import { ArrowUpRight, Layers, Search, SlidersHorizontal, X } from "lucide-react";
import { portfolio, services, serviceKeys, selectWork, projectListSchema, type Work } from "@/lib/portfolio";
import ProjectPreview from "./ProjectPreview";
import styles from "./current-projects.module.css";

function watchFilters(update: () => void) {
  window.addEventListener("hashchange", update);
  window.addEventListener("popstate", update);
  window.addEventListener("portfoliochange", update);
  return () => {
    window.removeEventListener("hashchange", update);
    window.removeEventListener("popstate", update);
    window.removeEventListener("portfoliochange", update);
  };
}
function readFilters() {
  const hash = window.location.hash;
  return hash.startsWith(filterPrefix) ? hash.slice(filterPrefix.length) : "";
}

function ProjectCard({ project }: { project: Work }) {
  const {slug, href, name, website, badge, tags, image, featured, description} = project;
  return <article id={slug === "carlow-hearing" ? slug : "project-" + slug} data-project={slug} className={styles.project}>
    <Link href={href} className={styles.card} aria-labelledby={"name-" + slug} aria-describedby={"description-" + slug}>
      <div className={styles.art}>
        {website ? <ProjectPreview project={website} gallery/> : image ?
          <Image src={image} alt={project.imageAlt ?? name} width={1536} height={1024} sizes="(max-width: 700px) 90vw, (max-width: 1050px) 45vw, 390px" priority={featured} fetchPriority={featured ? "high" : "auto"}/> :
          <Layers aria-hidden="true" size={60} strokeWidth={1.2}/>}
        {featured && <span className={styles.featured}>Featured</span>}
      </div>
      <div className={styles.body}>
        <div className={styles.title}>
          <h2 id={"name-"+slug}>{name}</h2><ArrowUpRight size={21} aria-hidden="true"/>
        </div>
        <p id={"description-"+slug}>{description}</p>
        <ul className={styles.tags} aria-label="Project services">
          {badge && <li className={styles.status}>{badge}</li>}
          {tags.map(key => <li key={key}>{services[key]}</li>)}
          {project.otherServices?.map(label => <li key={label}>{label}</li>)}
        </ul>
      </div>
    </Link>
  </article>;
}

export default function CurrentProjects({ published = [], site }: { published?: Work[]; site: string }) {
  const filters = useSyncExternalStore(watchFilters, readFilters, () => "");
  const params = new URLSearchParams(filters);
  const [query, setQuery] = useState("");
  const [more, setMore] = useState(false);
  const items = [...portfolio, ...published];
  const options = [
    ...serviceKeys.map(key=>({key,label:services[key]})),
    ...[...new Set(published.flatMap(item=>item.otherServices || []))].map(key=>({key,label:key}))
  ];
  const selected = params.getAll("work").filter(s=>options.some(o=>o.key===s));
  const industries = [...new Set(items.flatMap(p=>p.industries))].sort();
  const formats = [...new Set(items.flatMap(p=>p.formats))].sort();
  const industry = industries.find(s=>s===params.get("industry")) || "";
  const format = formats.find(s=>s===params.get("format")) || "";
  const sort = params.get("sort");
  const order = sort === "az" || sort === "za" ? sort : "";
  const projects = selectWork(items,selected,industry,format,query,order);
  function change(values: Record<string,string[]>) {
    const url = new URL(window.location.href);
    const next = new URLSearchParams(filters);
    for (const [key, entries] of Object.entries(values)) {
      next.delete(key);
      entries.filter(Boolean).forEach(entry=>next.append(key,entry));
    }
    url.hash = next.size ? filterPrefix + next.toString() : "";
    window.history.replaceState(null,"",url);
    window.dispatchEvent(new Event("portfoliochange"));
  }
  function reset() {
    setQuery("");
    change({work:[], industry:[], format:[]});
  }
  const filtered = Boolean(selected.length || industry || format || query);
  return <section id="current-projects" className={styles.section} aria-label="Projects">
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(projectListSchema(projects, site)).replace(/</g,"\\u003c")
    }}/>
    <div className={styles.filters}>
      <div className={styles.services} role="group" aria-label="Filter by service">
        <button type="button" aria-pressed={!filtered} onClick={reset}>All projects</button>
        {options.map(({key,label})=><button type="button" key={key} aria-pressed={selected.includes(key)}
          onClick={()=>change({work:selected.includes(key)?selected.filter(v=>v!==key):[...selected,key]})}>{label}</button>)}
      </div>
      <div className={styles.toolbar}>
        <label className={styles.search}>
          <Search size={17} aria-hidden="true"/>
          <input aria-label="Search projects" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects"/>
        </label>
        <button className={styles.more} type="button" aria-expanded={more} aria-controls="project-options" onClick={()=>setMore(!more)}>
          <SlidersHorizontal size={16}/>Filters &amp; sort{(industry || format) && " (" + [industry,format].filter(Boolean).length + ")"}
        </button>
        <div className={styles.options} id="project-options" data-expanded={more}>
          <select aria-label="Industry" value={industry} onChange={e=>change({industry:[e.target.value]})}>
            <option value="">All industries</option>{industries.map(s=><option key={s}>{s}</option>)}
          </select>
          <select aria-label="Website type" value={format} onChange={e=>change({format:[e.target.value]})}>
            <option value="">All site types</option>{formats.map(s=><option key={s}>{s}</option>)}
          </select>
          <select aria-label="Sort projects" value={order} onChange={e=>change({sort:[e.target.value]})}>
            <option value="">Featured first</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option>
          </select>
        </div>
        <div className={styles.count}>
          <span role="status">{projects.length} {projects.length===1?"project":"projects"}</span>
          {filtered && <button type="button" onClick={reset}><X size={14}/>Clear filters</button>}
        </div>
      </div>
    </div>
    <div className={styles.grid}>
      {projects.map(project=><ProjectCard key={project.href} project={project}/>)}
    </div>
    {!projects.length && <div className={styles.empty}>
      <h2>No matching projects</h2><button className="rebuild-text-link" onClick={reset}>Show all projects</button>
    </div>}
  </section>;
}
