(() => {
  const periods = document.querySelectorAll(".period button");
  const panels = document.querySelectorAll(".period-view");
  periods.forEach((button, i) => button.onclick = () => {
    periods.forEach((b,j) => b.setAttribute("aria-pressed", String(i === j)));
    panels.forEach((panel,j) => panel.hidden = i !== j);
  });
  const film = document.querySelector("#film");
  const video = film.querySelector("video");
  const captions = film.querySelectorAll("p");
  video.ontimeupdate = () => {
    const index = [4,8,12,16].filter(t => video.currentTime >= t).length;
    captions.forEach((p,i) => p.hidden = i !== index);
  };
  if (film.showModal) {
    document.querySelector("#show-film").onclick = event => {
      event.preventDefault();
      film.showModal();
      video.play().catch(() => {});
    };
    film.onclose = () => video.pause();
    film.onclick = event => { if (event.target === film) film.close(); };
  }
  const lang = document.documentElement.lang;
  document.querySelectorAll(".plays-grid article").forEach(a => a.querySelector("img").alt = a.querySelector("h3").innerText);
  const params = new URLSearchParams(location.search);
  if (params.get("store") === "mx" && lang === "es") {
    document.querySelectorAll("a[data-localized-link]").forEach(a => {
      const url = new URL(a.href);
      url.searchParams.set("store","mx");
      a.href = url.href;
    });
  }
  document.querySelectorAll("a[href*='apps.microsoft.com/detail/9MTS5T4XZSMH']").forEach(a => {
    const url = new URL(a.href);
    url.searchParams.delete("cid");
    const mexico = lang === "es" && params.get("store") === "mx";
    url.searchParams.set("hl", {ja:"ja-JP",en:"en-US",fr:"fr-FR",de:"de-DE",es:mexico?"es-MX":"es-ES"}[lang] || "en-US");
    if (mexico) url.searchParams.set("gl","MX");
    a.href = url.href;
  });
})();
