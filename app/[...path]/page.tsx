import { Plate } from "../plates";
import { Photo } from "../photo";
import { Chapters, shownPhotos } from "../chapters";
import { type Entry, pathFor } from "@/lib/content";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Download } from "lucide-react";
import { configured } from "@/lib/auth";
import { read, enabled } from "@/lib/store";
import { pages, tracks, email, asset } from "@/lib/content";
import { Gallery, Contact } from "../ui";
import {
  Header,
  Footer,
  Social,
  Projects,
  Story,
  Flow,
  collections,
} from "../shared";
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
    description: item?.label || pages[p as keyof typeof pages] + " · " + desc,
    metadataBase: new URL(origin),
    alternates: { canonical: "/" + path.join("/") },
    openGraph: { title, url: "/" + path.join("/"), images: ["/share.jpg"] },
  };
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
  const { list, photos, visible } = collections(data);
  const skills = list("skills"),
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
  const timeline = ["journey", "football", "leadership"].includes(page);
  const social = <Social />;
  return (
    <>
      <Header page={page} visible={visible} />
      <main className="wrap" id="main" data-page={page}>
        {e ? (
          <section>
            <Link className="text" href="/projects">
              ← All projects
            </Link>
            <div className="project-title">
              <h1>{e.title}</h1>
              {photos(e.id)
                .filter((x) => x.label === "Logo")
                .map((x) => (
                  <Photo key={x.id} item={x} view="logo" />
                ))}
            </div>
            <p className="lead">{e.label}</p>
            <small>{[e.status, e.role].filter(Boolean).join(" · ")}</small>
            <Plate e={e} detail />
            <div className="copy study">
              {e.body.split("\n").map((s, i) => (
                <div key={i}>
                  {i < 2 && (
                    <small>
                      {i === 0
                        ? "Challenge & contribution"
                        : "Decisions & outcome"}
                    </small>
                  )}
                  <p>{s}</p>
                </div>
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
                : page === "recruiter"
                  ? "Swanand Nalawade"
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
                        <p>
                          Final-year ENTC student at PVGCOET, Pune. I work
                          across AI applications, computer vision, embedded
                          systems and signal processing.
                        </p>
                        {social}
                        <nav className="jump" aria-label="Recruiter shortcuts">
                          <a href="#experience">Experience ↓</a>
                          <a href="#work">Projects ↓</a>
                          <a href="#awards">Recognition ↓</a>
                        </nav>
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
                    <h2 id="experience">Relevant experience</h2>
                    {stories("experience")}
                    <h2 id="work">Projects</h2>
                  </>
                )}
                <Projects
                  compact={page === "recruiter"}
                  items={projects.filter(match)}
                />
                {page === "recruiter" && (
                  <>
                    <h2 id="awards">Recognition</h2>
                    {stories("achievements").slice(0, 3)}
                  </>
                )}
              </>
            ) : (
              <>
                {timeline ? (
                  <Chapters page={page} data={data} />
                ) : (
                  stories(page)
                )}
                <Gallery
                  shown={
                    timeline
                      ? shownPhotos(page, list(page)).filter((id) =>
                          photos(page).some(
                            (x) =>
                              x.id === id &&
                              x.source === "Owner archive #" + id,
                          ),
                        )
                      : []
                  }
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
      <Footer visible={visible} />
    </>
  );
}
