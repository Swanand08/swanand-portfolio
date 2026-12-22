import { ArrowRight, FileText } from "lucide-react";
import type { Entry } from "@/lib/content";
import { Photo } from "./photo";
export function Hero({
  profile,
  image,
  pitch,
}: {
  profile: Entry;
  image?: Entry;
  pitch?: Entry;
}) {
  const [first, ...last] = profile.title.split(" ");
  return (
    <div className="hero">
      <div className="intro">
        <div className="edition">
          <b>06</b> Engineered in motion
        </div>
        <h1>
          <strong>{first} </strong>
          <span>{last.join(" ")}</span>
        </h1>
        <h2>
          {profile.label} <em>Aspiring entrepreneur.</em>
        </h2>
        <p>{profile.body}</p>
        <div className="row">
          <a className="button primary" href="/projects">
            Explore work <ArrowRight size={18} />
          </a>
          <a className="button" href="/resume">
            <FileText size={17} /> Résumés
          </a>
        </div>
        <div className="availability">
          <i />
          {profile.status}
          <span>Pune, India</span>
        </div>
      </div>
      {image && (
        <div className="coverPhoto">
          <Photo item={image} view="cover" priority />
          {pitch && (
            <figure>
              <Photo item={pitch} priority />
              <figcaption>06 &nbsp; / &nbsp; Under the lights</figcaption>
            </figure>
          )}
        </div>
      )}
      <button className="cutIntro" hidden>
        Skip intro ↓
      </button>
    </div>
  );
}
