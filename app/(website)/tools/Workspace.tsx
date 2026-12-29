"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  Clock,
  Globe,
  LayoutGrid,
  Megaphone,
  Search,
  ShieldCheck,
  TrendingUp,
  Workflow,
  Settings2,
  X,
} from "lucide-react";
import { categories, tools, type Tool } from "@/lib/business-tools";
import Worksheet from "./Worksheet";
import Calculator from "./Calculator";
import "./tools.css";

type DirectoryEntry = Pick<Tool, "slug" | "title" | "category" | "description" | "audience" | "action" | "minutes" | "art" | "fields" | "method">;
const directory: DirectoryEntry[] = [{
  slug: "contract-mobilisation-check", title: "First Shift Check", category: "Strategy & Operations",
  description: "Compare sales and operations across five site starts and print a handover plan.",
  audience: "Commercial cleaning contractors", action: "Check five starts", minutes: 5, art: 6,
  method: "Contract mobilisation, first shift readiness, site access and staff time", fields: [],
}, ...tools];

const icons = [TrendingUp, Megaphone, Globe, Workflow, Settings2];
const keys = ["sales", "marketing", "website", "automation", "operations"];
const groups = categories.map((name, i) => ({
  name,
  key: keys[i],
  icon: icons[i],
  list: directory.filter((t) => t.category === name),
}));
const url = (t: DirectoryEntry) => "/tools/" + t.slug;

function Card({ tool: t }: { tool: DirectoryEntry }) {
  const Icon = icons[categories.indexOf(t.category)];
  return (
    <Link href={url(t)} className="bt-card bt-panel">
      <div className={"bt-art art-" + t.art}>
        <Icon size={25} />
        <strong>{t.category}</strong>
      </div>
      <div className="bt-copy">
        <h2>{t.title}</h2>
        <p>{t.description}</p>
        <small>For {t.audience[0].toLowerCase() + t.audience.slice(1)}</small>
        <div className="bt-between">
          <b>
            {t.action} <ArrowRight size={18} />
          </b>
          <small>
            <Clock size={16} /> {t.minutes} min
          </small>
        </div>
      </div>
    </Link>
  );
}
export default function Workspace({
  slug,
  category,
  children,
}: {
  slug?: string;
  category?: string;
  children?: React.ReactNode;
}) {
  const [query, search] = useState("");
  const router = useRouter();
  const tool = tools.find((t) => t.slug === slug);
  const group = groups.find((g) =>
    tool ? g.name === tool.category : g.key === category,
  );
  const term = query.trim().toLowerCase();
  const list = term
    ? directory.filter((t) =>
        term
          .split(/\s+/)
          .every((word) =>
            [
              t.title,
              t.category,
              t.description,
              t.audience,
              t.method,
              ...t.fields.map((f) => f.label),
            ]
              .join(" ")
              .toLowerCase()
              .includes(word),
          ),
      )
    : (group?.list ?? directory);
  return (
    <div className="bt">
      <aside className="bt-sidebar">
        <Link href="/tools" className="bt-brand">
          <LayoutGrid /> Business tools
        </Link>
        <select
          className="bt-dropdown"
          aria-label="Browse tool categories"
          value={group?.key ?? ""}
          onChange={(e) => {
            search("");
            router.push(
              e.target.value ? "/tools?category=" + e.target.value : "/tools",
            );
          }}
        >
          <option value="">All tools ({directory.length})</option>
          {groups.map((g) => (
            <option disabled={!g.list.length} key={g.key} value={g.key}>
              {g.name} ({g.list.length || "WIP"})
            </option>
          ))}
        </select>
        <nav aria-label="Tool categories">
          <Link
            href="/tools"
            aria-current={!group ? "page" : undefined}
            onClick={() => search("")}
          >
            <LayoutGrid />
            All tools<span>{directory.length}</span>
          </Link>
          {groups.map(({ name, key, icon: Icon, list }, i) =>
            list.length ? (
              <Link
                key={key}
                href={"/tools?category=" + key}
                aria-current={
                  group?.key === key ? (tool ? "true" : "page") : undefined
                }
                onClick={() => search("")}
              >
                <Icon className={"bt-icon-" + i} />
                {name}
                <span>{list.length}</span>
              </Link>
            ) : (
              <span key={key} aria-disabled="true">
                <Icon />
                {name}
                <span>WIP</span>
              </span>
            ),
          )}
        </nav>
        <p>
          <ShieldCheck size={18} />
          No sign-up required
        </p>
      </aside>
      <section className="bt-main">
        <div className="bt-between bt-heading">
          <h1>{tool ? tool.title : (group?.name ?? "Free business tools")}</h1>
          <div className="bt-search">
            <Search size={19} />
            <input
              aria-label="Search tools"
              placeholder="Search tools"
              type="text"
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") search("");
              }}
            />
            {query && (
              <button aria-label="Clear search" onClick={() => search("")}>
                <X size={18} />
              </button>
            )}
          </div>
        </div>
        {(!tool || term) && (
          <>
            <p role="status">
              {term
                ? list.length +
                  " matching " +
                  (list.length === 1 ? "tool" : "tools")
                : group
                  ? "Choose a tool to try it with your own numbers."
                  : "Choose from " +
                    directory.length +
                    " free tools for sales, marketing, websites, automation and operations. No sign-up required."}
            </p>
            {list.length ? (
              <div className="bt-grid">
                {list.map((t) => (
                  <Card key={t.slug} tool={t} />
                ))}
              </div>
            ) : (
              <p>
                Try a different search or{" "}
                <Link href="/tools" onClick={() => search("")}>
                  browse all tools
                </Link>
                .
              </p>
            )}
          </>
        )}
        {tool && (
          <div hidden={!!term}>
            {group && group.list.length > 2 && (
              <label className="bt-picker">
                {group.name}
                <select
                  value={url(tool)}
                  onChange={(e) => router.push(e.target.value)}
                >
                  {group.list.map((t) => (
                    <option key={t.slug} value={url(t)}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {group && group.list.length === 2 && (
              <nav aria-label={tool.category} className="bt-tabs">
                {group.list.map((t) => (
                  <Link
                    aria-current={tool === t ? "page" : undefined}
                    href={url(t)}
                    key={t.slug}
                  >
                    {t.title}
                  </Link>
                ))}
              </nav>
            )}
            {tool.prompts ? (
              <Worksheet key={tool.slug} tool={tool} />
            ) : (
              <Calculator tool={tool} />
            )}
            {children}
          </div>
        )}
      </section>
    </div>
  );
}
