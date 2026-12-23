import { Photo } from "@/app/photo";
import Head from "next/head";
import { ArrowUpRight } from "lucide-react";
import { Instrument } from "@/app/instrument";
import { Hero } from "@/app/hero";
import {
  Header,
  Footer,
  Projects,
  Story,
  Group,
  collections,
} from "@/app/shared";
import { pages, github, linkedin, email, type Entry } from "@/lib/content";

// Interactive enhancements load independently of React hydration.
// A fresh server render keeps draft visibility in sync with the CMS.
export const config = { runtime: "nodejs", unstable_runtimeJS: false };
export async function getServerSideProps() {
  const { read } = await import("@/lib/database.server");
  return {
    props: {
      data: await read().catch(() => null),
      origin: process.env.SITE_URL || "http://localhost:3000",
    },
  };
}
export default function Home({
  data,
  origin,
}: {
  data: Entry[] | null;
  origin: string;
}) {
  if (!data)
    return (
      <main className="wrap">
        <h1>Swanand Nalawade</h1>
        <p>The portfolio is temporarily unavailable.</p>
        <a href={"mailto:" + email}>{email}</a>
      </main>
    );
  const { list, photos, visible } = collections(data);
  const intro = list("profile")[0],
    skills = list("skills"),
    projects = list("projects"),
    sport =
      photos("football").find((x) => x.id === "12") || photos("football")[0];
  const stories = (section: string) =>
    list(section).map((e) => (
      <Story
        key={e.id}
        e={
          e.related === "research" && !visible.includes("research")
            ? { ...e, related: "" }
            : e
        }
      />
    ));
  const title = "Swanand Nalawade · Software & Electronics";
  const description =
    "Swanand Nalawade, ENTC student in Pune. Explore software, AI, electronics, signal processing and football.";
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={origin + "/"} />
        <link rel="icon" href="/icon.svg" />
        <meta property="og:url" content={origin + "/"} />
        <meta property="og:type" content="profile" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={origin + "/share.jpg"} />
      </Head>
      <Header page="" visible={visible} />
      <main className="wrap" id="main">
        <>
          {intro && <Hero profile={intro} image={photos("profile")[0]} />}
          <aside className="credits" aria-label="Highlights">
            {list("experience").map((x) => (
              <a href={"/experience#" + x.id} key={x.id}>
                <small>{x.role}</small>
                {x.title}
              </a>
            ))}
            {list("achievements")
              .slice(0, 1)
              .map((x) => (
                <a key={x.id} href={"/achievements#" + x.id}>
                  <small>{x.label}</small>
                  {x.title}
                </a>
              ))}
          </aside>
          <Instrument items={skills} />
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
            <a href="/football" className="banner">
              <div className="field">
                <Photo item={sport} />
                <svg viewBox="0 0 600 240" aria-hidden="true">
                  <path d="M0 120H90l14-54 18 108 16-54H590M10 10H590V230H10Z M300 10V230 M10 65H66V175H10 M590 65H534V175H590" />
                  <circle cx="300" cy="120" r="46" />
                </svg>
              </div>
              <div>
                <small>Football & refereeing</small>
                <h2>From Satara to captaincy.</h2>
                <p>
                  Three years without a tournament win. Then state championships
                  for Satara, captaincy at PVGCOET and national-level
                  officiating.
                </p>
                <span className="text">Follow the journey →</span>
              </div>
            </a>
          )}
          {visible.includes("journey") && (
            <a className="outlook" href="/journey">
              <small>My journey ↗</small>From school in Satara to studying
              electronics in Pune, I kept a football close.
            </a>
          )}
          {["leadership", "achievements", "now", "vision"]
            .filter((s) => list(s).length)
            .map((s) => (
              <a className="line" key={s} href={"/" + s}>
                <small>{pages[s as keyof typeof pages]}</small>
                {s === "vision" ? list(s).at(-1)?.title : list(s)[0].title}
                <ArrowUpRight />
              </a>
            ))}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Swanand Nalawade",
                url: origin,
                image: origin + "/share.jpg",
                sameAs: [github, linkedin],
              }),
            }}
          />
        </>
      </main>
      <Footer visible={visible} />
    </>
  );
}
