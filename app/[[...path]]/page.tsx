import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowRight, Download } from "lucide-react";
import { configured } from "@/lib/auth";
import { read, enabled } from "@/lib/store";
import {
  pages,
  tracks,
  email,
  github,
  linkedin,
  pathFor,
  asset,
  type Entry,
} from "@/lib/content";
import { Header, Gallery, Contact } from "../ui";
import { Hero, Tracks } from "../hero";
type Props = {
  params: Promise<{ path?: string[] }>;
  searchParams: Promise<{ track?: string }>;
};
export const dynamic = "force-dynamic";
const origin = process.env.SITE_URL || "http://localhost:3000";
const desc =
  "Swanand Nalawade, ENTC student in Pune. Explore software, AI, electronics, signal processing and football.";
export async function generateMetadata({ params }: Props) {
  const path = (await params).path || [],
    [p, id] = path;
  const item = id
    ? (await read().catch(() => [])).find((x) => x.id === id)
    : null;
  const title = [
    item?.title || pages[p as keyof typeof pages],
    "Swanand Nalawade",
    !p ? "Software & Electronics" : null,
  ]
    .filter(Boolean)
    .join(" · ");
  return {
    title,
    description: item?.label || desc,
    metadataBase: new URL(origin),
    alternates: { canonical: "/" + path.join("/") },
    openGraph: { title, images: ["/share.jpg"] },
  };
}
type List = { items: Entry[] };
function Projects({ items }: List) {
  return (
    <div className="grid">
      {items.map((e) => (
        <Link className="project" key={e.id} href={pathFor(e)}>
          <div className="row">
            <small>
              {e.track === "all" ? "Software & hardware" : tracks[e.track]}
            </small>
            <ArrowUpRight size={19} />
          </div>
          <h3>{e.title}</h3>
          <p>{e.label}</p>
          <small>{[e.status, e.role].filter(Boolean).join(" · ")}</small>
        </Link>
      ))}
    </div>
  );
}
function Story({ e }: { e: Entry }) {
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
          <Link className="text" href="/research">
            Read about the research →
          </Link>
        )}
      </div>
    </article>
  );
}
function Flow({ e }: { e: Entry }) {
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
function Group({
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
        <Link className="text" href={url}>
          View all <ArrowRight size={16} />
        </Link>
      </div>
      {children}
    </section>
  );
}
async function Repo({ link }: { link: string }) {
  if (!link) return null;
  let language = "";
  if (/^https:\/\/github.com\/[\w-]+\/[\w-]+$/.test(link)) {
    try {
      const r = await fetch(
        link.replace("github.com", "api.github.com/repos"),
        {
          next: { revalidate: 21600 },
          signal: AbortSignal.timeout(1800),
          headers: process.env.GITHUB_TOKEN
            ? { Authorization: "Bearer " + process.env.GITHUB_TOKEN }
            : {},
        },
      );
      if (r.ok) language = (await r.json()).language;
    } catch {}
  }
  return (
    <a href={link} className="button">
      View source {language && "· " + language}
      <ArrowUpRight size={16} />
    </a>
  );
}
export default async function Page({ params, searchParams }: Props) {
  const path = (await params).path || [],
    [page = "", id] = path,
    data = await read().catch(() => null);
  if (!data)
    return (
      <main className="wrap">
        <section>
          <h1>Swanand Nalawade</h1>
          <p>
            The portfolio is temporarily unavailable. Please email me directly.
          </p>
          <a className="text" href={"mailto:" + email}>
            {email}
          </a>
        </section>
      </main>
    );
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
  const intro = list("profile")[0],
    skills = list("skills"),
    projects = list("projects"),
    e = projects.find((x) => x.id === id);
  const selected =
    page === "engineering"
      ? id
      : ["projects", "recruiter"].includes(page)
        ? (await searchParams).track
        : undefined;
  const track =
    selected === "hardware" || selected === "software" ? selected : "all";
  if (
    path.length > 2 ||
    (page && !visible.includes(page)) ||
    (id &&
      !(
        (page === "projects" && e) ||
        (page === "engineering" && track !== "all")
      ))
  )
    notFound();
  const match = (x: Entry) =>
    track === "all" || x.track === "all" || x.track === track;
  const title = pages[page as keyof typeof pages];
  const filters = (
    <div className="filters">
      {(Object.keys(tracks) as (keyof typeof tracks)[]).map((t) => (
        <Link
          key={t}
          aria-current={track === t ? "page" : undefined}
          href={
            "/" +
            page +
            (t === "all"
              ? ""
              : page === "engineering"
                ? "/" + t
                : "?track=" + t)
          }
        >
          {tracks[t]}
        </Link>
      ))}
    </div>
  );
  const resumes = (
    <div className="row">
      {list("resume")
        .filter(match)
        .map((r) => (
          <a key={r.id} className="button primary" href={asset(r)} download>
            <Download size={17} />
            {r.title} PDF
          </a>
        ))}
    </div>
  );
  const stories = (s: string) =>
    list(s)
      .filter(match)
      .map((x) => (
        <Story
          key={x.id}
          e={
            x.related === "research" && !visible.includes("research")
              ? { ...x, related: "" }
              : x
          }
        />
      ));
  const social = (
    <div className="row">
      <a href={"mailto:" + email}>{email}</a>
      <a href={github}>GitHub ↗</a>
      <a href={linkedin}>LinkedIn ↗</a>
    </div>
  );
  const sport = photos("football")[0];
  return (
    <>
      <Header page={page} visible={visible} />
      <main className="wrap" id="main">
        {!page ? (
          <>
            {intro && <Hero profile={intro} image={photos("profile")[0]} />}
            <Tracks items={skills} />
            {projects.some((x) => x.featured) && (
              <Group title="Selected work" url="/projects">
                <Projects items={projects.filter((x) => x.featured)} />
              </Group>
            )}
            {!!list("experience").length && (
              <Group title="Experience" url="/experience">
                {stories("experience")}
              </Group>
            )}
            {sport && visible.includes("football") && (
              <Link href="/football" className="banner">
                <img src={asset(sport)} alt={sport.title} loading="lazy" />
                <div>
                  <small>Football & refereeing</small>
                  <h2>Three seasons without a title.</h2>
                  <p>
                    From my first training sessions in Satara to captaining my
                    college team.
                  </p>
                  <span className="text">Follow the journey →</span>
                </div>
              </Link>
            )}
            {["achievements", "now", "vision"]
              .filter((s) => list(s).length)
              .map((s) => (
                <Link className="line" key={s} href={"/" + s}>
                  <small>{pages[s as keyof typeof pages]}</small>
                  {list(s)[0].title}
                  <ArrowUpRight />
                </Link>
              ))}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Person",
                  name: "Swanand Nalawade",
                  sameAs: [github, linkedin],
                }),
              }}
            />
          </>
        ) : e ? (
          <section>
            <Link className="text" href="/projects">
              ← All projects
            </Link>
            <div className="project-title">
              <h1>{e.title}</h1>
              {photos(e.id)
                .filter((x) => x.label === "Logo")
                .map((x) => (
                  <img key={x.id} src={asset(x)} alt={x.title} />
                ))}
            </div>
            <p className="lead">{e.label}</p>
            <small>{[e.status, e.role].filter(Boolean).join(" · ")}</small>
            <div className="copy">
              {e.body.split("\n").map((s, i) => (
                <p key={i}>{s}</p>
              ))}
            </div>
            {e.flow && <Flow e={e} />}
            <p>{e.stack}</p>
            <Repo link={e.link} />
            <Gallery items={photos(e.id).filter((x) => x.label !== "Logo")} />
          </section>
        ) : (
          <section>
            <small>Swanand Nalawade &nbsp; / &nbsp; Pune, India</small>
            <h1>
              {page === "engineering" && track !== "all"
                ? tracks[track]
                : title}
            </h1>
            {page === "contact" ? (
              <div className="grid">
                <div>
                  <h2>Let’s work together.</h2>
                  <p>
                    I’m exploring opportunities in software and electronics.
                  </p>
                  {social}
                </div>
                {enabled && configured ? (
                  <Contact />
                ) : (
                  <p>The form is unavailable. Please contact me by email.</p>
                )}
              </div>
            ) : page === "resume" ? (
              <>
                <p>
                  Download my original one-page résumés. For the latest research
                  status, see the research page.
                </p>
                {resumes}
                {stories("journey").filter((x) => x.key === "degree")}
              </>
            ) : ["projects", "recruiter", "engineering"].includes(page) ? (
              <>
                {filters}
                {page !== "projects" && (
                  <>
                    {page === "recruiter" && (
                      <>
                        {social}
                        <p>
                          {list("journey").find((x) => x.id === "degree")?.body}
                        </p>
                      </>
                    )}
                    {resumes}
                    <div className="grid skills">
                      {skills.filter(match).map((x) => (
                        <div key={x.id} className="skill">
                          <h3>{x.title}</h3>
                          <p>{x.body}</p>
                          <p>{x.stack}</p>
                          <div className="row">
                            {projects
                              .filter((p) => p.track === x.track)
                              .slice(0, 2)
                              .map((p) => (
                                <Link
                                  key={p.id}
                                  className="text"
                                  href={pathFor(p)}
                                >
                                  {p.title} ↗
                                </Link>
                              ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <h2>Relevant experience</h2>
                    {stories("experience")}
                    <h2>Projects</h2>
                  </>
                )}
                <Projects items={projects.filter(match)} />
                {page === "recruiter" && (
                  <>
                    <h2>Recognition</h2>
                    {stories("achievements").slice(0, 3)}
                  </>
                )}
              </>
            ) : (
              <>
                {page === "football" && sport && (
                  <img className="wide" src={asset(sport)} alt={sport.title} />
                )}
                {["journey", "football"].includes(page) && (
                  <div className="filters">
                    {list(page).map((x) => (
                      <a href={"#" + x.id} key={x.id}>
                        {x.label.split(" · ")[0]}
                      </a>
                    ))}
                  </div>
                )}
                {stories(page)}
                <Gallery
                  items={photos(page).filter((x) => x.label !== "Certificate")}
                />
                {photos(page).some((x) => x.label === "Certificate") && (
                  <>
                    <h2>Certificates</h2>
                    <Gallery
                      items={photos(page).filter(
                        (x) => x.label === "Certificate",
                      )}
                    />
                  </>
                )}
                {page === "about" && visible.includes("journey") && (
                  <Link href="/journey" className="text">
                    Explore my journey →
                  </Link>
                )}
              </>
            )}
          </section>
        )}
      </main>
      <footer className="wrap">
        <div className="row between">
          <Link href="/contact">Get in touch ↗</Link>
          {social}
        </div>
        <div className="row">
          {visible.map((s) => (
            <Link key={s} href={"/" + s}>
              {pages[s as keyof typeof pages]}
            </Link>
          ))}
        </div>
      </footer>
    </>
  );
}
