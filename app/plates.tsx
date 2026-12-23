import type { Entry } from "@/lib/content";

const models: Record<string, string[]> = {
  launchpad: [
    "Research",
    "Product",
    "Architecture",
    "Development",
    "QA",
    "Finance",
    "Marketing",
    "Investors",
  ],
  gurukul: ["Diagnose", "Practice", "Recall"],
  ecg: ["Raw signal", "Filtered", "R peaks"],
  traffic: ["North–south", "Clear junction", "East–west"],
  synergia: ["Locate task", "Assign roles", "Cooperate"],
  forge: ["Camera view", "Form concept", "Progress"],
  packright: ["Order", "Inventory", "Shortage"],
  atomquest: ["Draft", "Measure", "Review"],
  mednav: ["Search", "Results", "SOS flag"],
};
const notes: Record<string, string[]> = {
  packright: [
    "An order needs 12 units in this example.",
    "Only eight units are in stock.",
    "Four more units are needed before production.",
  ],
  atomquest: [
    "Improve delivery is too vague to review.",
    "A time target makes the objective measurable.",
    "A manager can review the target and arrange check-ins.",
  ],
  launchpad: [
    "Research gathers context for the idea.",
    "Product turns the idea into requirements.",
    "Architecture maps the components and their connections.",
    "Development considers how to implement the plan.",
    "QA identifies what needs testing.",
    "Finance considers costs and funding.",
    "Marketing considers how to reach customers.",
    "Investor relations brings the plan to potential backers.",
  ],
  gurukul: [
    "A diagnostic establishes the starting point for each topic.",
    "Practice targets gaps at different levels of difficulty.",
    "A forgetting curve brings topics back into the review queue.",
  ],
  ecg: [
    "The trace includes simulated drift and electrical noise.",
    "High-pass and low-pass filters target the 0.5–40 Hz band.",
    "The time between consecutive peaks gives the R–R interval.",
  ],
  traffic: [
    "The dashed lines represent IR sensors detecting vehicles on approach.",
    "The illustration pauses traffic between phases.",
    "The ESP32 uses detection to adjust the time given to waiting traffic.",
  ],
  synergia: [
    "The proposed simulation starts with a shared task.",
    "The team plans to match subtasks to robot capabilities.",
    "The goal is for robots to combine their capabilities on a shared object.",
  ],
  forge: [
    "I worked on the camera interface for recording exercise form.",
    "Joint markers illustrate a future feedback idea. No live analysis runs here.",
    "Sample bars illustrate how logged workouts could be presented.",
  ],
  mednav: [
    "My search screen sends a query to the team’s API.",
    "The routine path displays procedure estimates and ranked hospitals.",
    "A high-risk flag interrupts results with the Red SOS screen.",
  ],
};
const series = (n: number) => Array.from({ length: n }, (_, i) => i);
function Drawing({ id, step }: { id: string; step: number }) {
  const x = step === 0 ? 0 : step === 1 ? 1 : 2;
  if (id === "packright")
    return (
      <>
        {series(12).map((i) => (
          <rect
            key={i}
            x={86 + (i % 6) * 74}
            y={50 + Math.floor(i / 6) * 88}
            width="60"
            height="68"
            rx="5"
            style={{
              fill:
                i < 8 || !x
                  ? "currentColor"
                  : x === 1
                    ? "transparent"
                    : "#ff8665",
            }}
          />
        ))}
        <text x="300" y="260">
          {["Order · 12 units", "Stock · 8 units", "Shortfall · 4 units"][x]}
        </text>
      </>
    );
  if (id === "atomquest")
    return (
      <>
        <path d="M90 150H510" className="runner" />
        {models.atomquest.map((v, i) => (
          <g key={v}>
            <circle
              cx={100 + i * 200}
              cy="150"
              r="68"
              strokeWidth={i === x ? 7 : 1}
            />
            <text x={100 + i * 200} y="155">
              {v}
            </text>
          </g>
        ))}
      </>
    );
  if (id === "launchpad")
    return (
      <>
        {models.launchpad.map((name, i) => {
          const a = (i * Math.PI) / 4,
            b = 300 + 198 * Math.cos(a),
            c = 150 + 110 * Math.sin(a);
          return (
            <g key={name} className={step === i ? "lit" : ""}>
              <path
                className="runner"
                d={"M300 150 Q" + b + " 150 " + b + " " + c}
              />
              <rect x={b - 63} y={c - 16} width="126" height="32" rx="16" />
              <text x={b} y={c + 5}>
                {name}
              </text>
            </g>
          );
        })}
        <circle cx="300" cy="150" r="53" />
        <text x="300" y="155">
          Manager
        </text>
      </>
    );
  if (id === "ecg")
    return (
      <>
        {series(4).map((i) => (
          <g key={i} transform={"translate(" + (10 + 145 * i) + " 0)"}>
            <path
              strokeWidth="3"
              d="M0 164h21q10-23 20 0h10l8 12 9-116 11 151 8-47h12q17-41 34 0h12"
            />
            {step === 2 && <circle cx="68" cy="60" r="8" fill="currentColor" />}
          </g>
        ))}
        {step === 0 && (
          <polyline
            opacity=".55"
            points={series(300)
              .map(
                (i) =>
                  i * 2 +
                  "," +
                  (166 + 13 * Math.sin(i * 2) + 15 * Math.cos(i * 0.07)),
              )
              .join(" ")}
          />
        )}
        <path d="M78 42h145m-145-5v10m145-10v10" />
        <text x="150" y="30">
          R – R
        </text>
        <text x="300" y="262">
          AD8232　 /　 ARDUINO UNO　 /　 DSP
        </text>
      </>
    );
  if (id === "gurukul")
    return (
      <>
        {series(3).map((i) => (
          <g key={i} transform={"translate(" + (122 + 178 * i) + " 144)"}>
            <circle r="71" opacity=".35" />
            <circle
              r="57"
              strokeWidth="10"
              pathLength="100"
              strokeDasharray={25 + ((x * 21 + i * 13) % 72) + " 100"}
              transform="rotate(-90)"
            />
            <text y="5">{["Recall", "Apply", "Analyse"][i]}</text>
          </g>
        ))}
        <text x="300" y="263">
          ILLUSTRATIVE MASTERY
        </text>
      </>
    );
  if (id === "traffic")
    return (
      <>
        <path d="M225 0v80H0m375-80v80h225M0 220h225v80m150 0v-80h225" />
        <path
          strokeDasharray="14 11"
          d="M0 150h215m170 0h215M300 0v80m0 140v80"
        />
        {series(4).map((i) => (
          <g key={i} transform={"rotate(" + i * 90 + " 300 150)"}>
            <circle
              cx="204"
              cy="57"
              r="13"
              fill={
                x === (i % 2) * 2 ? "#49f1ac" : x === 1 ? "#ffbe44" : "#ff635c"
              }
            />
            {i % 2 === 1 &&
              x === 0 &&
              [52, 104].map((d) => (
                <rect
                  key={d}
                  x="250"
                  y={17 - d}
                  width="28"
                  height="40"
                  rx="6"
                />
              ))}
            <path d="M242 76h45" strokeDasharray="4 4" />
            <rect
              className="car"
              x="250"
              y={x === (i % 2) * 2 ? 179 : 17}
              width="28"
              height="48"
              rx="8"
            />
          </g>
        ))}
      </>
    );
  if (id === "synergia")
    return (
      <>
        <path d="M300 80l74 43v78l-74 38-74-38v-78zM226 123l74 38 74-38m-74 38v78" />
        {series(3).map((i) => (
          <g key={i} transform={"rotate(" + i * 120 + " 300 150)"}>
            <path
              className="runner"
              d="M300 80V40"
              opacity={x === 0 ? 0.25 : 1}
            />
            <g className="arm" style={{ translate: "0 " + x * 17 + "px" }}>
              <rect x="276" y="8" width="48" height="30" rx="8" />
              <path d="M283 45v10h34V45" />
            </g>
          </g>
        ))}
        <text x="107" y="152">
          MuJoCo
        </text>
        <text x="490" y="152">
          CONCEPT
        </text>
      </>
    );
  if (id === "forge")
    return (
      <>
        <rect x="172" y="22" width="256" height="256" rx="22" />
        <text x="300" y="54">
          FORGE / {models.forge[x]}
        </text>
        {x === 2 ? (
          series(6).map((i) => (
            <rect
              key={i}
              x={204 + i * 34}
              y={220 - 20 * i}
              width="17"
              height={20 * i + 16}
            />
          ))
        ) : (
          <g>
            <circle cx="308" cy="99" r="18" />
            <path
              strokeWidth="8"
              strokeLinecap="round"
              d="M302 120L267 173l65 7-14 63h28M294 133l48 12 45-5"
            />
            {x === 1 && (
              <g>
                <circle cx="267" cy="173" r="10" />
                <circle cx="332" cy="180" r="10" />
                <path className="runner" d="M269 176H88M332 180h172" />
                <text x="96" y="159">
                  Hip
                </text>
                <text x="498" y="164">
                  Knee
                </text>
              </g>
            )}
          </g>
        )}
      </>
    );
  return (
    <>
      <rect x="87" y="33" width="426" height="234" rx="19" />
      <path d="M88 89h424M113 60h24m-12-12v24" strokeWidth="4" />
      <text x="193" y="66">
        MedNav
      </text>
      <rect x="133" y="118" width="334" height="53" rx="12" />
      <text x="300" y="150">
        {
          [
            "Search symptoms …",
            "Procedure cost estimates",
            "Red SOS · Emergency flag",
          ][x]
        }
      </text>
      <path d="M144 206h180m-180 19h112" />
      <circle cx="434" cy="215" r="19" />
      <text x="434" y="220">
        {x === 2 ? "!" : "→"}
      </text>
    </>
  );
}
export function Plate({ e, detail = false }: { e: Entry; detail?: boolean }) {
  const steps = models[e.id];
  if (!Array.isArray(steps)) return null;
  const caption =
    e.id === "packright"
      ? "Illustrative stock check"
      : e.id === "atomquest"
        ? "Goal review example"
        : e.id === "synergia"
          ? "Coordination concept · Simulation in development"
          : e.id === "forge"
            ? "UI concept · Form feedback is planned"
            : e.id === "ecg"
              ? "Illustrative waveform · Synthetic data"
              : e.id === "mednav"
                ? "Interface study · Hackathon prototype"
                : e.id === "traffic"
                  ? "Illustrative sequence · Hardware prototype"
                  : e.id === "gurukul"
                    ? "Practice model · Example data"
                    : "Eight agents · Routing diagram";
  return (
    <div className="plate" data-art={e.id}>
      {detail && (
        <div className="steps" role="group" aria-label="Explore illustration">
          {steps.map((label, i) => (
            <label key={label}>
              <input name={"step-" + e.id} type="radio" defaultChecked={!i} />
              {label}
            </label>
          ))}
        </div>
      )}
      <div className="display" aria-hidden="true">
        {(detail ? steps : [steps[0]]).map((v, i) => (
          <svg key={v} viewBox="0 0 600 300">
            <Drawing id={e.id} step={i} />
          </svg>
        ))}
      </div>
      <small>{caption}</small>
      {detail && (
        <div className="explain" aria-live="polite">
          {notes[e.id].map((v) => (
            <p key={v}>{v}</p>
          ))}
        </div>
      )}
    </div>
  );
}
