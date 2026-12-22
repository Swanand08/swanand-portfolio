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
