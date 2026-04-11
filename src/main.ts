import { router } from "./router.js";

router();

console.log("oi");

document.addEventListener("click", (e: MouseEvent) => {
  const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>("[data-link]");

  if (target) {
    e.preventDefault();

    const href = target.getAttribute("href");

    if (href) {
      window.history.pushState({}, "", href);
      router();
    }
  }
});

window.addEventListener("popstate", router);