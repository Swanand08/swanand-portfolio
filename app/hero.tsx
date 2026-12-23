import { ArrowRight, FileText, Activity } from "lucide-react";
import { github, linkedin } from "@/lib/content";
import { asset, type Entry } from "@/lib/content";
function Portrait({ image }: { image: Entry }) {
  const original = image.id === "48" && image.source === "Owner archive #48";
  return (
    <div className={original ? "portrait original" : "portrait"}>
      <svg className="system" viewBox="0 0 600 600" aria-hidden="true">
        <defs>
          <clipPath id="shape" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(.002725 .001818)"
              d="M10 550 L24 464 Q18 443 33 410 L46 341 L48 292 Q46 264 69 254 L129 225 L143 203 L143 190 Q134 184 131 170 Q122 170 122 145 L124 141 L123 115 L120 104 L125 97 L126 89 L134 86 L136 78 L146 76 L152 69 L161 69 L168 64 L178 67 L185 65 L199 72 L205 79 L214 84 L218 96 L217 142 Q228 147 218 165 L212 169 L205 187 L206 205 L217 225 L285 248 Q305 252 309 278 L321 340 L330 398 L343 436 Q346 449 338 462 L347 550Z"
            />
          </clipPath>
        </defs>
        <g fill="none" stroke="currentColor">
          <circle cx="300" cy="300" r="222" />
          <circle
            cx="300"
            cy="300"
            r="248"
            strokeDasharray="1 8"
            strokeWidth="5"
          />
          <circle cx="300" cy="300" r="273" opacity=".4" />
          <path d="M0 300H600 M300 0V600" strokeDasharray="3 7" />
          <path
            d="M47 195h14m-7-7v14M516 105h14m-7-7v14M535 379h14m-7-7v14"
            strokeWidth="2"
          />
        </g>
        <g fill="var(--blue)">
          <circle cx="118" cy="173" r="5" />
          <circle cx="498" cy="200" r="4" />
        </g>
      </svg>
      {original ? (
        <div className="cut" role="img" aria-label={image.title} />
      ) : (
        <img
          className="replacement"
          fetchPriority="high"
          src={asset(image)}
          alt={image.title}
        />
      )}
      <span className="coord">
        <Activity size={15} /> Engineered in motion
      </span>
    </div>
  );
}
export function Hero({ profile, image }: { profile: Entry; image?: Entry }) {
  return (
    <div className="hero">
      <div className="intro">
        <div className="availability">
          <i />
          {profile.status} · Pune, India
        </div>
        <h1>
          <strong>{profile.title.split(" ")[0]}</strong>
          <br />
          <span>{profile.title.split(" ").slice(1).join(" ")}</span>
        </h1>
        <h2>
          {profile.label.split(". ").map((x, i) => (
            <span key={x}>
              {i > 0 && <b> / </b>}
              {x.replace(/\.$/, "")}
            </span>
          ))}
          <b> / </b>
          <span>Aspiring entrepreneur</span>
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
        <div className="connect">
          <a href="/recruiter">Recruiter view ↗</a>
          <a href={github}>GitHub ↗</a>
          <a href={linkedin}>LinkedIn ↗</a>
        </div>
      </div>
      {image && <Portrait image={image} />}
      <button className="cutIntro" hidden>
        Skip intro ↓
      </button>
    </div>
  );
}
