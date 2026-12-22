// Works on both the server-rendered overview and App Router pages.
(() => {
  function setMenu(open) {
    const button = document.getElementById("more"),
      menu = document.getElementById("menu-pages");
    if (!button || !menu) return;
    button.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
  }
  document.addEventListener("click", (event) => {
    const button = event.target.closest("#more");
    setMenu(button?.getAttribute("aria-expanded") === "false");
    if (event.target.closest(".theme")) {
      const d = document.documentElement.dataset;
      d.theme = d.theme === "light" ? "dark" : "light";
      try {
        localStorage.theme = d.theme;
      } catch {}
    }
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      document.querySelector("#more[aria-expanded=true]")
    ) {
      setMenu(false);
      document.getElementById("more").focus();
    }
  });
  document.addEventListener("focusin", (event) => {
    if (!event.target.closest("header")) setMenu(false);
  });
})();

// The overview is server rendered. Keep it navigable even if enhancements fail.
(() => {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const skip = hero.querySelector(".cutIntro");
  let first = true;
  try {
    first = !sessionStorage.seenIntro;
    sessionStorage.seenIntro = "yes";
  } catch {}
  if (first && motion.matches && skip) {
    const finish = () => {
      document.body.classList.remove("play");
      skip.hidden = true;
      document.removeEventListener("keydown", onKey);
    };
    const onKey = (e) => {
      if (e.key === "Escape") finish();
    };
    document.body.classList.add("play");
    skip.hidden = false;
    skip.onclick = finish;
    document.addEventListener("keydown", onKey);
    setTimeout(finish, 1400);
  }
  if (matchMedia("(pointer:fine) and (min-width:951px)").matches) {
    let frame = 0;
    hero.addEventListener("pointermove", (e) => {
      if (!motion.matches || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width,
          y = (e.clientY - r.top) / r.height;
        hero.style.setProperty("--px", 50 + x * 42 + "%");
        hero.style.setProperty("--py", 20 + y * 60 + "%");
        hero.style.setProperty("--dx", (x - 0.5) * 24 + "px");
        hero.style.setProperty("--dy", (y - 0.5) * 16 + "px");
      });
    });
  }
  const panel = document.querySelector(".bench");
  if (!panel || !window.IntersectionObserver) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    import("/assembly.js").then((m) => m.mount(panel)).catch(() => {});
  });
  observer.observe(panel);
})();
