import { router } from "./router.js";

router();


document.addEventListener("click", (e: MouseEvent) => {
  const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a");

  if (!target) return;

  const href = target.getAttribute("href");

  if (href && href.startsWith("#")) {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    return;
  }

  if (!target.hasAttribute("data-link")) return;

  e.preventDefault();
  history.pushState({}, "", href!);
  router();
});

window.addEventListener("popstate", router);