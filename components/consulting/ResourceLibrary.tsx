import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./library.module.css";

const sections = [["/blog","Blog & guides"],["/ebooks","Ebooks & checklists"],["/case-studies","Case studies"]];

export function LibraryHeader({active,title,children,search}:{active:string;title:string;children:ReactNode;search?:ReactNode}) {
  return <header className={styles.header}>
    <Link href="/resources" className={styles.label}>Ingenium resources</Link>
    <h1>{title}</h1>
    <p className="consult-lead">{children}</p>
    {search}
    <nav aria-label="Resource collections">{sections.map(([url,name]) =>
      <Link key={url} href={url} aria-current={active === url ? "page" : undefined}>{name}</Link>
    )}</nav>
  </header>;
}

export function LibraryGrid({children}:{children:ReactNode}) {
  return <section className={styles.grid}>{children}</section>;
}

export function ResourceCard({title,href,summary,image,alt="",label,meta,download=false,action}:{
  title:string;href:string;summary:string;image?:string;alt?:string;label:ReactNode;meta?:ReactNode;download?:boolean;action:string;
}) {
  return <article className={styles.card}>
    <div className={download ? styles.book : styles.photo}>
      {/* Public CMS covers may come from a different host for each publication. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image || "/brand/ingenium-logo.png"} alt={alt} loading="lazy" data-placeholder={!image || undefined} />
    </div>
    <div className={styles.label}>{label}</div>
    <h2><a href={href} download={download || undefined}>{title}<span className="sr-only"> — {action}</span></a></h2>
    <p>{summary}</p>
    {meta && <div className={styles.meta}>{meta}</div>}
    <span aria-hidden="true" className={styles.action}>{action} {download ? "↓" : "→"}</span>
  </article>;
}
