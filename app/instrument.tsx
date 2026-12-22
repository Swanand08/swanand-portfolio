import type { Entry } from "@/lib/content";

export function Instrument({ items }: { items: Entry[] }) {
  if (!items.length) return null;
  return (
    <section className="instrument" aria-label="Engineering explorer">
      <div className="rail">
        <small>01 / Engineering</small>
        <h2>From signal to software.</h2>
      </div>
      <div className="bench">
        {items.map((item, i) => (
          <div className="discipline" key={item.id} data-side={item.track}>
            <small>
              0{i + 1} / {item.label}
            </small>
            <h3>
              <a href={"/engineering/" + item.track}>{item.title} ↗</a>
            </h3>
            <p>{item.body}</p>
            <button
              hidden
              className="focusLayer"
              aria-pressed="false"
              data-layer={item.track}
            >
              {item.track === "hardware"
                ? "Trace the signal"
                : "Trace the network"}
            </button>
          </div>
        ))}
        <div className="model">
          <div className="projection" aria-hidden="true">
            <div className="assembly">
              <div className="plane pcb">
                <svg
                  viewBox="0 0 240 240"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  {Array.from({ length: 4 }, (_, i) => (
                    <g key={i} transform={"rotate(" + 90 * i + " 120 120)"}>
                      {Array.from({ length: 9 }, (_, j) => (
                        <path
                          key={j}
                          d={
                            "M" +
                            (64 + j * 14) +
                            " 6v" +
                            (12 + (j % 3) * 8) +
                            "L" +
                            (88 + j * 8) +
                            " 60v27"
                          }
                        />
                      ))}
                      <circle cx="20" cy="20" r="6" />
                    </g>
                  ))}
                  <rect x="80" y="80" width="80" height="80" fill="#172232" />
                  <path d="M86 120h15l6-10 9 29 9-46 8 27h20" strokeWidth="4" />
                </svg>
              </div>
            </div>
          </div>
          <label hidden>
            Rotate assembly{" "}
            <input
              aria-label="Rotate assembly"
              type="range"
              min="-60"
              max="60"
              defaultValue="0"
            />
          </label>
          <output>Sensor → Microcontroller → Signal processing → AI</output>
        </div>
      </div>
    </section>
  );
}
