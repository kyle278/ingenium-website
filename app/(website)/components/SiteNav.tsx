"use client";
import { EditorImage, EditorLink, EditorText } from "@/components/website-editor/Editable";


import { consultingServices } from "@/lib/consulting";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const menus = {
  Services: [
    ["/services", "All services"],
    ["/industries", "Industries"],
    ...consultingServices.map(item => ["/services/" + item.slug, item.name]),
    ["/packages", "Engagements & pricing"],
  ],
  Resources: [
    ["/resources", "All resources"],
    ["/blog", "Blog"],
    ["/tools", "Free tools"],
    ["/ebooks", "Ebooks & checklists"],
    ["/case-studies", "Case studies"],
  ],
};
type MenuName = keyof typeof menus;
const links = [{ href: "/results", label: "Our work" }, { href: "/how-it-works", label: "Approach" }, { href: "/about", label: "About" }];

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<MenuName | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const triggers = useRef<Partial<Record<MenuName, HTMLButtonElement | null>>>({});
  const navRef = useRef<HTMLElement>(null);
  function close() { setOpen(false); setActive(null); }
  useEffect(() => {
    const dismiss = (event: PointerEvent) => { if (navRef.current && !navRef.current.contains(event.target as Node)) { setOpen(false); setActive(null); } };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  return <header className="site-header brand-navigation" ref={navRef} onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close(); }} onKeyDown={event => {
    if (event.key !== "Escape") return;
    if (active) { event.stopPropagation(); setActive(null); triggers.current[active]?.focus(); }
    else if (open) { setOpen(false); menuButton.current?.focus(); }
  }}><div className="site-header-inner">
    <EditorLink editorId="rebuild.app.website.components.SiteNav.tsx.link.cd1475f71db4" href="/" className="site-brand" aria-label="Ingenium home" onClick={close}><EditorImage editorId="rebuild.app.website.components.SiteNav.tsx.image.e3821b3f6333" src="/brand/ingenium-logo.png" alt="" width={1000} height={245} sizes="(max-width: 600px) 180px, 204px" className="site-brand-logo" priority /></EditorLink>
    <button ref={menuButton} className="mobile-menu-button" type="button" aria-expanded={open} aria-controls="site-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => { setOpen(!open); setActive(null); }}>{open ? <X size={23} /> : <Menu size={23} />}</button>
    <nav id="site-navigation" aria-label="Main navigation" className={`site-navigation ${open ? "is-open" : ""}`}>
      {(Object.keys(menus) as MenuName[]).map(name => (
        <div className="services-navigation" key={name}
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(current => current === name ? null : current); }}>
          <button ref={node => { triggers.current[name] = node; }} type="button" className="nav-link" aria-expanded={active === name} aria-controls={name + "-dropdown"}
            onClick={() => setActive(active === name ? null : name)}>{name}<ChevronDown size={14} className={active === name ? "rotate-chevron" : undefined} aria-hidden="true" /></button>
          <div id={name + "-dropdown"} className="services-dropdown" hidden={active !== name}>
            {menus[name].map(([href, label]) => <Link key={href} href={href} onClick={close} aria-current={pathname === href ? "page" : undefined}><span>{label}<ArrowUpRight size={16} aria-hidden="true" /></span></Link>)}
          </div>
        </div>
      ))}
      {links.map(item => <EditorLink editorId="rebuild.app.website.components.SiteNav.tsx.link.9d5b4255e5e1" identity={item.href} key={item.href} className="nav-link" href={item.href} onClick={close} aria-current={pathname.startsWith(item.href) ? "page" : undefined}><EditorText editorId="rebuild.app.website.components.SiteNav.tsx.text.6d349d07aa85" identity={item.href} tag="Link" value={item.label} /></EditorLink>)}
      <EditorLink editorId="rebuild.app.website.components.SiteNav.tsx.link.2d7331e63eee" href="/book-a-call" className="rebuild-button nav-cta" onClick={close}><EditorText editorId="rebuild.app.website.components.SiteNav.tsx.text.4ad4f7e7d1e3" tag="Link" value={"Request a free call"} /><ArrowUpRight size={16} aria-hidden="true" /></EditorLink>
    </nav>
  </div><div className="site-scroll-progress" aria-hidden="true" /></header>;
}
