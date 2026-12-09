(() => {
  "use strict";

  const source = new URLSearchParams(window.location.search).get("from");
  const campaigns = {
    instagram: "ha-instagram",
    x: "ha-x",
  };
  if (!Object.hasOwn(campaigns, source)) return;

  document.querySelectorAll('a[href^="https://apps.apple.com/"]').forEach((anchor) => {
    const url = new URL(anchor.href);
    if (!url.pathname.endsWith("/id6832590990")) return;
    url.searchParams.set("pt", "129769235");
    url.searchParams.set("ct", campaigns[source]);
    url.searchParams.set("mt", "8");
    anchor.href = url.href;
  });

  document.querySelectorAll("[data-analyzer-language]").forEach((anchor) => {
    const url = new URL(anchor.href);
    url.searchParams.set("from", source);
    anchor.href = url.href;
  });
})();
