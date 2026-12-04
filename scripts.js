// Carmen site logic: theme, shared header/footer, home page, mod pages.
// Mod data lives in mods.js, which must be loaded first.
(function () {
  "use strict";

  const BASE = document.body.dataset.base || "./";
  const root = document.documentElement;

  // ---------- tiny helpers ----------
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  const ICON = {
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v6H4V6h6"/></svg>',
    discord: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 20l1.1-4.2A8.4 8.4 0 1 1 21 11.5Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
  };

  function withIcon(node, icon, label) {
    node.replaceChildren();
    if (icon) node.insertAdjacentHTML("beforeend", icon);
    node.append(el("span", "", label));
  }

  function formatSize(bytes) {
    if (!bytes) return "";
    return bytes >= 1048576 ? (bytes / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(bytes / 1024)) + " KB";
  }
  function formatDate(iso) {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  }
  function compact(n) {
    return n >= 1000 ? new Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 1 }).format(n) : String(n);
  }

  // ---------- theme (the first paint is handled by a tiny inline script in <head>) ----------
  function currentTheme() {
    return root.dataset.theme === "light" ? "light" : "dark";
  }

  // ---------- shared header + footer ----------
  function buildChrome() {
    const header = el("header", "topbar");
    header.innerHTML =
      '<div class="wrap bar">' +
        '<a class="brand" href="' + BASE + '"><img src="' + BASE + 'nav-icon.png" alt="" width="32" height="32"><span>Carmen</span></a>' +
        '<nav class="nav" aria-label="Main">' +
          '<a href="' + BASE + '#mods">Mods</a>' +
          '<a href="' + BASE + '#install">Install</a>' +
          '<a href="' + BASE + '#faq">FAQ</a>' +
        '</nav>' +
        '<a class="btn btn-pink btn-sm bar-discord" href="' + SITE.discordUrl + '" target="_blank" rel="noopener">' + ICON.discord + '<span>Discord</span></a>' +
        '<button class="icon-btn theme-toggle" type="button"></button>' +
      '</div>';

    const toggle = header.querySelector(".theme-toggle");
    function paintToggle() {
      const dark = currentTheme() === "dark";
      toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      toggle.innerHTML = dark ? ICON.sun : ICON.moon;
    }
    paintToggle();
    toggle.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      root.classList.add("theme-anim");
      clearTimeout(toggle._t);
      toggle._t = setTimeout(() => root.classList.remove("theme-anim"), 350);
      root.dataset.theme = next;
      try { localStorage.setItem("carmenTheme", next); } catch (e) {}
      paintToggle();
      toggle.classList.remove("spin");
      void toggle.offsetWidth; // restart the animation
      toggle.classList.add("spin");
    });

    const skip = el("a", "skip", "Skip to content");
    skip.href = "#main";

    const footer = el("footer", "footer");
    footer.innerHTML =
      '<div class="wrap">' +
        '<div class="footer-grid">' +
          '<div class="footer-about">' +
            '<a class="brand" href="' + BASE + '"><img src="' + BASE + 'nav-icon.png" alt="" width="32" height="32" loading="lazy"><span>Carmen</span></a>' +
            '<p>Free Minecraft mods for Fabric, made by Carmen.</p>' +
          '</div>' +
          '<nav class="footer-col" aria-label="Explore"><h2>Explore</h2>' +
            '<a href="' + BASE + '#mods">Mods</a><a href="' + BASE + '#install">How to install</a><a href="' + BASE + '#faq">FAQ</a>' +
          '</nav>' +
          '<nav class="footer-col" aria-label="Community"><h2>Community</h2>' +
            '<a href="' + SITE.discordUrl + '" target="_blank" rel="noopener">Discord</a>' +
            '<a href="' + SITE.youtubeUrl + '" target="_blank" rel="noopener">YouTube</a>' +
            '<a href="' + SITE.tiktokUrl + '" target="_blank" rel="noopener">TikTok</a>' +
          '</nav>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>© ' + new Date().getFullYear() + ' Carmen</span>' +
          '<span>Independent, unofficial mods. Not affiliated with Mojang or Microsoft.</span>' +
        '</div>' +
      '</div>';

    document.body.prepend(header);
    document.body.prepend(skip);
    document.body.append(footer);
  }

  // ---------- GitHub releases (one request per repo, cached 10 minutes) ----------
  function fetchReleases(repo) {
    const key = "carmenReleases:" + repo;
    try {
      const cached = JSON.parse(sessionStorage.getItem(key));
      if (cached && Date.now() - cached.t < 600000) return Promise.resolve(cached.d);
    } catch (e) {}
    return fetch("https://api.github.com/repos/" + repo + "/releases?per_page=100", {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then(r => {
        if (!r.ok) throw new Error("GitHub API returned HTTP " + r.status);
        return r.json();
      })
      .then(list => {
        const slim = list.map(r => ({
          tag_name: r.tag_name, name: r.name, draft: r.draft, prerelease: r.prerelease,
          published_at: r.published_at, created_at: r.created_at, html_url: r.html_url,
          assets: (r.assets || []).map(a => ({
            name: a.name, size: a.size, download_count: a.download_count, browser_download_url: a.browser_download_url
          }))
        }));
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: slim })); } catch (e) {}
        return slim;
      });
  }

  // Accept the exact tag, or versioned tags that start with the mod's tag.
  function releasesFor(releases, tag) {
    return releases
      .filter(r => !r.draft && !r.prerelease &&
        (r.tag_name === tag || r.tag_name.startsWith(tag + "-") || r.tag_name.startsWith(tag + "_")))
      .sort((a, b) => new Date(b.published_at || b.created_at) - new Date(a.published_at || a.created_at));
  }

  function pickJar(release) {
    const jars = (release.assets || []).filter(a =>
      /\.jar$/i.test(a.name) && !/-(sources|dev|javadoc)\.jar$/i.test(a.name));
    return jars.find(a => a.name.includes(SITE.mc)) || jars[0] || null;
  }

  function summarize(releases, mod) {
    const all = releasesFor(releases, mod.tag);
    const latest = all[0] || null;
    const downloads = all.reduce((sum, r) => sum + r.assets.reduce((s, a) => s + (a.download_count || 0), 0), 0);
    return { latest, jar: latest ? pickJar(latest) : null, downloads };
  }

  const releaseCache = {};
  function loadSummary(mod) {
    if (!releaseCache[mod.repo]) releaseCache[mod.repo] = fetchReleases(mod.repo);
    return releaseCache[mod.repo].then(list => summarize(list, mod));
  }


  // ---------- motion helpers ----------
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // After a real download click, say so on the button for a moment.
  function confirmDownload(button) {
    button.addEventListener("click", () => {
      if (button.classList.contains("is-loading") || button.getAttribute("target") === "_blank") return;
      if (!button.classList.contains("is-done")) button._label = button.innerHTML;
      withIcon(button, ICON.check, "Download started");
      button.classList.remove("is-done");
      void button.offsetWidth;
      button.classList.add("is-done");
      clearTimeout(button._t);
      button._t = setTimeout(() => {
        button.innerHTML = button._label;
        button.classList.remove("is-done");
      }, 2600);
    });
  }

  // The thumbnail you click is the one that travels to the mod page (see view-transition in styles.css).
  function travelOnClick(link, art) {
    link.addEventListener("click", () => {
      document.querySelectorAll(".vt-thumb").forEach(n => n.classList.remove("vt-thumb"));
      art.classList.add("vt-thumb");
    });
  }
  window.addEventListener("pageshow", e => {
    if (e.persisted) document.querySelectorAll(".vt-thumb").forEach(n => n.classList.remove("vt-thumb"));
  });

  // Hero avatar: starts as a few big blocks and sharpens in steps, like a world loading in.
  function pixelResolve(box) {
    const img = box.querySelector("img");
    const finish = () => box.classList.remove("will-resolve");
    if (!img || calm) return finish();
    const run = () => {
      const size = 128;
      const canvas = el("canvas", "resolve-canvas");
      canvas.width = canvas.height = size;
      canvas.setAttribute("aria-hidden", "true");
      const ctx = canvas.getContext("2d");
      const tmp = document.createElement("canvas");
      const stages = [8, 16, 32, 64];
      let i = 0;
      box.append(canvas);
      const step = () => {
        const n = stages[i++];
        tmp.width = tmp.height = n;
        tmp.getContext("2d").drawImage(img, 0, 0, n, n);
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, size, size);
        ctx.drawImage(tmp, 0, 0, size, size);
        if (i < stages.length) setTimeout(step, 120);
        else setTimeout(() => { finish(); canvas.remove(); }, 120);
      };
      setTimeout(step, 200);
    };
    if (img.complete && img.naturalWidth) run();
    else {
      img.addEventListener("load", run, { once: true });
      img.addEventListener("error", finish, { once: true });
    }
  }

  // ---------- shared pieces ----------
  function chipRow(mod) {
    const row = el("div", "chips");
    row.append(el("span", "chip chip-free", "Free"), el("span", "chip", SITE.loader + " " + SITE.mc));
    (mod.tags || []).forEach(t => row.append(el("span", "chip chip-tag", t)));
    return row;
  }

  function thumb(mod, className, size) {
    const wrap = el("span", className);
    const fallback = () => wrap.replaceChildren(el("span", "thumb-fallback", mod.name.trim().charAt(0).toUpperCase()));
    if (!mod.thumbnail) { fallback(); return wrap; }
    const img = el("img");
    img.src = mod.thumbnail;
    img.alt = "";
    img.width = size;
    img.height = size;
    img.decoding = "async";
    img.addEventListener("error", fallback);
    wrap.append(img);
    return wrap;
  }

  // ---------- HOME ----------
  function renderHome() {
    const heroArt = document.querySelector(".hero-art.will-resolve");
    if (heroArt) pixelResolve(heroArt);
    const featuredHost = document.getElementById("featured");
    const grid = document.getElementById("mod-grid");
    if (!grid) return;

    const count = document.getElementById("mod-count");
    if (count) count.textContent = githubMods.length;

    // Featured
    const featured = githubMods.find(m => m.slug === SITE.featured);
    let featuredDownload = null;
    if (featuredHost && featured) {
      const card = el("article", "block featured");
      const art = thumb(featured, "featured-art", 320);
      const body = el("div", "featured-body");
      const name = el("h3", "featured-name");
      const link = el("a", "", featured.name);
      link.href = "mods/" + featured.slug + ".html";
      name.append(link);
      const actions = el("div", "actions");
      const more = el("a", "btn btn-quiet", "Details");
      more.href = "mods/" + featured.slug + ".html";
      featuredDownload = el("a", "btn btn-go");
      featuredDownload.href = "https://github.com/" + featured.repo + "/releases/tag/" + featured.tag;
      featuredDownload.target = "_blank";
      featuredDownload.rel = "noopener noreferrer";
      withIcon(featuredDownload, ICON.download, "Download .jar");
      actions.append(featuredDownload, more);
      confirmDownload(featuredDownload);
      travelOnClick(link, art);
      travelOnClick(more, art);
      body.append(
        el("p", "featured-flag", "Featured"),
        name,
        el("p", "featured-line", featured.tagline),
        chipRow(featured),
        actions
      );
      card.append(art, body);
      featuredHost.replaceChildren(card);
    }

    // Grid
    const statNodes = {};
    githubMods.forEach(mod => {
      const card = el("a", "block mod");
      card.href = "mods/" + mod.slug + ".html";
      const body = el("span", "mod-body");
      const stat = el("span", "mod-stat");
      stat.hidden = true;
      statNodes[mod.slug] = stat;
      body.append(
        el("span", "mod-name", mod.name),
        el("span", "mod-line", mod.tagline),
        el("span", "mod-foot")
      );
      const foot = body.querySelector(".mod-foot");
      (mod.tags || []).forEach(t => foot.append(el("span", "chip chip-tag", t)));
      foot.append(stat);
      const art = thumb(mod, "mod-art", 320);
      card.append(art, body);
      travelOnClick(card, art);
      grid.append(card);
    });

    // Live info from GitHub; the page works fine without it.
    const repos = [...new Set(githubMods.map(m => m.repo))];
    repos.forEach(repo => {
      fetchReleases(repo).then(list => {
        githubMods.filter(m => m.repo === repo).forEach(mod => {
          const s = summarize(list, mod);
          const stat = statNodes[mod.slug];
          if (stat && s.downloads > 0) {
            stat.textContent = compact(s.downloads) + " downloads";
            stat.hidden = false;
          }
          if (mod === githubMods.find(m => m.slug === SITE.featured) && featuredDownload && s.jar) {
            featuredDownload.href = s.jar.browser_download_url;
            featuredDownload.removeAttribute("target");
            featuredDownload.removeAttribute("rel");
          }
        });
      }).catch(() => {});
    });

    // Fill in site-wide links
    document.querySelectorAll("[data-site-link]").forEach(a => { a.href = SITE[a.dataset.siteLink] || a.href; });
  }

  // ---------- MOD PAGE ----------
  function renderModPage() {
    const app = document.getElementById("mod-app");
    if (!app) return;
    const index = githubMods.findIndex(m => m.slug === document.body.dataset.mod);
    if (index < 0) {
      app.replaceChildren(el("p", "empty", "That mod page doesn’t exist. Pick one from the list."));
      return;
    }
    const mod = githubMods[index];
    const releasesUrl = "https://github.com/" + mod.repo + "/releases";

    // Header
    const back = el("a", "back", "All mods");
    back.href = BASE + "#mods";

    const head = el("section", "mod-head");
    const text = el("div", "mod-head-text");
    const dl = el("div", "dl");
    const button = el("a", "btn btn-go btn-lg is-loading");
    button.href = releasesUrl;
    button.append(el("span", "", "Finding latest version…"));
    const meta = el("p", "dl-meta", "Checking GitHub for the newest file.");
    meta.setAttribute("aria-live", "polite");
    dl.append(button, meta);
    confirmDownload(button);
    text.append(el("h1", "", mod.name), el("p", "mod-tagline", mod.tagline), chipRow(mod), dl);
    head.append(thumb(mod, "mod-hero", 320), text);

    // Main column
    const main = el("div", "mod-main");
    const paragraphs = (mod.about || "").split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
    if (paragraphs.length || mod.banner) {
      const about = el("section", "block prose");
      about.append(el("h2", "", "About"));
      if (mod.banner) {
        const banner = el("img", "banner");
        banner.src = mod.banner;
        banner.alt = "";
        banner.loading = "lazy";
        banner.addEventListener("error", () => banner.remove());
        about.append(banner);
      }
      paragraphs.forEach(p => about.append(el("p", "", p)));
      main.append(about);
    }
    if (mod.features && mod.features.length) {
      const features = el("section", "block prose");
      features.append(el("h2", "", "Features"));
      const ul = el("ul");
      mod.features.forEach(f => ul.append(el("li", "", f)));
      features.append(ul);
      main.append(features);
    }
    (mod.sections || []).forEach(sec => {
      const s = el("section", "block prose");
      s.append(el("h2", "", sec.title));
      s.insertAdjacentHTML("beforeend", sec.html); // authored in mods.js, not user input
      main.append(s);
    });
    if (mod.screenshots && mod.screenshots.length) main.append(buildScreenshots(mod));

    // Side column
    const side = el("div", "mod-side");

    const install = el("section", "block prose");
    install.append(el("h2", "", "Install"));
    const steps = el("ol", "steps");
    [
      ["Set up Fabric.", "Install Minecraft " + SITE.mc + " with the Fabric Loader and Fabric API."],
      ["Download the mod.", "Use the green button above to get the latest .jar."],
      ["Drop it in mods.", "Put the .jar in your Minecraft mods folder and launch the game."]
    ].forEach(([title, body]) => {
      const li = el("li");
      li.append(el("strong", "", title), document.createTextNode(" " + body));
      steps.append(li);
    });
    install.append(steps);
    side.append(install);

    const req = el("section", "block prose");
    req.append(el("h2", "", "Requirements"));
    const reqList = el("ul");
    if (mod.requires) {
      mod.requires.forEach(r => reqList.append(el("li", "", r)));
    } else {
      reqList.append(el("li", "", "Minecraft Java Edition " + SITE.mc));
      const loader = el("li");
      const loaderLink = el("a", "", "Fabric Loader");
      loaderLink.href = SITE.fabricInstallerUrl;
      loaderLink.target = "_blank";
      loaderLink.rel = "noopener";
      loader.append(loaderLink);
      const api = el("li");
      const apiLink = el("a", "", "Fabric API");
      apiLink.href = SITE.fabricApiUrl;
      apiLink.target = "_blank";
      apiLink.rel = "noopener";
      api.append(apiLink);
      reqList.append(loader, api);
    }
    req.append(reqList);
    side.append(req);

    if (mod.credit) {
      const credit = el("section", "block prose");
      credit.append(el("h2", "", "Credit"), el("p", "", mod.credit));
      side.append(credit);
    }

    const help = el("section", "block prose");
    help.append(el("h2", "", "Need help?"));
    const helpText = el("p", "", "Ask in the ");
    const helpLink = el("a", "", "Discord");
    helpLink.href = SITE.discordUrl;
    helpLink.target = "_blank";
    helpLink.rel = "noopener";
    helpText.append(helpLink, document.createTextNode(" and someone will point you the right way."));
    help.append(helpText);
    side.append(help);

    const cols = el("div", "mod-cols" + (main.children.length ? " has-main" : ""));
    if (main.children.length) cols.append(main);
    cols.append(side);

    // Previous / next
    const prev = githubMods[(index - 1 + githubMods.length) % githubMods.length];
    const next = githubMods[(index + 1) % githubMods.length];
    const pager = el("nav", "pager");
    pager.setAttribute("aria-label", "More mods");
    [[prev, "Previous"], [next, "Next"]].forEach(([m, label], i) => {
      const a = el("a", "pager-link" + (i ? " is-next" : ""));
      a.href = BASE + "mods/" + m.slug + ".html";
      a.append(el("span", "pager-label", label), el("span", "pager-name", m.name));
      pager.append(a);
    });

    app.replaceChildren(back, head, cols, pager);

    // Download button
    function setButton(o) {
      button.className = "btn btn-lg " + (o.quiet ? "btn-quiet" : "btn-go") + (o.loading ? " is-loading" : "");
      button.href = o.href;
      if (o.external) { button.target = "_blank"; button.rel = "noopener noreferrer"; }
      else { button.removeAttribute("target"); button.removeAttribute("rel"); }
      withIcon(button, o.icon === false ? "" : (o.external ? ICON.external : ICON.download), o.label);
    }

    loadSummary(mod)
      .then(s => {
        if (!s.latest) throw new Error("No published release found.");
        const label = s.latest.name || s.latest.tag_name;
        if (!s.jar) {
          setButton({ label: "Open release page", href: s.latest.html_url, external: true, quiet: true });
          meta.textContent = label + ": open the release page to pick a file.";
          return;
        }
        setButton({ label: "Download .jar", href: s.jar.browser_download_url });
        const bits = [label, formatDate(s.latest.published_at), formatSize(s.jar.size)];
        if (s.downloads > 0) bits.push(s.downloads.toLocaleString() + " downloads");
        meta.textContent = bits.filter(Boolean).join(" · ");
      })
      .catch(() => {
        setButton({ label: "Open GitHub releases", href: releasesUrl, external: true, quiet: true });
        meta.textContent = "Couldn’t get the direct link right now. The releases page has the same file.";
      });
  }

  // ---------- screenshots + viewer ----------
  function buildScreenshots(mod) {
    const section = el("section", "block");
    const headRow = el("div", "block-head");
    headRow.append(el("h2", "", "Screenshots"), el("span", "muted", mod.screenshots.length === 1 ? "1 image" : mod.screenshots.length + " images"));
    const strip = el("div", "shots");
    section.append(headRow, strip);

    const dialog = el("dialog", "viewer");
    dialog.setAttribute("aria-label", mod.name + " screenshots");
    const frame = el("div", "viewer-frame");
    const big = el("img");
    big.alt = "";
    const close = el("button", "viewer-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Close");
    frame.append(big, close);
    const bar = el("div", "viewer-bar");
    const prev = el("button", "viewer-nav", "‹");
    prev.type = "button";
    prev.setAttribute("aria-label", "Previous screenshot");
    const caption = el("p", "viewer-caption");
    caption.setAttribute("aria-live", "polite");
    const next = el("button", "viewer-nav", "›");
    next.type = "button";
    next.setAttribute("aria-label", "Next screenshot");
    bar.append(prev, caption, next);
    dialog.append(frame, bar);
    document.body.append(dialog);

    let i = 0;
    const show = n => {
      i = (n + mod.screenshots.length) % mod.screenshots.length;
      const shot = mod.screenshots[i];
      big.src = shot.src;
      big.alt = shot.caption || "";
      caption.textContent = (i + 1) + " / " + mod.screenshots.length + (shot.caption ? " · " + shot.caption : "");
    };
    prev.addEventListener("click", () => show(i - 1));
    next.addEventListener("click", () => show(i + 1));
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") show(i - 1);
      if (e.key === "ArrowRight") show(i + 1);
    });

    mod.screenshots.forEach((shot, n) => {
      const figure = el("figure", "shot");
      const open = el("button", "shot-open");
      open.type = "button";
      open.setAttribute("aria-label", "View screenshot " + (n + 1) + (shot.caption ? ": " + shot.caption : ""));
      const img = el("img");
      img.src = shot.src;
      img.alt = shot.caption || "";
      img.width = 480;
      img.height = 270;
      img.loading = "lazy";
      img.decoding = "async";
      open.append(img);
      open.addEventListener("click", () => { show(n); dialog.showModal(); });
      figure.append(open);
      if (shot.caption) figure.append(el("figcaption", "", shot.caption));
      strip.append(figure);
    });
    return section;
  }

  buildChrome();
  renderHome();
  renderModPage();
})();
