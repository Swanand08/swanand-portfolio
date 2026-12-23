import { Plate } from "./plates";
import {
  ArrowUpRight,
  ArrowRight,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import {
  pages,
  tracks,
  github,
  linkedin,
  email,
  pathFor,
  type Entry,
} from "@/lib/content";
export function Header({ page, visible }: { page: string; visible: string[] }) {
  const main = [
    "",
    "engineering",
    "projects",
    "experience",
    "football",
    "contact",
  ];
  const nav = (id: string) => (
    <a
      key={id}

      aria-current={page === id ? "page" : undefined}
      href={"/" + id}
    >
      {id === "football"
        ? "Football"
        : id
          ? pages[id as keyof typeof pages]
          : "Home"}
    </a>
  );
  return (
    <header>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap bar">
        <a className="brand" href="/" aria-label="SN. Swanand Nalawade home">
          SN<span>.</span>
        </a>
        <nav>{main.filter((i) => !i || visible.includes(i)).map(nav)}</nav>
        <button
          id="more"
          className="plain more"
          aria-expanded="false"
          aria-controls="menu-pages"
          aria-label="More pages"
        >
          <span>
            More <ChevronDown size={14} />
          </span>
          <X />
          <Menu />
        </button>

        <div id="menu-pages" className="dropdown" hidden>
          {[...main, ...visible.filter((i) => !main.includes(i))]
            .filter((i) => !i || visible.includes(i))
            .map(nav)}
        </div>
        <button className="plain theme" aria-label="Switch theme">
          <Sun size={19} />
          <Moon size={19} />
        </button>
        <a className="button small" href="/recruiter">
          Recruiter view <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}
type List = { items: Entry[] };
export function Projects({
  items,
  compact = false,
}: List & { compact?: boolean }) {
  return (
    <div className={compact ? "grid brief" : "showcase"}>
      {items.map((e) => (
        <a className="project" key={e.id} href={pathFor(e)}>
          {!compact && <Plate e={e} />}
          <div className="projectCopy">
            <div className="row">
              <small>
                {e.track === "all" ? "Software & hardware" : tracks[e.track]}
              </small>
              <ArrowUpRight size={19} />
            </div>
            <h3>{e.title}</h3>
            <p>{e.label}</p>
            <small>{[e.status, e.role].filter(Boolean).join(" · ")}</small>
          </div>
        </a>
      ))}
    </div>
  );
}
export function Story({ e }: { e: Entry }) {
  return (
    <article
      id={e.id}
      className={
        ["journey", "football"].includes(e.section) ? "milestone" : undefined
      }
    >
      <div>
        <small>{e.label}</small>
        {e.role && <p>{e.role}</p>}
      </div>
      <div>
        <h3>{e.title}</h3>
        {e.body.split("\n").map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {e.status && <strong>{e.status}</strong>}
        {e.stack && <p>{e.stack}</p>}
        {e.flow && <Flow e={e} />}
        {e.link && (
          <a className="text" href={e.link}>
            View source ↗
          </a>
        )}
        {e.related === "research" && (
          <a className="text" href="/research">
            Read about the research →
          </a>
        )}
      </div>
    </article>
  );
}
export function Flow({ e }: { e: Entry }) {
  return (
    <details open>
      <summary>
        {e.status === "In development"
          ? "Planned architecture"
          : "How it works"}
      </summary>
      <ol className="flow">
        {e.flow.split(">").map((s, i) => (
          <li key={i}>
            <small>0{i + 1}</small>
            {s}
          </li>
        ))}
      </ol>
    </details>
  );
}
export function Group({
  title,
  url,
  children,
}: {
  title: string;
  url: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="row between">
        <h2>{title}</h2>
        <a className="text" href={url}>
          View all <ArrowRight size={16} />
        </a>
      </div>
      {children}
    </section>
  );
}
export function collections(data: Entry[]) {
  const list = (s: string) => data.filter((e) => e.section === s);
  const photos = (related: string) =>
    list("media").filter((e) => e.related === related);
  const visible = [
    "engineering",
    "projects",
    "about",
    "journey",
    "experience",
    "research",
    "football",
    "leadership",
    "achievements",
    "beyond-engineering",
    "now",
    "vision",
    "reflections",
    "resume",
    "recruiter",
    "contact",
  ].filter(
    (s) =>
      ["engineering", "contact", "recruiter"].includes(s) || list(s).length,
  );
  return { list, photos, visible };
}
export function Social() {
  const social = (
    <div className="row">
      <a href={"mailto:" + email}>{email}</a>
      <a href={github}>GitHub ↗</a>
      <a href={linkedin}>LinkedIn ↗</a>
    </div>
  );
  return social;
}
export function Footer({ visible }: { visible: string[] }) {
  return (
    <footer className="wrap">
      <div className="row between">
        <a href="/contact">Let’s work together ↗</a>
        <Social />
      </div>
      <div className="directory">
        {[
          ["Engineering", "engineering", "projects", "experience", "research"],
          ["Background", "about", "journey", "leadership", "achievements"],
          [
            "Life & goals",
            "football",
            "beyond-engineering",
            "now",
            "vision",
            "reflections",
          ],
          ["Recruiting", "recruiter", "resume", "contact"],
        ].map(([name, ...ids]) => (
          <div key={name}>
            <small>{name}</small>
            {ids
              .filter((id) => visible.includes(id))
              .map((id) => (
                <a key={id} href={"/" + id}>
                  {pages[id as keyof typeof pages]}
                </a>
              ))}
          </div>
        ))}
      </div>
    </footer>
  );
}
