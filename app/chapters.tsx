import { Photo } from "./photo";
import { type Entry } from "@/lib/content";
import { collections } from "./shared";

const frames: Record<string, string> = {
  begin: "10",
  turn: "39",
  future: "8",
  camp: "25",
  captain: "14",
  official: "60",
  futsal: "63",
  teqball: "69",
  degree: "43",
  edc: "6",
  team: "22",
};
export function shownPhotos(page: string, entries: Entry[]) {
  return [
    ...(page === "football" ? ["12"] : []),
    ...entries.map((e) => frames[e.id]).filter(Boolean),
  ];
}
export function Chapters({ page, data }: { page: string; data: Entry[] }) {
  const { list, photos, visible } = collections(data);
  const sport = page === "football";
  const cover = photos("football").find((e) => e.id === "12");
  const entries = list(page);
  return (
    <>
      {sport && cover && (
        <div className="stadium">
          <Photo item={cover} priority />
          <div>
            <small>Satara / Pune</small>
            <h2>
              From Satara to <em>captaincy.</em>
            </h2>
            <p>I kept coming back to train.</p>
          </div>
        </div>
      )}
      <div className="chapterNav">
        {entries.map((e, i) => (
          <a key={e.id} href={"#" + e.id}>
            0{i + 1}　{e.label.split(" · ")[0]}
          </a>
        ))}
      </div>
      {entries.map((e, i) => {
        const img = list("media").find(
          (pic) =>
            pic.id === frames[e.id] &&
            pic.source === "Owner archive #" + pic.id &&
            pic.label !== "Certificate",
        );
        return (
          <article
            key={e.id}
            id={e.id}
            className="chapter"
            data-index={String(i + 1).padStart(2, "0")}
          >
            <div>
              <small>
                0{i + 1}　/　{e.label}
              </small>
              <h2>{e.title}</h2>
              {e.body.split("\n").map((s, n) => (
                <p key={n}>{s}</p>
              ))}
              {e.id === "degree" && visible.includes("leadership") && (
                <a className="text" href="/leadership">
                  Leading on campus ↗
                </a>
              )}
              {e.id === "ssc" && visible.includes("football") && (
                <a className="text" href="/football">
                  My years on the pitch ↗
                </a>
              )}
            </div>
            {img && (
              <figure>
                <Photo item={img} />
                <figcaption>{img.title}</figcaption>
              </figure>
            )}
          </article>
        );
      })}
    </>
  );
}
