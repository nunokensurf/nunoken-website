(() => {
  "use strict";

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const params = new URLSearchParams(window.location.search);
  const language = params.get("lang");
  const taggedSource = params.get("from");
  const instagramBio = ["ig", "instagram"].includes(params.get("utm_source"));
  const source = ["instagram", "x"].includes(taggedSource)
    ? taggedSource
    : instagramBio ? "instagram" : null;

  const storefront = document.body.hasAttribute("data-localized-analyzer-store")
    && ["de", "es", "fr"].includes(language) ? language : null;

  if (source || storefront) {
    const productRoutes = /^\/(?:en\/|es\/|de\/)?handball-(?:analyzer|arena)\/?$/;
    const storeListings = /\/id(6832590990|6839646704)\/?$/;
    const campaignPrefixes = { "6832590990": "ha", "6839646704": "arena" };

    document.querySelectorAll("a[href]").forEach((anchor) => {
      if (anchor.getAttribute("href").startsWith("#")) return;
      const url = new URL(anchor.href);
      if (source && url.origin === window.location.origin && productRoutes.test(url.pathname)) {
        url.searchParams.set("from", source);
      } else if (url.hostname === "apps.apple.com") {
        const appId = url.pathname.match(storeListings)?.[1];
        if (!appId) return;

        const localStorefront = appId === "6832590990" && url.pathname.startsWith("/us/")
          ? storefront : null;
        if (localStorefront) {
          url.pathname = url.pathname.replace(/^\/us\//, `/${localStorefront}/`);
          // The iPad platform parameter can show an App Store error on localized listings.
          if (url.searchParams.get("platform") === "ipad") url.searchParams.delete("platform");
        }
        if (source) {
          const video = appId === "6832590990" && localStorefront === "de" && source === "x"
            && params.get("video") === "coach-trial" ? "coach-trial" : null;
          const campaign = [campaignPrefixes[appId], localStorefront, source, video].filter(Boolean).join("-");
          url.searchParams.set("pt", "129769235");
          url.searchParams.set("ct", campaign);
          url.searchParams.set("mt", "8");
        }
      } else {
        return;
      }
      anchor.href = url.href;
    });
  }
  if (["fr", "de", "es"].includes(language)) {
    document.querySelectorAll("[data-localized-link]").forEach((link) => {
      const url = new URL(link.href);
      url.searchParams.set("lang", language);
      link.href = url.href;
    });
  }

  const languagePicker = document.querySelector("[data-language-picker]");
  if (languagePicker) {
    const currentLanguage = document.documentElement.lang === "ja" ? "ja" : (language || "en");
    languagePicker.value = ["ja", "en", "fr", "de", "es"].includes(currentLanguage) ? currentLanguage : "en";
    languagePicker.addEventListener("change", () => {
      const language = languagePicker.value;
      const page = languagePicker.dataset.page;
      const paths = { product: "/handball-analyzer/", support: "/handball-analyzer/support/" };
      const path = paths[page] || "/";
      const destination = new URL(language === "ja" ? path : `/en${path}`, window.location.origin);
      if (["fr", "de", "es"].includes(language)) destination.searchParams.set("lang", language);
      if ((page === "home" || page === "product") && source) {
        destination.searchParams.set("from", source);
      }
      window.location.href = destination.href;
    });
  }

})();
