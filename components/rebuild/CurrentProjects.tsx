"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import { filterProjects, industryTags, showcaseProjects, websiteTypeTags } from "@/lib/current-projects";
import { getProjectBadge } from "./ProjectSampleBadge";
import ProjectPreview from "./ProjectPreview";
import styles from "./current-projects.module.css";

export default function CurrentProjects({ heading = "Website projects" }: { heading?: string }) {
  const [industries, setIndustries] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLParagraphElement>(null);
  const projects = filterProjects(showcaseProjects, { industries, types, query });
  const filterCount = industries.length + types.length;
  const hasFilters = filterCount > 0 || query.length > 0;

  function toggle(group: "industry" | "type", id: string) {
    const update = (selected: string[]) => selected.includes(id) ? selected.filter(tag => tag !== id) : [...selected, id];
    if (group === "industry") setIndustries(update); else setTypes(update);
  }
  function reset() { setIndustries([]); setTypes([]); setQuery(""); }
  function showResults() {
    setFiltersOpen(false);
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
      countRef.current?.focus({ preventScroll: true });
    });
  }

  return <section id="current-projects" className={`rebuild-section ${styles.section}`} aria-labelledby="current-projects-heading">
    <header className={styles.heading}>
      <div><h2 id="current-projects-heading" className="rebuild-section-heading">{heading}</h2><p>Different businesses. Thoughtfully built websites.</p></div>
      <span className={styles.previewNote}>Desktop &amp; mobile, side by side.</span>
    </header>
    <div className={styles.layout}>
      <aside className={styles.sidebar} aria-label="Project filters">
        <button type="button" className={styles.mobileToggle} aria-expanded={filtersOpen} aria-controls="project-filter-panel" onClick={() => setFiltersOpen(!filtersOpen)}>
          <SlidersHorizontal size={17} aria-hidden="true" />Filter projects{filterCount > 0 && <span>{filterCount}</span>}<ArrowDown size={16} aria-hidden="true" />
        </button>
        <div id="project-filter-panel" className={styles.filterPanel} data-open={filtersOpen}>
          <div className={styles.filterHeader}><h3>Explore the work</h3>{hasFilters && <button type="button" onClick={reset}>Clear all</button>}</div>
          <label className={styles.search}><Search size={16} aria-hidden="true" /><span className="sr-only">Search projects</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a project" /></label>
          <button type="button" className={styles.allProjects} aria-pressed={!hasFilters} onClick={reset}>All projects<span>{showcaseProjects.length}</span></button>
          <p className={styles.filterHint}>Choose one or more in each group.</p>
          <fieldset className={styles.filterGroup}>
            <legend>Industry</legend>
            {industryTags.map(tag => <label key={tag.id} className={styles.option}>
              <input type="checkbox" checked={industries.includes(tag.id)} onChange={() => toggle("industry", tag.id)} />
              <span>{tag.label}</span><small aria-hidden="true">{showcaseProjects.filter(project => project.industries.includes(tag.id)).length}</small>
            </label>)}
          </fieldset>
          <fieldset className={styles.filterGroup}>
            <legend>Website type</legend>
            {websiteTypeTags.map(tag => <label key={tag.id} className={styles.option}>
              <input type="checkbox" checked={types.includes(tag.id)} onChange={() => toggle("type", tag.id)} />
              <span>{tag.label}</span><small aria-hidden="true">{showcaseProjects.filter(project => project.types.includes(tag.id)).length}</small>
            </label>)}
          </fieldset>
          <details className={styles.directory}>
            <summary>Jump to a project <ArrowDown size={14} aria-hidden="true" /></summary>
            <nav aria-label="Jump to a project">{projects.map(project => <a key={project.slug} href={`#project-${project.slug}`}>{project.name}<ArrowUpRight size={12} aria-hidden="true" /></a>)}</nav>
          </details>
          <button type="button" className={styles.showResults} onClick={showResults}>Show {projects.length} {projects.length === 1 ? "project" : "projects"}<ArrowDown size={16} aria-hidden="true" /></button>
        </div>
      </aside>
      <div className={styles.results} ref={resultsRef}>
        <div className={styles.resultsBar}>
          <p role="status" aria-live="polite" aria-atomic="true" tabIndex={-1} ref={countRef}>{projects.length === showcaseProjects.length ? `${projects.length} projects` : `${projects.length} of ${showcaseProjects.length} projects`}</p>
          <span>Made for real businesses.</span>
        </div>
        {hasFilters && <div className={styles.activeFilters} aria-label="Selected filters">
          {industryTags.filter(tag => industries.includes(tag.id)).map(tag => <button type="button" key={tag.id} onClick={() => toggle("industry", tag.id)} aria-label={`Remove ${tag.label} filter`}>{tag.label}<X size={13} aria-hidden="true" /></button>)}
          {websiteTypeTags.filter(tag => types.includes(tag.id)).map(tag => <button type="button" key={tag.id} onClick={() => toggle("type", tag.id)} aria-label={`Remove ${tag.label} filter`}>{tag.label}<X size={13} aria-hidden="true" /></button>)}
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">Search: {query}<X size={13} aria-hidden="true" /></button>}
          <button type="button" className={styles.clearFilters} onClick={reset}>Clear all filters</button>
        </div>}
        <div className={styles.grid} aria-label="Website project gallery">
          {projects.map(project => {
            const badge = getProjectBadge(project.url, project.slug);
            const status = badge === "WIP" ? "In progress" : badge === "Sample" ? "Preview" : "Live";
            const tags = [industryTags.find(tag => tag.id === project.industries[0])?.label, ...project.types.slice(0, 2).map(id => websiteTypeTags.find(tag => tag.id === id)?.label)];
            return <article id={`project-${project.slug}`} key={project.slug} className={styles.project} data-project={project.slug} tabIndex={-1}>
              <a className={styles.projectLink} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name} website (${status}; opens in a new tab)`}>
                <ProjectPreview project={project} />
                <div className={styles.caption}>
                  <div className={styles.projectTitle}><h3>{project.name}</h3><span className={styles.status} data-status={status}>{status}</span></div>
                  <span className={styles.action}>Visit website<ArrowUpRight size={16} aria-hidden="true" /></span>
                </div>
              </a>
              <p className={styles.description}>{project.description}</p>
              <ul className={styles.tags} aria-label="Project categories">{tags.map(tag => tag && <li key={tag}>{tag}</li>)}</ul>
            </article>;
          })}
        </div>
        {projects.length === 0 && <div className={styles.empty}>
          <Search size={25} aria-hidden="true" /><h3>No projects match this combination.</h3><p>Try another industry, website type or search.</p><button type="button" className="rebuild-button-secondary" onClick={reset}>Show all projects</button>
        </div>}
      </div>
    </div>
  </section>;
}
