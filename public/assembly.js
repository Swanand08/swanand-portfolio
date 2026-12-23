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

  const controls = document.createElement("div");
  controls.className = "layerKeys";
  const layers = [stack.querySelector(".pcb")];
  for (const path of [
    "M22 45H78V155H180V54H113V21 M22 112H56V185H158",
    "M10 100H50L75 42L105 165L136 74L150 100H194",
    "M60 59L21 100L60 141M140 59L179 100L140 141M119 30L81 170",
  ]) {
    const plane = document.createElement("div");
    plane.className = "plane bridge";
    const art = svg.cloneNode(false);
    art.setAttribute("viewBox", "0 0 200 200");
    const line = document.createElementNS(svg.namespaceURI, "path");
    line.setAttribute("d", path);
    art.append(line);
    plane.append(art);
    stack.append(plane);
    layers.push(plane);
  }
  layers.push(layer);
  const explanations = [
    "Sensors turn physical changes into electrical signals.",
    "Firmware samples inputs and controls outputs.",
    "Filters suppress noise before features are measured.",
    "Applications connect processed data to people.",
    "Models interpret patterns or coordinate specialised agents.",
  ];
  ["Sensors", "Firmware", "DSP", "Software", "AI"].forEach((name, i) => {
    layers[i].style.setProperty("--z", (i - 2) * 54 + "px");
    const key = document.createElement("button");
    key.textContent = name;
    key.setAttribute("aria-pressed", "false");
    key.onclick = () => {
      const active = key.getAttribute("aria-pressed") !== "true";
      for (const btn of buttons) btn.setAttribute("aria-pressed", "false");
      panel.dataset.focus = "";
      for (const btn of controls.children)
        btn.setAttribute("aria-pressed", String(active && btn === key));
      layers.forEach((plane, n) =>
        plane.classList.toggle("muted", active && n !== i),
      );
      readout.textContent = active ? explanations[i] : reset;
    };
    controls.append(key);
  });
  buttons.forEach((btn) =>
    btn.addEventListener("click", () => {
      for (const key of controls.children)
        key.setAttribute("aria-pressed", "false");
      layers.forEach((plane, n) =>
        plane.classList.toggle(
          "muted",
          panel.dataset.focus === "software"
            ? n < 2
            : panel.dataset.focus === "hardware"
              ? n > 2
              : false,
        ),
      );
    }),
  );
  readout.before(controls);
  requestAnimationFrame(() => panel.classList.add("assembled"));
}
