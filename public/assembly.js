// CSS perspective keeps the exploded view interactive without a WebGL context.
export function mount(panel) {
  const stack = panel.querySelector(".assembly");
  const range = panel.querySelector("input");
  const readout = panel.querySelector("output");
  const layer = document.createElement("div");
  layer.className = "plane neural";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 240 240");
  const nodes = [3, 5, 5, 3].map((count, i) =>
    Array.from({ length: count }, (_, j) => [
      30 + i * 60,
      120 + (j - (count - 1) / 2) * 41,
    ]),
  );
  function draw(tag, attrs) {
    const shape = document.createElementNS(svg.namespaceURI, tag);
    for (const [key, value] of Object.entries(attrs))
      shape.setAttribute(key, value);
    svg.append(shape);
  }
  nodes.slice(1).forEach((col, i) =>
    col.forEach(([x, y]) =>
      nodes[i].forEach(([a, b]) =>
        draw("line", {
          x1: a,
          y1: b,
          x2: x,
          y2: y,
          stroke: "currentColor",
          opacity: 0.48,
        }),
      ),
    ),
  );
  nodes
    .flat()
    .forEach(([cx, cy]) =>
      draw("circle", { cx, cy, r: 6, fill: "currentColor" }),
    );
  layer.append(svg);
  stack.append(layer);
  for (const corner of [0, 1, 2, 3]) {
    const via = document.createElement("i");
    via.style.transform =
      "rotateZ(" + 90 * corner + "deg) translate(84px,84px) rotateX(90deg)";
    stack.append(via);
  }
  const buttons = panel.querySelectorAll(".focusLayer");
  const reset = readout.textContent;
  for (const button of buttons) {
    button.hidden = false;
    button.onclick = () => {
      const state =
        button.getAttribute("aria-pressed") === "true"
          ? ""
          : button.dataset.layer;
      panel.dataset.focus = state;
      for (const other of buttons)
        other.setAttribute(
          "aria-pressed",
          String(other.dataset.layer === state),
        );
      readout.textContent =
        state === "hardware"
          ? "IR sensor → ESP32 → Timing logic → Traffic lights"
          : state === "software"
            ? "Documents → Retrieval → Agent graph → Reports"
            : reset;
    };
  }
  range.parentElement.hidden = false;
  range.oninput = () => stack.style.setProperty("--angle", range.value + "deg");
  panel.classList.add("assembled");
}
