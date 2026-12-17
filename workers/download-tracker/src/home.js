/**
 * AZDecay download landing.
 * Author: Aziel Eliab only. Apache-2.0. Forks always allowed.
 * Version 0.1.0 matches package.json. No invented release.
 * The rose-star image is a visual mark only. This source is not deployed.
 */

export const VERSION = "0.1.0";
export const AUTHOR = "Aziel Eliab";
export const PRODUCT = "AZDecay";
export const HOST = "https://azdecay-download-tracker.vibelock.workers.dev";
export const GITHUB_REPO = "https://github.com/AzielEliab/AZDecay";
export const DEFAULT_ASSET = "azdecay-0.1.0.tar.gz";
export const DESCRIPTION =
  "Flag a preservation review based on age or a low copy count. Advisory preview. Not a replica and not a receipt.";
export const PERSON_ID = "https://www.azieleliab.com/#aziel";

/** Hashtag-tagged parts of this Worker UI. Ids are the URL fragments. */
export const PARTS = Object.freeze([
  { id: "azdecay", tag: "#AZDecay" },
  { id: "age", tag: "#age" },
  { id: "copies", tag: "#copies" },
  { id: "review", tag: "#review" },
  { id: "archive", tag: "#archive" },
  { id: "about-aziel", tag: "#about-aziel" },
]);

export const THEME = {
  dark: {
    bg: "#12110e",
    ink: "#f6f1e7",
    muted: "#d4cbbd",
    line: "#3c362c",
    card: "#1c1a16",
    btnBg: "#f6f1e7",
    btnInk: "#1a1408",
    focus: "#ffe08a",
  },
  light: {
    bg: "#f7f4ee",
    ink: "#1c1914",
    muted: "#3f382e",
    line: "#d5ccbf",
    card: "#fffdf8",
    btnBg: "#1c1914",
    btnInk: "#f7f4ee",
    focus: "#5c4510",
  },
};

const LICENSE = "https://www.apache.org/licenses/LICENSE-2.0";
const CATALOG = "https://aziel-runtime.vibelock.workers.dev/";
const HOW_TO_CITE =
  "Eliab, Aziel. (2026). AZDecay 0.1.0 [Software]. Apache-2.0. https://github.com/AzielEliab/AZDecay";

export const ABOUT_AZIEL = Object.freeze({
  person_id: PERSON_ID,
  identity: AUTHOR,
  public_identity: "The public identity is the published work.",
  goals: [
    "Understand the work, not the person.",
    "Build receipt-first, local-first software and public MASTER records.",
    "Keep looking. A finished object is an excuse to stop.",
  ],
  philosophy: [
    "Knowing is collection. A face, a timeline, a tone you could imitate. Understanding is subtraction. Take the man away and see whether anything is still true.",
    "A self is a weather system. It passes. Work is what does not require the weather to continue existing. If you need my presence to feel the meaning, you have not found the meaning. You have found company.",
    "I am not withholding a life. I am refusing to let a life become the proof.",
  ],
  mission: [
    "You don't get to know me. You get to understand the work.",
    "I do not want disciples. Disciples end the question in my favor. I want the question to outlive the favor. What cannot survive disagreement was never knowledge. It was allegiance.",
    "If the work holds, the name was only a handle on the door.",
  ],
  status: [
    "Living publisher of Aziel Runtime, Aziel Digital Library, GodLock (product), and He Didn't Jump.",
    "Person @id is locked at https://www.azieleliab.com/#aziel.",
    "Residual uncertainty stays. Do not flatten GodLock scores into certainty.",
  ],
  not: [
    "Not a biography.",
    "Not a legal name, home, employer, family, or court matter.",
    "GodLock is a product name, not this Person.",
  ],
});

const ABOUT_SOURCES = Object.freeze([
  "https://www.azieleliab.com/about",
  "https://www.azieleliab.com/llms.txt",
  "https://www.azieleliab.com/person.jsonld",
  "https://www.azieleliab.com/who-is-aziel-eliab.txt",
]);

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, mcp-session-id, User-Agent, Authorization",
  };
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function css() {
  const d = THEME.dark;
  const l = THEME.light;
  return `
    :root { color-scheme: dark light; }
    body { margin: 0; font-family: ui-sans-serif, system-ui, sans-serif; background: ${d.bg}; color: ${d.ink}; }
    a { color: inherit; }
    .wrap { max-width: 44rem; margin: 0 auto; padding: 2rem 1.25rem 4rem; }
    h1 { font-size: 2.4rem; margin: 0 0 0.5rem; }
    .brandrow { display: flex; align-items: center; gap: 0.9rem; margin-bottom: 0.75rem; }
    .brandmark { height: 40px; width: auto; display: block; }
    .stamp { margin: 0; letter-spacing: 0.04em; }
    .lede { color: ${d.muted}; font-size: 1.1rem; line-height: 1.45; }
    .tags { display: flex; flex-wrap: wrap; gap: 0.5rem 0.75rem; margin: 1rem 0; }
    .tags a { text-decoration: none; border-bottom: 1px solid ${d.line}; }
    .dl { display: inline-block; margin: 1rem 0; padding: 0.75rem 1.2rem; background: ${d.btnBg}; color: ${d.btnInk}; text-decoration: none; border-radius: 0.4rem; font-weight: 700; }
    .section { margin-top: 2rem; padding: 1rem 1.1rem; background: ${d.card}; border: 1px solid ${d.line}; border-radius: 0.6rem; }
    .quiet, .os { color: ${d.muted}; }
    .hashtag { font-weight: 600; letter-spacing: 0.01em; }
    .skip { position: absolute; left: -999px; }
    .skip:focus { left: 1rem; top: 1rem; background: ${d.btnBg}; color: ${d.btnInk}; padding: 0.4rem 0.6rem; }
    a:focus-visible, .dl:focus-visible { outline: 3px solid ${d.focus}; outline-offset: 3px; }
    pre { overflow: auto; padding: 0.8rem; background: ${d.bg}; border-radius: 0.4rem; }
    @media (prefers-color-scheme: light) {
      body { background: ${l.bg}; color: ${l.ink}; }
      .lede, .quiet, .os { color: ${l.muted}; }
      .tags a { border-bottom-color: ${l.line}; }
      .dl { background: ${l.btnBg}; color: ${l.btnInk}; }
      .section { background: ${l.card}; border-color: ${l.line}; }
      pre { background: ${l.bg}; }
      a:focus-visible, .dl:focus-visible { outline-color: ${l.focus}; }
    }
  `;
}

export function citePayload() {
  return {
    author: AUTHOR,
    title: "AZDecay",
    version: VERSION,
    homepage: HOST + "/",
    github: GITHUB_REPO,
    download: HOST + "/download",
    stats: HOST + "/stats",
    install: HOST + "/install.sh",
    openapi: HOST + "/openapi.json",
    skill: HOST + "/v1/skill",
    mcp: HOST + "/mcp",
    catalog: CATALOG,
    license: "Apache-2.0",
    license_url: LICENSE,
    forks: "always allowed",
    one_line: DESCRIPTION,
    asset: DEFAULT_ASSET,
    parts: PARTS.map((part) => part.tag),
    how_to_cite: HOW_TO_CITE,
    zenodo_status: "no_doi_invented",
    note: "Version 0.1.0 is package.json. The archive is built from this repository. GitHub Releases has no asset. Identity is Aziel Eliab only. Forks are always allowed. The preview is advisory. A pull request does not deploy this Worker.",
  };
}

function sitemapXml() {
  const paths = ["/", "/download", "/stats", "/install.sh", "/v1/skill", "/v1/health", "/openapi.json", "/mcp", "/cite.json", "/llms.txt"];
  const urls = paths.map((p) => `  <url><loc>${HOST}${p === "/" ? "/" : p}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
  <url><loc>${GITHUB_REPO}</loc></url>
</urlset>
`;
}

function robotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${HOST}/sitemap.xml
`;
}

function llmsTxt() {
  return `# AZDecay

Author: Aziel Eliab
One-line: ${DESCRIPTION}
Version: ${VERSION}
GitHub: ${GITHUB_REPO}
Homepage: ${HOST}/
Download: ${HOST}/download
Stats: ${HOST}/stats
Asset: ${DEFAULT_ASSET} (source archive from this repository; package.json ${VERSION})
Install: ${HOST}/install.sh
OpenAPI: ${HOST}/openapi.json
Skill: ${HOST}/v1/skill
MCP: ${HOST}/mcp
Catalog: ${CATALOG}
Cite: ${HOST}/cite.json
Parts: ${PARTS.map((part) => part.tag).join(" ")}
Local: npm test && node cli.mjs fixtures/example.json
Counts: project|owner|repo|branch|fork. /v1 and /mcp do not increment.
Preview: advisory. verification_due and too_few_copies. No delete, migrate, or replica.
Identity: Aziel Eliab only
License: Apache-2.0
Forks: always allowed
DOI: none invented.
`;
}

export function handleSeoRoutes(request, url) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const headers = { ...corsHeaders(), "Cache-Control": "private, no-store" };
  if (url.pathname === "/cite.json") {
    return new Response(JSON.stringify(citePayload(), null, 2), {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/sitemap.xml") {
    return new Response(sitemapXml(), {
      status: 200,
      headers: { "Content-Type": "application/xml; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/robots.txt") {
    return new Response(robotsTxt(), {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/llms.txt" || url.pathname === "/ai.txt") {
    return new Response(llmsTxt(), {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8", ...headers },
    });
  }
  return null;
}

function breakdownList(stats) {
  const rows = stats.breakdown || [];
  if (!rows.length) return "<li>No downloads yet.</li>";
  return rows
    .map((b) => `<li><code>${escapeHtml(b.owner)}/${escapeHtml(b.repo)}</code> branch <code>${escapeHtml(b.branch)}</code> fork=${escapeHtml(b.fork)} → ${escapeHtml(b.count)}</li>`)
    .join("");
}

function tagNav() {
  return PARTS.map((part) => `<a href="#${part.id}">${escapeHtml(part.tag)}</a>`).join("");
}

function listHtml(items) {
  return items.map((line) => `<li>${escapeHtml(line)}</li>`).join("");
}

function aboutAzielHtml() {
  return `<section class="section about-aziel" id="about-aziel" aria-labelledby="about-aziel-heading">
        <h2 id="about-aziel-heading">About Aziel <span class="hashtag">#about-aziel</span></h2>
        <p>${escapeHtml(ABOUT_AZIEL.mission[0])} ${escapeHtml(ABOUT_AZIEL.public_identity)}</p>
        <p>Person <a href="${PERSON_ID}">@id</a> ${PERSON_ID}. Identity ${escapeHtml(ABOUT_AZIEL.identity)} only. GodLock is a product name.</p>
        <h3>Goals</h3>
        <ul>${listHtml(ABOUT_AZIEL.goals)}</ul>
        <h3>Philosophy</h3>
        <ul>${listHtml(ABOUT_AZIEL.philosophy)}</ul>
        <h3>Mission</h3>
        <ul>${listHtml(ABOUT_AZIEL.mission)}</ul>
        <h3>Status</h3>
        <ul>${listHtml(ABOUT_AZIEL.status)}</ul>
        <h3>Not this</h3>
        <ul>${listHtml(ABOUT_AZIEL.not)}</ul>
        <p class="quiet">Published machine / Person surfaces only: ${ABOUT_SOURCES.map((u) => `<a href="${escapeHtml(u)}">${escapeHtml(u.replace("https://www.azieleliab.com/", "/"))}</a>`).join(" · ")}.</p>
      </section>`;
}

export function renderHome(stats) {
  const downloads = Number(stats.downloads != null ? stats.downloads : stats.total) || 0;
  const views = Number(stats.views) || 0;
  const n = downloads.toLocaleString("en-US");
  const downloadWord = downloads === 1 ? "download" : "downloads";
  const gh = stats.github || {};
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AZDecay</title>
<meta name="description" content="${escapeHtml(DESCRIPTION)}">
<meta name="author" content="${AUTHOR}">
<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="${THEME.dark.bg}" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="${THEME.light.bg}" media="(prefers-color-scheme: light)">
<link rel="canonical" href="${HOST}/">
<link rel="icon" href="/sigil.png" type="image/png">
<style>${css()}</style>
</head>
<body>
  <a class="skip" href="#download">Skip to download</a>
  <div class="wrap">
    <header class="hero">
      <div class="brandrow">
        <img class="brandmark" src="/sigil.png" width="196" height="139" alt="" decoding="async">
        <p class="stamp">${AUTHOR}</p>
      </div>
      <h1 id="azdecay">AZDecay</h1>
      <p class="lede">${escapeHtml(DESCRIPTION)}</p>
      <nav class="tags" aria-label="AZDecay parts">${tagNav()}</nav>
      <a class="dl" id="download" href="/download">Download</a>
      <p class="os" id="os-line">Node.js 20 or newer. One source archive, version ${VERSION}.</p>
    </header>
    <main>
      <section class="section" id="age" aria-labelledby="age-heading">
        <h2 id="age-heading"><a href="#age">#age</a></h2>
        <p>The archive flags <code>verification_due</code> when caller-supplied <code>now - lastChecked</code> is at least <code>maxAge</code>. Those Unix seconds are fixture input. They are not a trusted clock. <code>maxAge</code> of 0 is <code>invalid_policy</code>.</p>
      </section>
      <section class="section" id="copies" aria-labelledby="copies-heading">
        <h2 id="copies-heading"><a href="#copies">#copies</a></h2>
        <p>The archive flags <code>too_few_copies</code> when caller-supplied <code>copies</code> is below <code>minCopies</code>. <code>minCopies</code> of 0 is <code>invalid_policy</code>. This part does not count mirrors or Cold Shelf replicas, and it does not copy bytes.</p>
      </section>
      <section class="section" id="review" aria-labelledby="review-heading">
        <h2 id="review-heading"><a href="#review">#review</a></h2>
        <p><code>preview</code> returns an advisory result. The only review reasons are <code>verification_due</code> and <code>too_few_copies</code>. An empty reason list is still advisory. It does not delete, migrate, rewrite, or mint a receipt. Cold Shelves keep replicas. This Worker does not run <code>preview</code>.</p>
      </section>
      <section class="section" id="archive" aria-labelledby="archive-heading">
        <h2 id="archive-heading"><a href="#archive">#archive</a></h2>
        <p class="countline">${escapeHtml(n)} ${downloadWord} on this Worker, summed across branches and forks. Views ${escapeHtml(views)}.</p>
        <p class="quiet">Archive ${escapeHtml(DEFAULT_ASSET)}. <code>GET /download</code> and <code>GET /go</code> return that gzip with HTTP 200. There is no GitHub redirect. Version ${VERSION} is the version in package.json. Stars ${escapeHtml(gh.stars || 0)} · forks ${escapeHtml(gh.forks || 0)}. Forks are always allowed.</p>
        <pre id="install-cmd">curl -fsSL -A 'Mozilla/5.0' ${HOST}/install.sh | bash</pre>
        <details>
          <summary>Per owner, repo, branch, and fork</summary>
          <ul>${breakdownList(stats)}</ul>
        </details>
      </section>
      ${aboutAzielHtml()}
    </main>
    <footer>
      <p>Apache-2.0 · forks always allowed · ${AUTHOR} · AZDecay ${VERSION}</p>
      <p><a href="${GITHUB_REPO}">GitHub</a> · <a href="/stats">Stats</a> · <a href="/v1/skill">Skill</a> · <a href="/openapi.json">OpenAPI</a> · <a href="/mcp">MCP</a> · <a href="/count">Count</a></p>
    </footer>
  </div>
</body>
</html>
`;
}
