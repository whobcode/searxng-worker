var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker.js
var ENGINES = {
  // === AI-POWERED WEB SEARCH ===
  ai_web: {
    name: "AI Web Search",
    category: "current_web",
    endpoint: "ai",
    // Special marker for AI-based search
    format: "ai",
    rateLimit: 2e3,
    enabled: true
  },
  // === GENERAL WEB SEARCH ===
  duckduckgo: {
    name: "DuckDuckGo",
    category: "general",
    endpoint: "https://html.duckduckgo.com/html/",
    format: "html",
    rateLimit: 500,
    enabled: true
  },
  wiby: {
    name: "Wiby",
    category: "general",
    endpoint: "https://wiby.me/json/",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  marginalia: {
    name: "Marginalia",
    category: "general",
    endpoint: "https://api.marginalia.nu/public/search/",
    format: "json",
    rateLimit: 1e3,
    enabled: true
  },
  // === ENCYCLOPEDIAS & REFERENCE ===
  wikipedia: {
    name: "Wikipedia",
    category: "info",
    endpoint: "https://en.wikipedia.org/w/api.php",
    format: "json",
    rateLimit: 200,
    enabled: true
  },
  wikidata: {
    name: "Wikidata",
    category: "info",
    endpoint: "https://www.wikidata.org/w/api.php",
    format: "json",
    rateLimit: 200,
    enabled: true
  },
  // === ACADEMIC & SCIENCE ===
  arxiv: {
    name: "arXiv",
    category: "science",
    endpoint: "https://export.arxiv.org/api/query",
    format: "xml",
    rateLimit: 3e3,
    enabled: true
  },
  pubmed: {
    name: "PubMed",
    category: "science",
    endpoint: "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi",
    format: "json",
    rateLimit: 350,
    enabled: true
  },
  semanticscholar: {
    name: "Semantic Scholar",
    category: "science",
    endpoint: "https://api.semanticscholar.org/graph/v1/paper/search",
    format: "json",
    rateLimit: 1e3,
    enabled: true
  },
  crossref: {
    name: "Crossref",
    category: "science",
    endpoint: "https://api.crossref.org/works",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  core: {
    name: "CORE",
    category: "science",
    endpoint: "https://api.core.ac.uk/v3/search/works",
    format: "json",
    rateLimit: 1e3,
    enabled: true
  },
  doaj: {
    name: "DOAJ",
    category: "science",
    endpoint: "https://doaj.org/api/search/articles/",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  openalex: {
    name: "OpenAlex",
    category: "science",
    endpoint: "https://api.openalex.org/works",
    format: "json",
    rateLimit: 100,
    enabled: true
  },
  // === CODE & DEVELOPMENT ===
  github: {
    name: "GitHub",
    category: "code",
    endpoint: "https://api.github.com/search/repositories",
    format: "json",
    rateLimit: 2e3,
    enabled: true
  },
  npm: {
    name: "npm",
    category: "code",
    endpoint: "https://registry.npmjs.org/-/v1/search",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  crates: {
    name: "crates.io",
    category: "code",
    endpoint: "https://crates.io/api/v1/crates",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  packagist: {
    name: "Packagist",
    category: "code",
    endpoint: "https://packagist.org/search.json",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  stackoverflow: {
    name: "Stack Overflow",
    category: "code",
    endpoint: "https://api.stackexchange.com/2.3/search/advanced",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  // === SOCIAL & FORUMS ===
  reddit: {
    name: "Reddit",
    category: "social",
    endpoint: "https://www.reddit.com/search.json",
    format: "json",
    rateLimit: 1e3,
    enabled: true
  },
  hackernews: {
    name: "Hacker News",
    category: "social",
    endpoint: "https://hn.algolia.com/api/v1/search",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  // === ADULT VIDEO ===
  xvideos: {
    name: "XVideos",
    category: "adult",
    endpoint: "https://www.xvideos.com/",
    format: "html",
    rateLimit: 1e3,
    enabled: true
  },
  fuq: {
    name: "Fuq",
    category: "adult",
    endpoint: "https://www.fuq.com/search/",
    format: "html",
    rateLimit: 1e3,
    enabled: true
  },
  oppai: {
    name: "Oppai Stream",
    category: "adult",
    endpoint: "https://oppai.stream/search",
    format: "html",
    rateLimit: 1e3,
    enabled: true
  },
  redtube: {
    name: "RedTube",
    category: "adult",
    endpoint: "https://api.redtube.com/",
    format: "json",
    rateLimit: 1e3,
    enabled: true
  },
  motherless: {
    name: "Motherless",
    category: "adult",
    endpoint: "https://motherless.com/search/videos",
    format: "html",
    rateLimit: 1e3,
    enabled: true
  },
  thisvid: {
    name: "ThisVid",
    category: "adult",
    endpoint: "https://thisvid.com/search/",
    format: "html",
    proxy: "jina",
    marker: "thisvid.com/videos/",
    rateLimit: 1e3,
    enabled: true
  },
  xgroovy: {
    name: "XGroovy",
    category: "adult",
    endpoint: "https://xgroovy.com/search/",
    format: "html",
    proxy: "jina",
    marker: 'class="popito"',
    rateLimit: 1e3,
    enabled: true
  },
  // === ARCHIVES & BOOKS ===
  internetarchive: {
    name: "Internet Archive",
    category: "archives",
    endpoint: "https://archive.org/advancedsearch.php",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  openlibrary: {
    name: "Open Library",
    category: "archives",
    endpoint: "https://openlibrary.org/search.json",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  gutenberg: {
    name: "Project Gutenberg",
    category: "archives",
    endpoint: "https://gutendex.com/books/",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  // === NEWS ===
  wikinews: {
    name: "Wikinews",
    category: "news",
    endpoint: "https://en.wikinews.org/w/api.php",
    format: "json",
    rateLimit: 200,
    enabled: true
  },
  // === MAPS & GEOGRAPHY ===
  openstreetmap: {
    name: "OpenStreetMap",
    category: "maps",
    endpoint: "https://nominatim.openstreetmap.org/search",
    format: "json",
    rateLimit: 1e3,
    enabled: true
  },
  // === GOVERNMENT & DATA ===
  datagov: {
    name: "Data.gov",
    category: "data",
    endpoint: "https://catalog.data.gov/api/3/action/package_search",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  // === MORE CODE & PACKAGE REGISTRIES ===
  gitlab: {
    name: "GitLab",
    category: "code",
    endpoint: "https://gitlab.com/api/v4/projects",
    format: "json",
    rateLimit: 1e3,
    enabled: true
  },
  codeberg: {
    name: "Codeberg",
    category: "code",
    endpoint: "https://codeberg.org/api/v1/repos/search",
    format: "json",
    rateLimit: 1e3,
    enabled: true
  },
  rubygems: {
    name: "RubyGems",
    category: "code",
    endpoint: "https://rubygems.org/api/v1/search.json",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  nuget: {
    name: "NuGet",
    category: "code",
    endpoint: "https://azuresearch-usnc.nuget.org/query",
    format: "json",
    rateLimit: 500,
    enabled: true
  },
  // === MORE SCIENCE & RESEARCH DATA ===
  europepmc: {
    name: "Europe PMC",
    category: "science",
    endpoint: "https://www.ebi.ac.uk/europepmc/webservices/rest/search",
    format: "json",
    rateLimit: 1e3,
    enabled: true
  },
  datacite: {
    name: "DataCite",
    category: "science",
    endpoint: "https://api.datacite.org/dois",
    format: "json",
    rateLimit: 1e3,
    enabled: true
  },
  // === MORE SOCIAL & FORUMS ===
  lemmy: {
    name: "Lemmy",
    category: "social",
    endpoint: "https://lemmy.world/api/v3/search",
    format: "json",
    rateLimit: 1e3,
    enabled: true
  },
  // === MORE REFERENCE (MediaWiki sister projects) ===
  wiktionary: {
    name: "Wiktionary",
    category: "info",
    endpoint: "https://en.wiktionary.org/w/api.php",
    format: "json",
    rateLimit: 200,
    enabled: true
  },
  wikibooks: {
    name: "Wikibooks",
    category: "info",
    endpoint: "https://en.wikibooks.org/w/api.php",
    format: "json",
    rateLimit: 200,
    enabled: true
  },
  wikivoyage: {
    name: "Wikivoyage",
    category: "info",
    endpoint: "https://en.wikivoyage.org/w/api.php",
    format: "json",
    rateLimit: 200,
    enabled: true
  },
  // === MORE MAPS & GEOCODING ===
  photon: {
    name: "Photon (Komoot)",
    category: "maps",
    endpoint: "https://photon.komoot.io/api/",
    format: "json",
    rateLimit: 1e3,
    enabled: true
  },
  // === INSTANT ANSWERS ===
  ddg_instant: {
    name: "DuckDuckGo Instant Answers",
    category: "general",
    endpoint: "https://api.duckduckgo.com/",
    format: "json",
    rateLimit: 500,
    enabled: true
  }
};
var STYLES = `
:root {
  --bg: #0a0a0a;
  --bg-secondary: #121212;
  --bg-hover: #1a1a1a;
  --text: #e5e5e5;
  --text-muted: #888;
  --primary: #c41e3a;
  --primary-hover: #dc3545;
  --maroon: #800020;
  --gold: #d4af37;
  --gold-muted: #b8962e;
  --border: #2a2a2a;
  --url-color: #d4af37;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  line-height: 1.6;
}
a { color: var(--gold); text-decoration: none; }
a:hover { text-decoration: underline; }

/* Header */
.header {
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border);
  padding: 12px 20px;
  position: sticky;
  top: 0;
  z-index: 100;
}
.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 20px;
}
.logo-link {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}
.logo-img {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid var(--gold);
}
.logo-text {
  font-size: 1.1rem;
  font-weight: 700;
  background: linear-gradient(135deg, var(--primary), var(--gold));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 1px;
}
.nav {
  display: flex;
  gap: 8px;
  margin-left: auto;
}
.nav a {
  padding: 8px 16px;
  border-radius: 8px;
  color: var(--text-muted);
  font-size: 0.9rem;
  transition: all 0.2s;
}
.nav a:hover, .nav a.active {
  color: var(--gold);
  background: rgba(212, 175, 55, 0.1);
  text-decoration: none;
}
.nav .clear-cache-btn {
  background: var(--maroon);
  color: var(--gold);
  border: 1px solid var(--primary);
}
.nav .clear-cache-btn:hover {
  background: var(--primary);
  box-shadow: 0 0 10px rgba(196, 30, 58, 0.4);
}

/* Footer */
.footer {
  background: var(--bg-secondary);
  border-top: 1px solid var(--border);
  padding: 40px 20px;
  margin-top: 60px;
}
.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
}
.footer-section h4 {
  color: var(--gold);
  margin-bottom: 16px;
  font-size: 0.9rem;
  letter-spacing: 1px;
}
.footer-section ul {
  list-style: none;
}
.footer-section li {
  margin-bottom: 8px;
}
.footer-section a {
  color: var(--text-muted);
  font-size: 0.85rem;
}
.footer-section a:hover {
  color: var(--gold);
}
.footer-bottom {
  max-width: 1200px;
  margin: 40px auto 0;
  padding-top: 20px;
  border-top: 1px solid var(--border);
  text-align: center;
  color: var(--text-muted);
  font-size: 0.8rem;
}
.footer-logo {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  vertical-align: middle;
  margin-right: 8px;
}

/* Search Form */
.search-form {
  position: relative;
  max-width: 600px;
  width: 100%;
}
.search-input {
  width: 100%;
  padding: 14px 50px 14px 20px;
  font-size: 1rem;
  border: 2px solid var(--border);
  border-radius: 30px;
  background: var(--bg);
  color: var(--text);
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.search-input:focus {
  border-color: var(--gold);
  box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.1);
}
.search-input::placeholder {
  color: var(--text-muted);
}
.search-btn {
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--maroon));
  color: var(--gold);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}
.search-btn:hover {
  box-shadow: 0 0 15px rgba(196, 30, 58, 0.4);
}
.search-btn svg {
  width: 20px;
  height: 20px;
}

/* Container */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Cards */
.card {
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  transition: all 0.2s;
}
.card:hover {
  border-color: var(--gold);
}

/* Buttons */
.btn {
  display: inline-block;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
  text-decoration: none;
}
.btn-primary {
  background: linear-gradient(135deg, var(--primary), var(--maroon));
  color: var(--gold);
}
.btn-primary:hover {
  box-shadow: 0 0 20px rgba(196, 30, 58, 0.4);
  text-decoration: none;
}
.btn-secondary {
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  color: var(--text);
}
.btn-secondary:hover {
  border-color: var(--gold);
  color: var(--gold);
  text-decoration: none;
}

@media (max-width: 768px) {
  .header-inner {
    flex-wrap: wrap;
  }
  .nav {
    width: 100%;
    justify-content: center;
    margin-left: 0;
  }
  .logo-text { display: none; }
}
`;
function renderHead(title, extraStyles = "") {
  const globalThemeScript = `
    <script>
      (function() {
        try {
          const saved = localStorage.getItem('searchSettings');
          const settings = saved ? JSON.parse(saved) : { theme: 'dark' };
          const theme = settings.theme || 'dark';
          const root = document.documentElement;
          let applyTheme = theme;
          if (theme === 'auto') {
            applyTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
          }
          if (applyTheme === 'light') {
            root.style.setProperty('--bg', '#f5f5f5');
            root.style.setProperty('--bg-secondary', '#ffffff');
            root.style.setProperty('--text', '#1a1a1a');
            root.style.setProperty('--text-muted', '#666');
            root.style.setProperty('--border', '#ddd');
          }
        } catch (e) {}
      })();
    <\/script>`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHTML(title)} - SEARCH.HWMNBN.ME</title>
  <link rel="icon" type="image/png" href="https://raw.githubusercontent.com/whobcode/logos/main/logohead.png">
  <link rel="apple-touch-icon" href="https://raw.githubusercontent.com/whobcode/logos/main/logohead.png">
  <style>${STYLES}${extraStyles}</style>
  ${globalThemeScript}
</head>
<body>`;
}
__name(renderHead, "renderHead");
function renderHeader(activePage = "") {
  return `
  <header class="header">
    <div class="header-inner">
      <a href="/" class="logo-link">
        <img src="https://raw.githubusercontent.com/whobcode/logos/main/logohead.png" alt="" class="logo-img">
        <span class="logo-text">SEARCH.HWMNBN.ME</span>
      </a>
      <nav class="nav">
        <a href="/" class="${activePage === "home" ? "active" : ""}">Home</a>
        <a href="/search" class="${activePage === "search" ? "active" : ""}">Search</a>
        <a href="/settings" class="${activePage === "settings" ? "active" : ""}">Settings</a>
        <a href="/about" class="${activePage === "about" ? "active" : ""}">About</a>
        <a href="/api" class="${activePage === "api" ? "active" : ""}">API</a>
        <a href="/api/clear-cache" class="clear-cache-btn" title="Clear server cache">Clear Cache</a>
      </nav>
    </div>
  </header>`;
}
__name(renderHeader, "renderHeader");
function renderFooter() {
  return `
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-section">
        <h4>SEARCH</h4>
        <ul>
          <li><a href="/">Web Search</a></li>
          <li><a href="/search?category=code">Code Search</a></li>
          <li><a href="/search?category=science">Academic Search</a></li>
          <li><a href="/search?category=archives">Archive Search</a></li>
        </ul>
      </div>
      <div class="footer-section">
        <h4>RESOURCES</h4>
        <ul>
          <li><a href="/api">API Documentation</a></li>
          <li><a href="/settings">Settings</a></li>
          <li><a href="/about">About Us</a></li>
        </ul>
      </div>
      <div class="footer-section">
        <h4>ENGINES</h4>
        <ul>
          <li><a href="/settings#engines">Manage Engines</a></li>
          <li><a href="/api/engines">Engine List (JSON)</a></li>
        </ul>
      </div>
      <div class="footer-section">
        <h4>LEGAL</h4>
        <ul>
          <li><a href="/about#privacy">Privacy Policy</a></li>
          <li><a href="/about#terms">Terms of Service</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <img src="https://raw.githubusercontent.com/whobcode/logos/main/logohead.png" alt="" class="footer-logo">
      <span>Powered by <a href="https://hwmnbn.me">HWMNBN</a> | Private Metasearch Engine</span>
    </div>
  </footer>
</body>
</html>`;
}
__name(renderFooter, "renderFooter");
function renderHomePage() {
  const extraStyles = `
    .hero {
      min-height: calc(100vh - 200px);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px 20px;
      text-align: center;
    }
    .hero-logo {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      border: 3px solid var(--gold);
      box-shadow: 0 0 40px rgba(212, 175, 55, 0.3);
      margin-bottom: 24px;
    }
    .hero-title {
      font-size: 2.5rem;
      font-weight: 800;
      background: linear-gradient(135deg, var(--primary), var(--gold));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: 2px;
      margin-bottom: 12px;
    }
    .hero-tagline {
      color: var(--gold-muted);
      font-size: 1.1rem;
      margin-bottom: 40px;
      letter-spacing: 1px;
    }
    .hero .search-form {
      max-width: 700px;
      margin-bottom: 32px;
    }
    .hero .search-input {
      padding: 18px 60px 18px 24px;
      font-size: 1.1rem;
    }
    .hero .search-btn {
      width: 48px;
      height: 48px;
      right: 8px;
    }
    .categories {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      justify-content: center;
      margin-bottom: 40px;
    }
    .category-chip {
      padding: 8px 18px;
      border-radius: 20px;
      background: var(--bg-secondary);
      border: 1px solid var(--border);
      color: var(--text-muted);
      font-size: 0.9rem;
      cursor: pointer;
      transition: all 0.2s;
      text-decoration: none;
    }
    .category-chip:hover {
      border-color: var(--gold);
      color: var(--gold);
      text-decoration: none;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 20px;
      max-width: 600px;
      margin: 0 auto;
    }
    .stat-card {
      text-align: center;
      padding: 20px;
    }
    .stat-number {
      font-size: 2rem;
      font-weight: 700;
      color: var(--gold);
    }
    .stat-label {
      color: var(--text-muted);
      font-size: 0.85rem;
    }
    @media (max-width: 600px) {
      .hero-title { font-size: 1.8rem; }
      .hero-logo { width: 80px; height: 80px; }
    }
  `;
  const enabledCount = Object.values(ENGINES).filter((e) => e.enabled).length;
  const categories = [...new Set(Object.values(ENGINES).map((e) => e.category))];
  return renderHead("Home", extraStyles) + renderHeader("home") + `
    <main class="hero">
      <img src="https://raw.githubusercontent.com/whobcode/logos/main/logohead.png" alt="HWMNBN" class="hero-logo">
      <h1 class="hero-title">SEARCH.HWMNBN.ME</h1>
      <p class="hero-tagline">Private Metasearch Across ${enabledCount}+ Databases</p>

      <form class="search-form" action="/search" method="get">
        <input type="text" name="q" class="search-input" placeholder="Search the web, code, papers, archives..." autofocus autocomplete="off">
        <button type="submit" class="search-btn">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </button>
      </form>

      <div class="categories">
        <a href="/search" class="category-chip">All</a>
        ${categories.map((cat) => `<a href="/search?category=${cat}" class="category-chip">${cat.replace(/_/g, " ").split(" ").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}</a>`).join("")}
      </div>

      <div class="stats-grid">
        <div class="stat-card card">
          <div class="stat-number">${enabledCount}</div>
          <div class="stat-label">Search Engines</div>
        </div>
        <div class="stat-card card">
          <div class="stat-number">${categories.length}</div>
          <div class="stat-label">Categories</div>
        </div>
        <div class="stat-card card">
          <div class="stat-number">0</div>
          <div class="stat-label">Tracking</div>
        </div>
      </div>
    </main>` + renderFooter();
}
__name(renderHomePage, "renderHomePage");
function renderSearchPage(query, category, page, data) {
  const extraStyles = `
    .search-header {
      padding: 30px 0;
      border-bottom: 1px solid var(--border);
      margin-bottom: 30px;
    }
    .search-header .search-form {
      max-width: 100%;
    }
    .category-tabs {
      display: flex;
      gap: 6px;
      padding: 16px 0;
      overflow-x: auto;
      flex-wrap: wrap;
    }
    .category-tab {
      padding: 8px 16px;
      border-radius: 20px;
      background: transparent;
      border: 1px solid transparent;
      color: var(--text-muted);
      font-size: 0.85rem;
      text-decoration: none;
      white-space: nowrap;
      transition: all 0.2s;
    }
    .category-tab:hover {
      color: var(--gold);
      text-decoration: none;
    }
    .category-tab.active {
      background: linear-gradient(135deg, var(--primary), var(--maroon));
      color: var(--gold);
    }
    .results-info {
      display: flex;
      align-items: center;
      gap: 12px;
      color: var(--text-muted);
      font-size: 0.9rem;
      margin-bottom: 24px;
    }
    .cached-badge {
      padding: 4px 10px;
      background: var(--maroon);
      color: var(--gold);
      border-radius: 12px;
      font-size: 0.75rem;
    }
    .results-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .result-card {
      padding: 20px;
    }
    .result-title {
      font-size: 1.15rem;
      font-weight: 600;
      margin-bottom: 6px;
    }
    .result-title a {
      color: var(--primary);
    }
    .result-title a:hover {
      color: var(--primary-hover);
    }
    .result-url {
      color: var(--url-color);
      font-size: 0.8rem;
      margin-bottom: 10px;
      word-break: break-all;
    }
    .result-content {
      color: var(--text-muted);
      font-size: 0.9rem;
      line-height: 1.6;
    }
    .result-meta {
      margin-top: 12px;
    }
    .result-engine {
      display: inline-block;
      padding: 4px 12px;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      font-size: 0.75rem;
      color: var(--gold-muted);
      text-transform: capitalize;
    }
    .ai-summary-card {
      background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1));
      border: 1px solid rgba(139, 92, 246, 0.3);
      padding: 24px;
    }
    .ai-summary-header {
      margin-bottom: 16px;
    }
    .ai-badge {
      display: inline-block;
      padding: 6px 14px;
      background: linear-gradient(135deg, #8b5cf6, #3b82f6);
      color: white;
      border-radius: 16px;
      font-size: 0.8rem;
      font-weight: 600;
    }
    .ai-summary-content {
      color: var(--text);
      font-size: 1rem;
      line-height: 1.7;
    }
    .pagination {
      display: flex;
      gap: 12px;
      justify-content: center;
      margin-top: 40px;
    }
    .no-results {
      text-align: center;
      padding: 80px 20px;
    }
    .no-results h2 {
      color: var(--gold);
      margin-bottom: 12px;
    }
    .no-query {
      text-align: center;
      padding: 80px 20px;
    }
    .no-query h2 {
      color: var(--gold);
      margin-bottom: 16px;
    }
    .no-query .search-form {
      margin: 30px auto;
    }
  `;
  const results = data?.results || [];
  const resultCount = data?.count || 0;
  const categories = ["all", ...new Set(Object.values(ENGINES).map((e) => e.category))];
  let content = "";
  if (!query) {
    content = `
    <main class="container">
      <div class="no-query">
        <h2>Start Your Search</h2>
        <p>Enter a query to search across ${Object.values(ENGINES).filter((e) => e.enabled).length}+ sources${category !== "all" ? ` in <strong>${category}</strong>` : ""}</p>
        <form class="search-form" action="/search" method="get">
          <input type="text" name="q" class="search-input" placeholder="What are you looking for?" autofocus>
          <input type="hidden" name="category" value="${escapeHTML(category)}">
          <button type="submit" class="search-btn">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </button>
        </form>
        <div class="category-tabs" style="justify-content: center;">
          ${categories.map((cat) => `<a href="/search?category=${cat}" class="category-tab ${category === cat ? "active" : ""}">${cat.replace(/_/g, " ").split(" ").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}</a>`).join("")}
        </div>
      </div>
    </main>`;
  } else {
    content = `
    <main class="container">
      <div class="search-header">
        <form class="search-form" action="/search" method="get">
          <input type="text" name="q" class="search-input" value="${escapeHTML(query)}" placeholder="Search...">
          <input type="hidden" name="category" value="${escapeHTML(category)}">
          <button type="submit" class="search-btn">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </button>
        </form>
        <div class="category-tabs">
          ${categories.map((cat) => `<a href="/search?q=${encodeURIComponent(query)}&category=${cat}" class="category-tab ${category === cat ? "active" : ""}">${cat.replace(/_/g, " ").split(" ").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}</a>`).join("")}
        </div>
      </div>

      <div class="results-info">
        <span>Found <strong>${resultCount}</strong> results for "<strong>${escapeHTML(query)}</strong>"</span>
        ${data?.cached ? '<span class="cached-badge">cached</span>' : ""}
      </div>

      ${results.length > 0 ? `
        <div class="results-list">
          ${results.map((result) => result.isAISummary ? `
            <article class="result-card card ai-summary-card">
              <div class="ai-summary-header">
                <span class="ai-badge">AI Summary</span>
              </div>
              <p class="ai-summary-content">${escapeHTML(stripHTML(result.content || ""))}</p>
            </article>
          ` : `
            <article class="result-card card">
              <h2 class="result-title">
                <a href="${escapeHTML(sanitizeUrl(result.url) || "#")}" target="_blank" rel="noopener noreferrer">${escapeHTML(result.title || "Untitled")}</a>
              </h2>
              <div class="result-url">${escapeHTML(result.url || "")}</div>
              <p class="result-content">${escapeHTML(stripHTML(result.content || "")).substring(0, 300)}${result.content?.length > 300 ? "..." : ""}</p>
              <div class="result-meta">
                <span class="result-engine">${escapeHTML(result.engine || "unknown")}</span>
              </div>
            </article>
          `).join("")}
        </div>
        <div class="pagination">
          ${page > 1 ? `<a href="/search?q=${encodeURIComponent(query)}&category=${category}&page=${page - 1}" class="btn btn-secondary">Previous</a>` : ""}
          <a href="/search?q=${encodeURIComponent(query)}&category=${category}&page=${page + 1}" class="btn btn-primary">Next Page</a>
        </div>
      ` : `
        <div class="no-results">
          <h2>No results found</h2>
          <p>Try different keywords or select a different category</p>
        </div>
      `}
    </main>`;
  }
  return renderHead(query ? `${query} - Search` : "Search", extraStyles) + renderHeader("search") + content + renderFooter();
}
__name(renderSearchPage, "renderSearchPage");
function renderSettingsPage() {
  const extraStyles = `
    .settings-hero {
      padding: 60px 0 40px;
      text-align: center;
      border-bottom: 1px solid var(--border);
    }
    .settings-hero h1 {
      font-size: 2rem;
      color: var(--gold);
      margin-bottom: 12px;
    }
    .settings-content {
      padding: 40px 0;
    }
    .settings-grid {
      display: grid;
      grid-template-columns: 250px 1fr;
      gap: 40px;
    }
    .settings-nav {
      position: sticky;
      top: 100px;
    }
    .settings-nav a {
      display: block;
      padding: 12px 16px;
      color: var(--text-muted);
      border-radius: 8px;
      margin-bottom: 4px;
      transition: all 0.2s;
    }
    .settings-nav a:hover, .settings-nav a.active {
      color: var(--gold);
      background: rgba(212, 175, 55, 0.1);
      text-decoration: none;
    }
    .settings-section {
      margin-bottom: 48px;
    }
    .settings-section h2 {
      font-size: 1.3rem;
      color: var(--gold);
      margin-bottom: 20px;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--border);
    }
    .engine-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 12px;
    }
    .engine-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      background: var(--bg);
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      border: 1px solid transparent;
    }
    .engine-item:hover {
      border-color: var(--border);
    }
    .engine-item.disabled {
      opacity: 0.5;
    }
    .engine-toggle {
      width: 40px;
      height: 22px;
      background: var(--border);
      border-radius: 11px;
      position: relative;
      transition: all 0.2s;
      flex-shrink: 0;
    }
    .engine-toggle::after {
      content: '';
      position: absolute;
      width: 18px;
      height: 18px;
      background: var(--text-muted);
      border-radius: 50%;
      top: 2px;
      left: 2px;
      transition: all 0.2s;
    }
    .engine-item.enabled .engine-toggle {
      background: var(--maroon);
    }
    .engine-item.enabled .engine-toggle::after {
      left: 20px;
      background: var(--gold);
    }
    .engine-name {
      font-size: 0.9rem;
      flex: 1;
    }
    .form-group {
      margin-bottom: 24px;
    }
    .form-group label {
      display: block;
      color: var(--text);
      font-size: 0.9rem;
      margin-bottom: 8px;
      font-weight: 500;
    }
    .form-group .hint {
      color: var(--text-muted);
      font-size: 0.8rem;
      margin-top: 6px;
    }
    .form-control {
      width: 100%;
      max-width: 300px;
      padding: 12px 16px;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
      font-size: 0.95rem;
    }
    .form-control:focus {
      outline: none;
      border-color: var(--gold);
    }
    select.form-control {
      cursor: pointer;
    }
    .info-text {
      color: var(--text-muted);
      font-size: 0.85rem;
      line-height: 1.6;
    }
    .save-indicator {
      display: inline-block;
      padding: 4px 12px;
      background: var(--maroon);
      color: var(--gold);
      border-radius: 4px;
      font-size: 0.8rem;
      margin-left: 12px;
      opacity: 0;
      transition: opacity 0.3s;
    }
    .save-indicator.show {
      opacity: 1;
    }
    .reset-btn {
      background: transparent;
      border: 1px solid var(--primary);
      color: var(--primary);
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.85rem;
      transition: all 0.2s;
    }
    .reset-btn:hover {
      background: var(--primary);
      color: var(--gold);
    }
    @media (max-width: 768px) {
      .settings-grid {
        grid-template-columns: 1fr;
      }
      .settings-nav {
        position: static;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .form-control {
        max-width: 100%;
      }
    }
  `;
  const enginesByCategory = {};
  Object.entries(ENGINES).forEach(([id, engine]) => {
    if (!enginesByCategory[engine.category]) {
      enginesByCategory[engine.category] = [];
    }
    enginesByCategory[engine.category].push({ id, ...engine });
  });
  const categories = [...new Set(Object.values(ENGINES).map((e) => e.category))];
  const settingsScript = `
  <script>
    (function() {
      const defaults = {
        theme: 'dark',
        resultsPerPage: '20',
        defaultCategory: 'all',
        safeSearch: 'off',
        engines: {}
      };

      function getSettings() {
        try {
          const saved = localStorage.getItem('searchSettings');
          return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
        } catch (e) {
          return defaults;
        }
      }

      function saveSettings(settings) {
        try {
          localStorage.setItem('searchSettings', JSON.stringify(settings));
          showSaved();
        } catch (e) {
          console.error('Failed to save settings:', e);
        }
      }

      function showSaved() {
        const indicator = document.getElementById('save-indicator');
        if (indicator) {
          indicator.classList.add('show');
          setTimeout(() => indicator.classList.remove('show'), 2000);
        }
      }

      function applyTheme(theme) {
        const root = document.documentElement;
        if (theme === 'light') {
          root.style.setProperty('--bg', '#f5f5f5');
          root.style.setProperty('--bg-secondary', '#ffffff');
          root.style.setProperty('--text', '#1a1a1a');
          root.style.setProperty('--text-muted', '#666');
          root.style.setProperty('--border', '#ddd');
        } else {
          root.style.setProperty('--bg', '#0a0a0a');
          root.style.setProperty('--bg-secondary', '#121212');
          root.style.setProperty('--text', '#e5e5e5');
          root.style.setProperty('--text-muted', '#888');
          root.style.setProperty('--border', '#2a2a2a');
        }
      }

      function init() {
        const settings = getSettings();

        // Apply theme
        if (settings.theme === 'auto') {
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          applyTheme(prefersDark ? 'dark' : 'light');
        } else {
          applyTheme(settings.theme);
        }

        // Set form values
        const themeSelect = document.getElementById('theme');
        const resultsSelect = document.getElementById('resultsPerPage');
        const categorySelect = document.getElementById('defaultCategory');
        const safeSearchSelect = document.getElementById('safeSearch');

        if (themeSelect) themeSelect.value = settings.theme;
        if (resultsSelect) resultsSelect.value = settings.resultsPerPage;
        if (categorySelect) categorySelect.value = settings.defaultCategory;
        if (safeSearchSelect) safeSearchSelect.value = settings.safeSearch;

        // Set engine toggles
        document.querySelectorAll('.engine-item').forEach(item => {
          const engineId = item.dataset.engine;
          const isEnabled = settings.engines[engineId] !== false;
          item.classList.toggle('enabled', isEnabled);
          item.classList.toggle('disabled', !isEnabled);
        });

        // Event listeners
        if (themeSelect) {
          themeSelect.addEventListener('change', (e) => {
            const s = getSettings();
            s.theme = e.target.value;
            saveSettings(s);
            if (s.theme === 'auto') {
              const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
              applyTheme(prefersDark ? 'dark' : 'light');
            } else {
              applyTheme(s.theme);
            }
          });
        }

        if (resultsSelect) {
          resultsSelect.addEventListener('change', (e) => {
            const s = getSettings();
            s.resultsPerPage = e.target.value;
            saveSettings(s);
          });
        }

        if (categorySelect) {
          categorySelect.addEventListener('change', (e) => {
            const s = getSettings();
            s.defaultCategory = e.target.value;
            saveSettings(s);
          });
        }

        if (safeSearchSelect) {
          safeSearchSelect.addEventListener('change', (e) => {
            const s = getSettings();
            s.safeSearch = e.target.value;
            saveSettings(s);
          });
        }

        // Engine toggles
        document.querySelectorAll('.engine-item').forEach(item => {
          item.addEventListener('click', () => {
            const engineId = item.dataset.engine;
            const s = getSettings();
            const isCurrentlyEnabled = s.engines[engineId] !== false;
            s.engines[engineId] = !isCurrentlyEnabled;
            saveSettings(s);
            item.classList.toggle('enabled', !isCurrentlyEnabled);
            item.classList.toggle('disabled', isCurrentlyEnabled);
          });
        });

        // Reset button
        const resetBtn = document.getElementById('reset-settings');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            if (confirm('Reset all settings to defaults?')) {
              localStorage.removeItem('searchSettings');
              location.reload();
            }
          });
        }
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
      } else {
        init();
      }
    })();
  <\/script>`;
  return renderHead("Settings", extraStyles) + renderHeader("settings") + `
    <div class="settings-hero">
      <div class="container">
        <h1>Settings</h1>
        <p class="info-text">Customize your search experience <span id="save-indicator" class="save-indicator">Saved!</span></p>
      </div>
    </div>

    <div class="container settings-content">
      <div class="settings-grid">
        <nav class="settings-nav">
          <a href="#engines" class="active">Search Engines</a>
          <a href="#appearance">Appearance</a>
          <a href="#preferences">Preferences</a>
          <a href="#privacy">Privacy</a>
        </nav>

        <div class="settings-main">
          <section id="engines" class="settings-section">
            <h2>Search Engines</h2>
            <p class="info-text" style="margin-bottom: 20px;">
              Click to toggle engines on/off. Your preferences are saved locally in your browser.
            </p>
            ${Object.entries(enginesByCategory).map(([category, engines]) => `
              <h3 style="color: var(--text-muted); font-size: 0.9rem; margin: 24px 0 12px; text-transform: uppercase; letter-spacing: 1px;">${category}</h3>
              <div class="engine-grid">
                ${engines.map((engine) => `
                  <div class="engine-item enabled" data-engine="${engine.id}">
                    <span class="engine-toggle"></span>
                    <span class="engine-name">${engine.name}</span>
                  </div>
                `).join("")}
              </div>
            `).join("")}
          </section>

          <section id="appearance" class="settings-section">
            <h2>Appearance</h2>
            <div class="form-group">
              <label for="theme">Theme</label>
              <select id="theme" class="form-control">
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="auto">System (Auto)</option>
              </select>
              <p class="hint">Choose your preferred color scheme</p>
            </div>
          </section>

          <section id="preferences" class="settings-section">
            <h2>Search Preferences</h2>
            <div class="form-group">
              <label for="resultsPerPage">Results per page</label>
              <select id="resultsPerPage" class="form-control">
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="30">30</option>
                <option value="50">50</option>
              </select>
            </div>
            <div class="form-group">
              <label for="defaultCategory">Default category</label>
              <select id="defaultCategory" class="form-control">
                <option value="all">All</option>
                ${categories.map((cat) => `<option value="${cat}">${cat.replace(/_/g, " ").split(" ").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}</option>`).join("")}
              </select>
              <p class="hint">Category to use when no category is specified</p>
            </div>
            <div class="form-group">
              <label for="safeSearch">Safe Search</label>
              <select id="safeSearch" class="form-control">
                <option value="off">Off</option>
                <option value="moderate">Moderate</option>
                <option value="strict">Strict</option>
              </select>
              <p class="hint">Filter adult content from results</p>
            </div>
          </section>

          <section id="privacy" class="settings-section">
            <h2>Privacy</h2>
            <p class="info-text">
              SEARCH.HWMNBN.ME is designed with privacy in mind:
            </p>
            <ul style="color: var(--text-muted); font-size: 0.9rem; margin: 16px 0; padding-left: 20px;">
              <li>No tracking or analytics</li>
              <li>No user accounts required</li>
              <li>No search history stored on servers</li>
              <li>Settings stored locally in your browser only</li>
              <li>Results cached for performance only (1 hour TTL)</li>
            </ul>
            <div style="margin-top: 24px; display: flex; gap: 12px; flex-wrap: wrap;">
              <a href="/api/clear-cache" class="btn btn-secondary">Clear Server Cache</a>
              <button id="reset-settings" class="reset-btn">Reset All Settings</button>
            </div>
          </section>
        </div>
      </div>
    </div>` + settingsScript + renderFooter();
}
__name(renderSettingsPage, "renderSettingsPage");
function renderAboutPage() {
  const extraStyles = `
    .about-hero {
      padding: 80px 0 60px;
      text-align: center;
      border-bottom: 1px solid var(--border);
    }
    .about-hero h1 {
      font-size: 2.5rem;
      background: linear-gradient(135deg, var(--primary), var(--gold));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 16px;
    }
    .about-hero p {
      color: var(--text-muted);
      font-size: 1.1rem;
      max-width: 600px;
      margin: 0 auto;
    }
    .about-content {
      padding: 60px 0;
    }
    .about-section {
      margin-bottom: 60px;
    }
    .about-section h2 {
      font-size: 1.5rem;
      color: var(--gold);
      margin-bottom: 20px;
    }
    .about-section p, .about-section li {
      color: var(--text-muted);
      line-height: 1.8;
    }
    .about-section ul {
      padding-left: 24px;
      margin: 16px 0;
    }
    .about-section li {
      margin-bottom: 8px;
    }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 24px;
      margin-top: 30px;
    }
    .feature-card {
      text-align: center;
      padding: 30px;
    }
    .feature-icon {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, var(--primary), var(--maroon));
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 16px;
    }
    .feature-icon svg {
      width: 28px;
      height: 28px;
      color: var(--gold);
    }
    .feature-card h3 {
      color: var(--gold);
      margin-bottom: 8px;
    }
    .feature-card p {
      font-size: 0.9rem;
    }
    .tech-stack {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 20px;
    }
    .tech-badge {
      padding: 8px 16px;
      background: var(--bg-secondary);
      border: 1px solid var(--border);
      border-radius: 20px;
      font-size: 0.85rem;
      color: var(--text-muted);
    }
  `;
  return renderHead("About", extraStyles) + renderHeader("about") + `
    <div class="about-hero">
      <div class="container">
        <h1>About SEARCH.HWMNBN.ME</h1>
        <p>A privacy-focused metasearch engine that aggregates results from multiple sources without tracking you.</p>
      </div>
    </div>

    <div class="container about-content">
      <section class="about-section">
        <h2>What is a Metasearch Engine?</h2>
        <p>
          A metasearch engine is a search tool that sends queries to multiple search engines simultaneously
          and aggregates the results. Instead of relying on a single search provider, you get a broader view
          of available information across the web.
        </p>
        <p style="margin-top: 16px;">
          SEARCH.HWMNBN.ME queries ${Object.values(ENGINES).filter((e) => e.enabled).length}+ different sources including
          web search engines, academic databases, code repositories, and more - all in a single search.
        </p>
      </section>

      <section class="about-section">
        <h2>Features</h2>
        <div class="features-grid">
          <div class="feature-card card">
            <div class="feature-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
            </div>
            <h3>Privacy First</h3>
            <p>No tracking, no accounts, no search history. Your searches stay private.</p>
          </div>
          <div class="feature-card card">
            <div class="feature-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            </div>
            <h3>Fast Results</h3>
            <p>Parallel searches across all engines with smart caching for instant results.</p>
          </div>
          <div class="feature-card card">
            <div class="feature-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>
            </div>
            <h3>Multi-Source</h3>
            <p>Search web, code, academic papers, archives, and more from one place.</p>
          </div>
          <div class="feature-card card">
            <div class="feature-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
            </div>
            <h3>Open API</h3>
            <p>Full JSON API available for developers to integrate into their own projects.</p>
          </div>
        </div>
      </section>

      <section id="privacy" class="about-section">
        <h2>Privacy Policy</h2>
        <p>SEARCH.HWMNBN.ME is committed to your privacy:</p>
        <ul>
          <li><strong>No User Tracking:</strong> We don't use analytics, cookies for tracking, or any form of user identification.</li>
          <li><strong>No Search Logs:</strong> Your searches are not stored on our servers beyond temporary caching.</li>
          <li><strong>Temporary Caching:</strong> Search results are cached for up to 1 hour to improve performance. Cache is anonymous and contains no user identifiers.</li>
          <li><strong>No Third-Party Sharing:</strong> We don't sell, share, or monetize any data.</li>
          <li><strong>Open Source:</strong> Our code is open for inspection and audit.</li>
        </ul>
      </section>

      <section id="terms" class="about-section">
        <h2>Terms of Service</h2>
        <p>By using SEARCH.HWMNBN.ME, you agree to:</p>
        <ul>
          <li>Use the service for lawful purposes only</li>
          <li>Not attempt to abuse, overload, or attack the service</li>
          <li>Accept that results come from third-party sources and we are not responsible for their content</li>
          <li>Understand that the service is provided "as is" without warranties</li>
        </ul>
      </section>

      <section class="about-section">
        <h2>Technology</h2>
        <p>Built with modern, privacy-respecting technologies:</p>
        <div class="tech-stack">
          <span class="tech-badge">Cloudflare Workers</span>
          <span class="tech-badge">Edge Computing</span>
          <span class="tech-badge">KV Storage</span>
          <span class="tech-badge">Durable Objects</span>
          <span class="tech-badge">Zero Dependencies</span>
        </div>
      </section>

      <section class="about-section">
        <h2>Contact</h2>
        <p>
          For questions, feedback, or issues, visit <a href="https://hwmnbn.me">hwmnbn.me</a>
        </p>
      </section>
    </div>` + renderFooter();
}
__name(renderAboutPage, "renderAboutPage");
function renderApiPage() {
  const extraStyles = `
    .api-hero {
      padding: 60px 0 40px;
      text-align: center;
      border-bottom: 1px solid var(--border);
    }
    .api-hero h1 {
      font-size: 2rem;
      color: var(--gold);
      margin-bottom: 12px;
    }
    .api-content {
      padding: 40px 0;
    }
    .api-grid {
      display: grid;
      grid-template-columns: 220px 1fr;
      gap: 40px;
    }
    .api-nav {
      position: sticky;
      top: 100px;
    }
    .api-nav a {
      display: block;
      padding: 10px 14px;
      color: var(--text-muted);
      border-radius: 6px;
      margin-bottom: 2px;
      font-size: 0.9rem;
      transition: all 0.2s;
    }
    .api-nav a:hover {
      color: var(--gold);
      background: rgba(212, 175, 55, 0.1);
      text-decoration: none;
    }
    .api-nav h4 {
      color: var(--text-muted);
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin: 20px 0 8px;
      padding-left: 14px;
    }
    .api-section {
      margin-bottom: 60px;
    }
    .api-section h2 {
      font-size: 1.4rem;
      color: var(--gold);
      margin-bottom: 16px;
    }
    .api-section h3 {
      font-size: 1.1rem;
      color: var(--text);
      margin: 24px 0 12px;
    }
    .api-section p {
      color: var(--text-muted);
      line-height: 1.7;
      margin-bottom: 16px;
    }
    .endpoint-card {
      margin: 20px 0;
      overflow: hidden;
    }
    .endpoint-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 20px;
      background: var(--bg);
      border-bottom: 1px solid var(--border);
    }
    .method {
      padding: 4px 10px;
      border-radius: 4px;
      font-size: 0.8rem;
      font-weight: 600;
    }
    .method-get { background: #1a472a; color: #4ade80; }
    .method-post { background: #1e3a5f; color: #60a5fa; }
    .endpoint-path {
      font-family: monospace;
      color: var(--text);
    }
    .endpoint-body {
      padding: 20px;
    }
    .code-block {
      background: #0d0d0d;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 16px;
      overflow-x: auto;
      margin: 12px 0;
    }
    .code-block code {
      font-family: 'SF Mono', Monaco, monospace;
      font-size: 0.85rem;
      color: var(--text);
      line-height: 1.6;
    }
    .param-table {
      width: 100%;
      border-collapse: collapse;
      margin: 16px 0;
    }
    .param-table th, .param-table td {
      text-align: left;
      padding: 12px;
      border-bottom: 1px solid var(--border);
    }
    .param-table th {
      color: var(--text-muted);
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .param-table td {
      font-size: 0.9rem;
    }
    .param-name {
      font-family: monospace;
      color: var(--gold);
    }
    .param-type {
      color: var(--text-muted);
      font-size: 0.8rem;
    }
    .param-required {
      color: var(--primary);
      font-size: 0.75rem;
    }
    @media (max-width: 768px) {
      .api-grid {
        grid-template-columns: 1fr;
      }
      .api-nav {
        position: static;
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .api-nav h4 { display: none; }
    }
  `;
  return renderHead("API Documentation", extraStyles) + renderHeader("api") + `
    <div class="api-hero">
      <div class="container">
        <h1>API Documentation</h1>
        <p style="color: var(--text-muted);">Integrate SEARCH.HWMNBN.ME into your applications</p>
      </div>
    </div>

    <div class="container api-content">
      <div class="api-grid">
        <nav class="api-nav">
          <h4>Getting Started</h4>
          <a href="#overview">Overview</a>
          <a href="#authentication">Authentication</a>
          <a href="#rate-limits">Rate Limits</a>
          <h4>Endpoints</h4>
          <a href="#search">Search</a>
          <a href="#engines">Engines</a>
          <a href="#health">Health Check</a>
          <a href="#cache">Cache</a>
        </nav>

        <div class="api-main">
          <section id="overview" class="api-section">
            <h2>Overview</h2>
            <p>
              The SEARCH.HWMNBN.ME API allows you to programmatically search across multiple search engines
              and databases. All responses are in JSON format.
            </p>
            <p>
              <strong>Base URL:</strong> <code style="color: var(--gold);">https://search2.hwmnbn.me</code>
            </p>
          </section>

          <section id="authentication" class="api-section">
            <h2>Authentication</h2>
            <p>
              The API is currently open and does not require authentication. This may change in the future
              if abuse is detected.
            </p>
          </section>

          <section id="rate-limits" class="api-section">
            <h2>Rate Limits</h2>
            <p>
              To ensure fair usage, the API is rate limited to <strong>100 requests per minute</strong> per IP address.
              If you exceed this limit, you'll receive a <code>429 Too Many Requests</code> response.
            </p>
          </section>

          <section id="search" class="api-section">
            <h2>Search</h2>
            <p>Search across all enabled engines and get aggregated results.</p>

            <div class="endpoint-card card">
              <div class="endpoint-header">
                <span class="method method-get">GET</span>
                <span class="endpoint-path">/api/search</span>
              </div>
              <div class="endpoint-body">
                <h3>Parameters</h3>
                <table class="param-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Type</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><span class="param-name">q</span> <span class="param-required">required</span></td>
                      <td><span class="param-type">string</span></td>
                      <td>The search query</td>
                    </tr>
                    <tr>
                      <td><span class="param-name">category</span></td>
                      <td><span class="param-type">string</span></td>
                      <td>Filter by category (general, code, science, etc.). Default: all</td>
                    </tr>
                    <tr>
                      <td><span class="param-name">page</span></td>
                      <td><span class="param-type">integer</span></td>
                      <td>Page number for pagination. Default: 1</td>
                    </tr>
                  </tbody>
                </table>

                <h3>Example Request</h3>
                <div class="code-block">
                  <code>curl "https://search2.hwmnbn.me/api/search?q=cloudflare+workers&category=code"</code>
                </div>

                <h3>Example Response</h3>
                <div class="code-block">
                  <code>{
  "query": "cloudflare workers",
  "results": [
    {
      "title": "cloudflare/workers-sdk",
      "url": "https://github.com/cloudflare/workers-sdk",
      "content": "The Workers SDK - monorepo for wrangler and more",
      "engine": "github"
    }
  ],
  "count": 42,
  "engines": 5,
  "cached": false
}</code>
                </div>
              </div>
            </div>
          </section>

          <section id="engines" class="api-section">
            <h2>Engines</h2>
            <p>Get a list of all available search engines.</p>

            <div class="endpoint-card card">
              <div class="endpoint-header">
                <span class="method method-get">GET</span>
                <span class="endpoint-path">/api/engines</span>
              </div>
              <div class="endpoint-body">
                <h3>Example Request</h3>
                <div class="code-block">
                  <code>curl "https://search2.hwmnbn.me/api/engines"</code>
                </div>

                <h3>Example Response</h3>
                <div class="code-block">
                  <code>{
  "engines": [
    {
      "id": "duckduckgo",
      "name": "DuckDuckGo",
      "category": "general",
      "enabled": true
    },
    {
      "id": "github",
      "name": "GitHub",
      "category": "code",
      "enabled": true
    }
  ]
}</code>
                </div>
              </div>
            </div>
          </section>

          <section id="health" class="api-section">
            <h2>Health Check</h2>
            <p>Check if the API is operational.</p>

            <div class="endpoint-card card">
              <div class="endpoint-header">
                <span class="method method-get">GET</span>
                <span class="endpoint-path">/health</span>
              </div>
              <div class="endpoint-body">
                <h3>Example Response</h3>
                <div class="code-block">
                  <code>{
  "status": "ok",
  "timestamp": 1699123456789
}</code>
                </div>
              </div>
            </div>
          </section>

          <section id="cache" class="api-section">
            <h2>Cache Management</h2>
            <p>Clear the search results cache.</p>

            <div class="endpoint-card card">
              <div class="endpoint-header">
                <span class="method method-get">GET</span>
                <span class="endpoint-path">/api/clear-cache</span>
              </div>
              <div class="endpoint-body">
                <p style="margin-top: 0;">Clears all cached search results. Redirects back to the referring page.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>` + renderFooter();
}
__name(renderApiPage, "renderApiPage");
var worker_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }
    try {
      if (path === "/") {
        return new Response(renderHomePage(), {
          headers: { ...corsHeaders, "Content-Type": "text/html; charset=utf-8" }
        });
      }
      if (path === "/search") {
        const limited = await checkRateLimit(request, env, corsHeaders);
        if (limited) return limited;
        const query = url.searchParams.get("q") || "";
        const category = url.searchParams.get("category") || "all";
        const page = parseInt(url.searchParams.get("page") || "1", 10);
        let data = null;
        if (query) {
          data = await performSearch(query, category, page, env, ctx);
        }
        return new Response(renderSearchPage(query, category, page, data), {
          headers: { ...corsHeaders, "Content-Type": "text/html; charset=utf-8" }
        });
      }
      if (path === "/settings") {
        return new Response(renderSettingsPage(), {
          headers: { ...corsHeaders, "Content-Type": "text/html; charset=utf-8" }
        });
      }
      if (path === "/about") {
        return new Response(renderAboutPage(), {
          headers: { ...corsHeaders, "Content-Type": "text/html; charset=utf-8" }
        });
      }
      if (path === "/api" && !url.searchParams.has("q")) {
        return new Response(renderApiPage(), {
          headers: { ...corsHeaders, "Content-Type": "text/html; charset=utf-8" }
        });
      }
      if (path === "/api/search") {
        const limited = await checkRateLimit(request, env, corsHeaders);
        if (limited) return limited;
        return handleSearchAPI(request, env, ctx, corsHeaders);
      }
      if (path === "/api/engines") {
        return handleEngines(corsHeaders);
      }
      if (path === "/api/clear-cache") {
        return handleClearCache(request, env, corsHeaders);
      }
      if (path === "/health" || path === "/healthz") {
        return handleHealth(corsHeaders);
      }
      return new Response("Not Found", { status: 404, headers: corsHeaders });
    } catch (error) {
      console.error("Worker error:", error);
      return new Response(
        JSON.stringify({ error: error.message }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
  }
};
async function performSearch(query, category, page, env, ctx) {
  const cacheTtl = category === "adult" ? 300 : 1800;
  const cacheKey = `search:${category}:${query}:${page}`;
  if (env.SEARXNG_CACHE) {
    const cached = await env.SEARXNG_CACHE.get(cacheKey, { type: "json" });
    if (cached) {
      return { ...cached, cached: true };
    }
  }
  const enabledEngines = selectEngines(ENGINES, category);
  if (enabledEngines.length === 0) {
    return { query, results: [], count: 0, engines: 0, error: "No engines available" };
  }
  const searchPromises = enabledEngines.map(
    (engine) => searchEngine(engine, query, page, env).catch((err) => ({
      engine: engine.id,
      error: err.message,
      results: []
    }))
  );
  const engineResults = await Promise.allSettled(searchPromises);
  const aggregated = aggregateResults(
    engineResults.map((r) => r.status === "fulfilled" ? r.value : r.reason)
  );
  aggregated.query = query;
  if (env.SEARXNG_CACHE) {
    ctx.waitUntil(
      env.SEARXNG_CACHE.put(cacheKey, JSON.stringify(aggregated), { expirationTtl: cacheTtl })
    );
  }
  return aggregated;
}
__name(performSearch, "performSearch");
async function handleSearchAPI(request, env, ctx, corsHeaders) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q") || url.searchParams.get("query");
  const category = url.searchParams.get("category") || "all";
  const page = parseInt(url.searchParams.get("page") || "1", 10);
  if (!query) {
    return new Response(
      JSON.stringify({ error: "Missing query parameter" }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
  const data = await performSearch(query, category, page, env, ctx);
  return new Response(
    JSON.stringify(data),
    { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
  );
}
__name(handleSearchAPI, "handleSearchAPI");
var BROWSER_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
var HTML_PROXIES = [
  { name: "allorigins", kind: "raw", build: /* @__PURE__ */ __name((u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`, "build") },
  { name: "corsproxy", kind: "raw", build: /* @__PURE__ */ __name((u) => `https://corsproxy.io/?url=${encodeURIComponent(u)}`, "build") },
  { name: "codetabs", kind: "raw", build: /* @__PURE__ */ __name((u) => `https://api.codetabs.com/v1/proxy/?quest=${encodeURIComponent(u)}`, "build") },
  { name: "jina", kind: "raw", jina: true, build: /* @__PURE__ */ __name((u) => `https://r.jina.ai/${u}`, "build") }
];
async function proxiedFetch(targetUrl, signal, marker, env) {
  let lastError;
  for (const proxy of HTML_PROXIES) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 5e3);
    const forward = /* @__PURE__ */ __name(() => ac.abort(), "forward");
    signal?.addEventListener("abort", forward);
    try {
      const headers = { "User-Agent": BROWSER_UA };
      if (proxy.jina) {
        headers["X-Return-Format"] = "html";
        if (env.JINA_API_KEY) headers["Authorization"] = `Bearer ${env.JINA_API_KEY}`;
      }
      const r = await fetch(proxy.build(targetUrl), { signal: ac.signal, headers });
      if (r.ok) {
        let text = await r.text();
        if (proxy.kind === "contents") {
          try {
            text = JSON.parse(text).contents || "";
          } catch (e) {
            text = "";
          }
        }
        if (text && (!marker || text.includes(marker))) {
          return new Response(text, { status: 200, headers: { "content-type": "text/html" } });
        }
        lastError = new Error(`${proxy.name}: no usable content`);
      } else {
        lastError = new Error(`${proxy.name} HTTP ${r.status}`);
      }
    } catch (e) {
      lastError = e;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", forward);
    }
    if (signal?.aborted) break;
  }
  throw lastError || new Error("all proxies failed");
}
__name(proxiedFetch, "proxiedFetch");
async function searchEngine(engine, query, page, env) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), engine.proxy ? 12e3 : 5e3);
  try {
    let url;
    let options = {
      signal: controller.signal,
      headers: {
        "User-Agent": "SearXNG/1.0 (Cloudflare Workers)"
      }
    };
    const offset = (page - 1) * 10;
    switch (engine.id) {
      case "duckduckgo":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}`;
        options.method = "POST";
        options.headers["Content-Type"] = "application/x-www-form-urlencoded";
        break;
      case "wiby":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&p=${page}`;
        break;
      case "marginalia":
        url = `${engine.endpoint}${encodeURIComponent(query)}`;
        break;
      case "wikipedia":
      case "wikidata":
      case "wikinews":
      case "wiktionary":
      case "wikibooks":
      case "wikivoyage":
        url = `${engine.endpoint}?action=query&list=search&format=json&srsearch=${encodeURIComponent(query)}&srlimit=10&sroffset=${offset}&origin=*`;
        break;
      case "arxiv":
        url = `${engine.endpoint}?search_query=all:${encodeURIComponent(query)}&start=${offset}&max_results=10`;
        break;
      case "pubmed":
        url = `${engine.endpoint}?db=pubmed&term=${encodeURIComponent(query)}&retmode=json&retmax=10&retstart=${offset}`;
        break;
      case "semanticscholar":
        url = `${engine.endpoint}?query=${encodeURIComponent(query)}&limit=10&offset=${offset}&fields=title,url,abstract,year,authors`;
        break;
      case "crossref":
        url = `${engine.endpoint}?query=${encodeURIComponent(query)}&rows=10&offset=${offset}`;
        break;
      case "core":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&limit=10&offset=${offset}`;
        break;
      case "doaj":
        url = `${engine.endpoint}${encodeURIComponent(query)}?page=${page}&pageSize=10`;
        break;
      case "openalex":
        url = `${engine.endpoint}?search=${encodeURIComponent(query)}&per-page=10&page=${page}`;
        break;
      case "github":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&per_page=10&page=${page}`;
        options.headers["Accept"] = "application/vnd.github.v3+json";
        break;
      case "npm":
        url = `${engine.endpoint}?text=${encodeURIComponent(query)}&size=10&from=${offset}`;
        break;
      case "crates":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&per_page=10&page=${page}`;
        break;
      case "packagist":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&per_page=10&page=${page}`;
        break;
      case "stackoverflow":
        url = `${engine.endpoint}?order=desc&sort=relevance&q=${encodeURIComponent(query)}&site=stackoverflow&pagesize=10&page=${page}`;
        break;
      case "reddit":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&limit=10&raw_json=1`;
        break;
      case "hackernews":
        url = `${engine.endpoint}?query=${encodeURIComponent(query)}&hitsPerPage=10&page=${page - 1}`;
        break;
      case "internetarchive":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&output=json&rows=10&page=${page}`;
        break;
      case "openlibrary":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&limit=10&offset=${offset}`;
        break;
      case "gutenberg":
        url = `${engine.endpoint}?search=${encodeURIComponent(query)}&page=${page}`;
        break;
      case "openstreetmap":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&format=json&limit=10`;
        options.headers["User-Agent"] = "SearXNG-Cloudflare/1.0";
        break;
      case "datagov":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&rows=10&start=${offset}`;
        break;
      case "xvideos":
        url = `${engine.endpoint}?k=${encodeURIComponent(query)}&p=${page - 1}`;
        options.headers["User-Agent"] = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
        options.headers["Accept"] = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";
        options.headers["Accept-Language"] = "en-US,en;q=0.5";
        break;
      case "fuq":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&page=${page}`;
        options.headers["User-Agent"] = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
        options.headers["Accept"] = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";
        break;
      case "oppai":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&page=${page}`;
        options.headers["User-Agent"] = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
        options.headers["Accept"] = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";
        break;
      case "gitlab":
        url = `${engine.endpoint}?search=${encodeURIComponent(query)}&per_page=10&page=${page}&order_by=star_count&sort=desc`;
        break;
      case "codeberg":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&limit=10&page=${page}`;
        break;
      case "rubygems":
        url = `${engine.endpoint}?query=${encodeURIComponent(query)}&page=${page}`;
        break;
      case "nuget":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&take=10&skip=${offset}`;
        break;
      case "europepmc":
        url = `${engine.endpoint}?query=${encodeURIComponent(query)}&format=json&pageSize=10&resultType=lite`;
        break;
      case "datacite":
        url = `${engine.endpoint}?query=${encodeURIComponent(query)}&page%5Bsize%5D=10&page%5Bnumber%5D=${page}`;
        break;
      case "lemmy":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&type_=Posts&listing_type=All&limit=10&page=${page}`;
        break;
      case "photon":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&limit=10`;
        break;
      case "ddg_instant":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}&format=json&no_html=1&no_redirect=1`;
        break;
      case "redtube":
        url = `${engine.endpoint}?data=redtube.Videos.searchVideos&output=json&search=${encodeURIComponent(query)}&page=${page}&thumbsize=medium`;
        options.headers["User-Agent"] = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
        options.headers["Accept"] = "application/json, */*; q=0.8";
        break;
      case "motherless":
        url = `${engine.endpoint}?term=${encodeURIComponent(query)}&page=${page}`;
        options.headers["User-Agent"] = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
        options.headers["Accept"] = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";
        options.headers["Accept-Language"] = "en-US,en;q=0.9";
        break;
      case "thisvid":
        url = `${engine.endpoint}?q=${encodeURIComponent(query)}`;
        options.headers["User-Agent"] = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
        options.headers["Accept"] = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";
        options.headers["Accept-Language"] = "en-US,en;q=0.9";
        break;
      case "xgroovy":
        url = `${engine.endpoint}${encodeURIComponent(query).replace(/%20/g, "+")}/`;
        options.headers["User-Agent"] = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
        options.headers["Accept"] = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";
        options.headers["Accept-Language"] = "en-US,en;q=0.9";
        break;
      case "ai_web":
        clearTimeout(timeoutId);
        return await performAIWebSearch(query, page, env);
      default:
        throw new Error(`Unknown engine: ${engine.id}`);
    }
    const response = engine.proxy ? await proxiedFetch(url, controller.signal, engine.marker, env) : await fetch(url, options);
    clearTimeout(timeoutId);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const results = await parseEngineResponse(engine, response);
    return {
      engine: engine.id,
      results,
      count: results.length
    };
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}
__name(searchEngine, "searchEngine");
async function performAIWebSearch(query, page, env) {
  if (!env.AI) {
    throw new Error("AI binding not available");
  }
  try {
    const queryExpansionPrompt = `You are a search query optimizer. Given this search query: "${query}"
Generate 2-3 alternative search queries that would help find relevant results.
Return ONLY a JSON array of strings, nothing else. Example: ["query1", "query2"]`;
    let searchQueries = [query];
    try {
      const expansionResult = await env.AI.run("@cf/meta/llama-3.1-8b-instruct-fast", {
        messages: [{ role: "user", content: queryExpansionPrompt }],
        max_tokens: 150
      });
      if (expansionResult.response) {
        const match = expansionResult.response.match(/\[[\s\S]*?\]/);
        if (match) {
          const expanded = JSON.parse(match[0]);
          if (Array.isArray(expanded)) {
            searchQueries = [query, ...expanded.slice(0, 2)];
          }
        }
      }
    } catch (e) {
    }
    const webResults = [];
    const seenUrls = /* @__PURE__ */ new Set();
    for (const searchQuery of searchQueries.slice(0, 2)) {
      try {
        const ddgResponse = await fetch("https://html.duckduckgo.com/html/", {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
          },
          body: `q=${encodeURIComponent(searchQuery)}`
        });
        if (ddgResponse.ok) {
          const html = await ddgResponse.text();
          const regex = /<a[^>]*class="result__a"[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>[\s\S]*?<a[^>]*class="result__snippet"[^>]*>([^<]*(?:<[^>]*>[^<]*)*)<\/a>/gi;
          let match;
          while ((match = regex.exec(html)) !== null && webResults.length < 15) {
            let url = match[1];
            if (url.includes("uddg=")) {
              const uddgMatch = url.match(/uddg=([^&]+)/);
              if (uddgMatch) url = decodeURIComponent(uddgMatch[1]);
            }
            if (!seenUrls.has(url)) {
              seenUrls.add(url);
              webResults.push({
                title: decodeHTMLEntities(match[2].trim()),
                url,
                content: decodeHTMLEntities(match[3].replace(/<[^>]*>/g, "").trim())
              });
            }
          }
        }
      } catch (e) {
      }
    }
    if (webResults.length === 0) {
      return {
        engine: "ai_web",
        results: [],
        count: 0
      };
    }
    const resultsContext = webResults.slice(0, 10).map(
      (r, i) => `${i + 1}. "${r.title}" - ${r.url}
   ${r.content.slice(0, 200)}`
    ).join("\n\n");
    const summaryPrompt = `Based on the search query "${query}", here are web search results:

${resultsContext}

Provide a brief 2-3 sentence summary of what these results show about the query. Be factual and concise.`;
    let aiSummary = "";
    try {
      const summaryResult = await env.AI.run("@cf/meta/llama-3.1-8b-instruct-fast", {
        messages: [{ role: "user", content: summaryPrompt }],
        max_tokens: 200
      });
      aiSummary = summaryResult.response || "";
    } catch (e) {
    }
    const enhancedResults = webResults.map((r) => ({
      title: r.title,
      url: r.url,
      content: r.content || "Web result from AI-powered search",
      engine: "ai_web"
    }));
    if (aiSummary) {
      enhancedResults.unshift({
        title: `AI Summary: ${query}`,
        url: "#ai-summary",
        content: aiSummary,
        engine: "ai_web",
        isAISummary: true
      });
    }
    return {
      engine: "ai_web",
      results: enhancedResults,
      count: enhancedResults.length
    };
  } catch (error) {
    console.error("AI Web Search error:", error);
    throw error;
  }
}
__name(performAIWebSearch, "performAIWebSearch");
async function parseEngineResponse(engine, response) {
  switch (engine.format) {
    case "json":
      return parseJSONResponse(engine, await response.json());
    case "html":
      return parseHTMLResponse(engine, await response.text());
    case "xml":
      return [];
    default:
      return [];
  }
}
__name(parseEngineResponse, "parseEngineResponse");
function parseJSONResponse(engine, data) {
  const results = [];
  try {
    switch (engine.id) {
      case "wiby":
        if (Array.isArray(data)) {
          data.forEach((item) => {
            results.push({
              title: item.Title || item.title || "Untitled",
              url: item.URL || item.url,
              content: item.Snippet || item.snippet || "",
              engine: engine.id
            });
          });
        }
        break;
      case "marginalia":
        if (data.results && Array.isArray(data.results)) {
          data.results.forEach((item) => {
            results.push({
              title: item.title || "Untitled",
              url: item.url,
              content: item.description || "",
              engine: engine.id
            });
          });
        }
        break;
      case "wikipedia":
      case "wikidata":
      case "wikinews":
      case "wiktionary":
      case "wikibooks":
      case "wikivoyage":
        if (data.query && data.query.search) {
          const wikiBaseUrls = {
            wikipedia: "https://en.wikipedia.org/wiki/",
            wikidata: "https://www.wikidata.org/wiki/",
            wikinews: "https://en.wikinews.org/wiki/",
            wiktionary: "https://en.wiktionary.org/wiki/",
            wikibooks: "https://en.wikibooks.org/wiki/",
            wikivoyage: "https://en.wikivoyage.org/wiki/"
          };
          const baseUrl = wikiBaseUrls[engine.id] || "https://en.wikipedia.org/wiki/";
          data.query.search.forEach((item) => {
            results.push({
              title: item.title,
              url: `${baseUrl}${encodeURIComponent(item.title.replace(/ /g, "_"))}`,
              content: item.snippet?.replace(/<[^>]*>/g, "") || "",
              engine: engine.id
            });
          });
        }
        break;
      case "semanticscholar":
        if (data.data) {
          data.data.forEach((item) => {
            results.push({
              title: item.title,
              url: item.url || `https://www.semanticscholar.org/paper/${item.paperId}`,
              content: item.abstract || `${item.year || ""} - ${item.authors?.map((a) => a.name).join(", ") || ""}`,
              engine: engine.id
            });
          });
        }
        break;
      case "crossref":
        if (data.message && data.message.items) {
          data.message.items.forEach((item) => {
            results.push({
              title: item.title?.[0] || "Untitled",
              url: item.URL || `https://doi.org/${item.DOI}`,
              content: `${item.author?.map((a) => a.family).join(", ") || ""} - ${item["container-title"]?.[0] || ""}`,
              engine: engine.id
            });
          });
        }
        break;
      case "doaj":
        if (data.results) {
          data.results.forEach((item) => {
            const bibjson = item.bibjson || {};
            results.push({
              title: bibjson.title || "Untitled",
              url: bibjson.link?.[0]?.url || `https://doaj.org/article/${item.id}`,
              content: bibjson.abstract || `${bibjson.journal?.title || ""}`,
              engine: engine.id
            });
          });
        }
        break;
      case "openalex":
        if (data.results) {
          data.results.forEach((item) => {
            results.push({
              title: item.title || "Untitled",
              url: item.doi ? `https://doi.org/${item.doi.replace("https://doi.org/", "")}` : item.id,
              content: `${item.authorships?.slice(0, 3).map((a) => a.author?.display_name).join(", ") || ""} (${item.publication_year || ""})`,
              engine: engine.id
            });
          });
        }
        break;
      case "github":
        if (data.items) {
          data.items.forEach((item) => {
            results.push({
              title: item.full_name,
              url: item.html_url,
              content: item.description || `Stars: ${item.stargazers_count} | ${item.language || "Unknown"}`,
              engine: engine.id
            });
          });
        }
        break;
      case "npm":
        if (data.objects) {
          data.objects.forEach((item) => {
            const pkg = item.package;
            results.push({
              title: pkg.name,
              url: pkg.links?.npm || `https://www.npmjs.com/package/${pkg.name}`,
              content: pkg.description || "",
              engine: engine.id
            });
          });
        }
        break;
      case "crates":
        if (data.crates) {
          data.crates.forEach((item) => {
            results.push({
              title: item.name,
              url: `https://crates.io/crates/${item.name}`,
              content: item.description || `Downloads: ${item.downloads}`,
              engine: engine.id
            });
          });
        }
        break;
      case "packagist":
        if (data.results) {
          data.results.forEach((item) => {
            results.push({
              title: item.name,
              url: item.url || `https://packagist.org/packages/${item.name}`,
              content: item.description || "",
              engine: engine.id
            });
          });
        }
        break;
      case "stackoverflow":
        if (data.items) {
          data.items.forEach((item) => {
            results.push({
              title: item.title,
              url: item.link,
              content: `Score: ${item.score} | Answers: ${item.answer_count} | Tags: ${item.tags?.join(", ") || ""}`,
              engine: engine.id
            });
          });
        }
        break;
      case "reddit":
        if (data.data && data.data.children) {
          data.data.children.forEach((item) => {
            const post = item.data;
            results.push({
              title: post.title,
              url: `https://reddit.com${post.permalink}`,
              content: `r/${post.subreddit} | Score: ${post.score} | ${post.num_comments} comments`,
              engine: engine.id
            });
          });
        }
        break;
      case "hackernews":
        if (data.hits) {
          data.hits.forEach((item) => {
            results.push({
              title: item.title || item.story_title || "Untitled",
              url: item.url || `https://news.ycombinator.com/item?id=${item.objectID}`,
              content: `Points: ${item.points || 0} | Comments: ${item.num_comments || 0}`,
              engine: engine.id
            });
          });
        }
        break;
      case "internetarchive":
        if (data.response && data.response.docs) {
          data.response.docs.forEach((item) => {
            results.push({
              title: item.title || "Untitled",
              url: `https://archive.org/details/${item.identifier}`,
              content: item.description?.[0] || `${item.mediatype} - ${item.year || ""}`,
              engine: engine.id
            });
          });
        }
        break;
      case "openlibrary":
        if (data.docs) {
          data.docs.forEach((item) => {
            results.push({
              title: item.title,
              url: `https://openlibrary.org${item.key}`,
              content: `${item.author_name?.join(", ") || "Unknown author"} (${item.first_publish_year || ""})`,
              engine: engine.id
            });
          });
        }
        break;
      case "gutenberg":
        if (data.results) {
          data.results.forEach((item) => {
            results.push({
              title: item.title,
              url: `https://www.gutenberg.org/ebooks/${item.id}`,
              content: `${item.authors?.map((a) => a.name).join(", ") || "Unknown"} | Downloads: ${item.download_count}`,
              engine: engine.id
            });
          });
        }
        break;
      case "openstreetmap":
        if (Array.isArray(data)) {
          data.forEach((item) => {
            results.push({
              title: item.display_name?.split(",")[0] || "Location",
              url: `https://www.openstreetmap.org/${item.osm_type}/${item.osm_id}`,
              content: item.display_name || "",
              engine: engine.id
            });
          });
        }
        break;
      case "datagov":
        if (data.result && data.result.results) {
          data.result.results.forEach((item) => {
            results.push({
              title: item.title || item.name,
              url: `https://catalog.data.gov/dataset/${item.name}`,
              content: item.notes || item.organization?.title || "",
              engine: engine.id
            });
          });
        }
        break;
      case "pubmed":
        if (data.esearchresult && data.esearchresult.idlist) {
          data.esearchresult.idlist.forEach((id) => {
            results.push({
              title: `PubMed Article ${id}`,
              url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
              content: "Click to view article details on PubMed",
              engine: engine.id
            });
          });
        }
        break;
      case "gitlab":
        if (Array.isArray(data)) {
          data.forEach((item) => {
            results.push({
              title: item.name_with_namespace || item.name,
              url: item.web_url,
              content: item.description || `Stars: ${item.star_count || 0}`,
              engine: engine.id
            });
          });
        }
        break;
      case "codeberg":
        if (Array.isArray(data.data)) {
          data.data.forEach((item) => {
            results.push({
              title: item.full_name,
              url: item.html_url,
              content: item.description || `Stars: ${item.stars_count || 0} | ${item.language || ""}`,
              engine: engine.id
            });
          });
        }
        break;
      case "rubygems":
        if (Array.isArray(data)) {
          data.forEach((item) => {
            results.push({
              title: item.name,
              url: item.project_uri || item.homepage_uri || `https://rubygems.org/gems/${item.name}`,
              content: item.info || `Downloads: ${item.downloads || 0}`,
              engine: engine.id
            });
          });
        }
        break;
      case "nuget":
        if (Array.isArray(data.data)) {
          data.data.forEach((item) => {
            results.push({
              title: item.id,
              url: item.projectUrl || `https://www.nuget.org/packages/${item.id}`,
              content: item.description || `Version: ${item.version || ""}`,
              engine: engine.id
            });
          });
        }
        break;
      case "europepmc":
        if (data.resultList && Array.isArray(data.resultList.result)) {
          data.resultList.result.forEach((item) => {
            results.push({
              title: item.title || "Untitled",
              url: item.doi ? `https://doi.org/${item.doi}` : `https://europepmc.org/article/${item.source}/${item.id}`,
              content: `${item.authorString || ""}${item.pubYear ? ` (${item.pubYear})` : ""}`.trim(),
              engine: engine.id
            });
          });
        }
        break;
      case "datacite":
        if (Array.isArray(data.data)) {
          data.data.forEach((item) => {
            const attr = item.attributes || {};
            results.push({
              title: attr.titles?.[0]?.title || "Untitled",
              url: attr.url || (attr.doi ? `https://doi.org/${attr.doi}` : `https://commons.datacite.org/doi.org/${item.id}`),
              content: attr.descriptions?.[0]?.description || `${attr.publisher || ""} ${attr.publicationYear || ""}`.trim(),
              engine: engine.id
            });
          });
        }
        break;
      case "lemmy":
        if (Array.isArray(data.posts)) {
          data.posts.forEach((item) => {
            const post = item.post || {};
            results.push({
              title: post.name || "Untitled",
              url: post.url || post.ap_id,
              content: (post.body || "").replace(/\s+/g, " ").trim().slice(0, 200) || `Community: ${item.community?.name || ""}`,
              engine: engine.id
            });
          });
        }
        break;
      case "photon":
        if (Array.isArray(data.features)) {
          const osmTypes = { N: "node", W: "way", R: "relation" };
          data.features.forEach((item) => {
            const p = item.properties || {};
            const parts = [p.name, p.street, p.city, p.state, p.country].filter(Boolean);
            results.push({
              title: p.name || parts[0] || "Location",
              url: p.osm_id ? `https://www.openstreetmap.org/${osmTypes[p.osm_type] || "node"}/${p.osm_id}` : "https://www.openstreetmap.org/",
              content: parts.join(", "),
              engine: engine.id
            });
          });
        }
        break;
      case "ddg_instant":
        if (data.AbstractText && data.AbstractURL) {
          results.push({
            title: data.Heading || "Instant Answer",
            url: data.AbstractURL,
            content: data.AbstractText,
            engine: engine.id
          });
        }
        if (Array.isArray(data.RelatedTopics)) {
          data.RelatedTopics.forEach((topic) => {
            if (topic && topic.FirstURL && topic.Text) {
              results.push({
                title: topic.Text.split(" - ")[0] || topic.Text,
                url: topic.FirstURL,
                content: topic.Text,
                engine: engine.id
              });
            }
          });
        }
        break;
      case "redtube":
        if (Array.isArray(data.videos)) {
          data.videos.forEach((entry) => {
            const v = entry.video || entry;
            results.push({
              title: v.title || "Untitled",
              url: v.url,
              content: `${v.duration || ""} | ${v.views || 0} views`,
              engine: engine.id
            });
          });
        }
        break;
    }
  } catch (error) {
    console.error(`Error parsing ${engine.id} response:`, error);
  }
  return results;
}
__name(parseJSONResponse, "parseJSONResponse");
function parseHTMLResponse(engine, html) {
  const results = [];
  try {
    switch (engine.id) {
      case "duckduckgo": {
        const regex = /<a[^>]*class="result__a"[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>[\s\S]*?<a[^>]*class="result__snippet"[^>]*>([^<]*(?:<[^>]*>[^<]*)*)<\/a>/gi;
        let match;
        while ((match = regex.exec(html)) !== null && results.length < 15) {
          let url = match[1];
          if (url.includes("uddg=")) {
            const uddgMatch = url.match(/uddg=([^&]+)/);
            if (uddgMatch) url = decodeURIComponent(uddgMatch[1]);
          }
          results.push({
            title: decodeHTMLEntities(match[2].trim()),
            url,
            content: decodeHTMLEntities(match[3].replace(/<[^>]*>/g, "").trim()),
            engine: engine.id
          });
        }
        if (results.length === 0) {
          const simpleRegex = /<a[^>]*class="result__a"[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/gi;
          while ((match = simpleRegex.exec(html)) !== null && results.length < 15) {
            let url = match[1];
            if (url.includes("uddg=")) {
              const uddgMatch = url.match(/uddg=([^&]+)/);
              if (uddgMatch) url = decodeURIComponent(uddgMatch[1]);
            }
            results.push({
              title: decodeHTMLEntities(match[2].trim()),
              url,
              content: "",
              engine: engine.id
            });
          }
        }
        break;
      }
      case "xvideos": {
        const patterns = [
          /<a[^>]*href="(\/video[^"]+)"[^>]*title="([^"]+)"/gi,
          /<div[^>]*class="[^"]*thumb[^"]*"[^>]*>[\s\S]*?<a[^>]*href="(\/video[^"]+)"[^>]*>[\s\S]*?<p[^>]*class="[^"]*title[^"]*"[^>]*>([^<]+)</gi,
          /data-href="(\/video[^"]+)"[^>]*data-title="([^"]+)"/gi
        ];
        const seen = /* @__PURE__ */ new Set();
        for (const regex of patterns) {
          let match;
          while ((match = regex.exec(html)) !== null && results.length < 25) {
            const url = `https://www.xvideos.com${match[1]}`;
            if (!seen.has(url)) {
              seen.add(url);
              results.push({
                title: decodeHTMLEntities(match[2].trim()),
                url,
                content: "Video from XVideos",
                engine: engine.id
              });
            }
          }
        }
        break;
      }
      case "fuq": {
        const patterns = [
          /<a[^>]*href="(\/[^"]*\.html)"[^>]*title="([^"]+)"[^>]*>/gi,
          /<a[^>]*href="([^"]+)"[^>]*>[\s\S]*?<span[^>]*>([^<]+)<\/span>/gi
        ];
        const seen = /* @__PURE__ */ new Set();
        for (const regex of patterns) {
          let match;
          while ((match = regex.exec(html)) !== null && results.length < 25) {
            const href = match[1];
            const title = match[2];
            if (href && title && title.length > 5 && !href.includes("javascript") && !seen.has(href)) {
              seen.add(href);
              const url = href.startsWith("http") ? href : `https://www.fuq.com${href}`;
              results.push({
                title: decodeHTMLEntities(title.trim()),
                url,
                content: "Video from Fuq",
                engine: engine.id
              });
            }
          }
        }
        break;
      }
      case "oppai": {
        const patterns = [
          /<a[^>]*href="([^"]+)"[^>]*>[\s\S]*?<h5[^>]*>([^<]+)<\/h5>/gi,
          /<article[^>]*>[\s\S]*?<a[^>]*href="([^"]+)"[^>]*>[\s\S]*?<(?:h[1-6]|span|div)[^>]*class="[^"]*title[^"]*"[^>]*>([^<]+)</gi,
          /<div[^>]*class="[^"]*card[^"]*"[^>]*>[\s\S]*?<a[^>]*href="([^"]+)"[^>]*>[\s\S]*?>([^<]{10,})</gi
        ];
        const seen = /* @__PURE__ */ new Set();
        for (const regex of patterns) {
          let match;
          while ((match = regex.exec(html)) !== null && results.length < 25) {
            const href = match[1];
            if (href && !href.includes("javascript") && !seen.has(href)) {
              seen.add(href);
              const url = href.startsWith("http") ? href : `https://oppai.stream${href}`;
              results.push({
                title: decodeHTMLEntities(match[2].trim()),
                url,
                content: "Video from Oppai Stream",
                engine: engine.id
              });
            }
          }
        }
        break;
      }
      case "motherless": {
        const re = /<a href="(https:\/\/motherless\.com\/[0-9A-F]+)" title="([^"]+)" class="caption title/gi;
        const seen = /* @__PURE__ */ new Set();
        let match;
        while ((match = re.exec(html)) !== null && results.length < 25) {
          const url = match[1];
          if (seen.has(url)) continue;
          seen.add(url);
          results.push({
            title: decodeHTMLEntities(match[2].trim()),
            url,
            content: "Video from Motherless",
            engine: engine.id
          });
        }
        break;
      }
      case "thisvid": {
        const re = /<a href="(https:\/\/thisvid\.com\/videos\/[^"]+)"[^>]*title="([^"]+)"/gi;
        const seen = /* @__PURE__ */ new Set();
        let match;
        while ((match = re.exec(html)) !== null && results.length < 25) {
          const url = match[1];
          if (seen.has(url)) continue;
          seen.add(url);
          results.push({
            title: decodeHTMLEntities(match[2].trim()),
            url,
            content: "Video from ThisVid",
            engine: engine.id
          });
        }
        break;
      }
      case "xgroovy": {
        const re = /<a href="(https:\/\/xgroovy\.com\/videos\/\d+\/[^"]+)"\s+class="popito">[\s\S]*?<img[^>]+alt="([^"]+)"/gi;
        const seen = /* @__PURE__ */ new Set();
        let match;
        while ((match = re.exec(html)) !== null && results.length < 25) {
          const url = match[1];
          if (seen.has(url)) continue;
          seen.add(url);
          results.push({
            title: decodeHTMLEntities(match[2].trim()),
            url,
            content: "Video from XGroovy",
            engine: engine.id
          });
        }
        break;
      }
    }
  } catch (error) {
    console.error(`Error parsing HTML from ${engine.id}:`, error);
  }
  return results;
}
__name(parseHTMLResponse, "parseHTMLResponse");
function aggregateResults(engineResults) {
  const allResults = [];
  const errors = [];
  engineResults.forEach((result) => {
    if (result.error) {
      errors.push({ engine: result.engine, error: result.error });
    } else if (result.results) {
      allResults.push(...result.results);
    }
  });
  const seen = /* @__PURE__ */ new Set();
  const deduped = allResults.filter((result) => {
    if (seen.has(result.url)) return false;
    seen.add(result.url);
    return true;
  });
  return {
    query: "",
    results: deduped,
    count: deduped.length,
    engines: engineResults.length,
    errors: errors.length > 0 ? errors : void 0
  };
}
__name(aggregateResults, "aggregateResults");
function handleHealth(corsHeaders) {
  return new Response(
    JSON.stringify({ status: "ok", timestamp: Date.now() }),
    { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
  );
}
__name(handleHealth, "handleHealth");
async function checkRateLimit(request, env, corsHeaders = {}) {
  if (!env.RATE_LIMITER) return null;
  try {
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const id = env.RATE_LIMITER.idFromName(ip);
    const stub = env.RATE_LIMITER.get(id);
    const res = await stub.fetch(`https://rate-limiter/?ip=${encodeURIComponent(ip)}`);
    const data = await res.json();
    if (data.limited) {
      return new Response(
        JSON.stringify({ error: "Rate limit exceeded. Please slow down." }),
        {
          status: 429,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
            "Retry-After": String(data.resetIn || 60)
          }
        }
      );
    }
  } catch (e) {
    console.error("Rate limit check failed (failing open):", e);
  }
  return null;
}
__name(checkRateLimit, "checkRateLimit");
async function handleClearCache(request, env, corsHeaders) {
  try {
    if (env.CLEAR_CACHE_TOKEN) {
      const reqUrl = new URL(request.url);
      const token = reqUrl.searchParams.get("token") || request.headers.get("X-Clear-Cache-Token");
      if (token !== env.CLEAR_CACHE_TOKEN) {
        return new Response(
          JSON.stringify({ success: false, error: "Unauthorized" }),
          { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    }
    if (env.SEARXNG_CACHE) {
      const keys = await env.SEARXNG_CACHE.list({ prefix: "search:" });
      const deletePromises = keys.keys.map((key) => env.SEARXNG_CACHE.delete(key.name));
      await Promise.all(deletePromises);
      const location = safeRedirect(request.headers.get("Referer"), request.url);
      return new Response(null, {
        status: 302,
        headers: { ...corsHeaders, "Location": location }
      });
    }
    return new Response(
      JSON.stringify({ success: false, error: "Cache not available" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
}
__name(handleClearCache, "handleClearCache");
function handleEngines(corsHeaders) {
  const engineList = Object.entries(ENGINES).map(([id, engine]) => ({
    id,
    name: engine.name,
    category: engine.category,
    enabled: engine.enabled
  }));
  return new Response(
    JSON.stringify({ engines: engineList }),
    { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
  );
}
__name(handleEngines, "handleEngines");
function escapeHTML(str) {
  if (!str) return "";
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
__name(escapeHTML, "escapeHTML");
function isHttpUrl(url) {
  if (typeof url !== "string") return false;
  return /^https?:\/\//i.test(url.trim());
}
__name(isHttpUrl, "isHttpUrl");
function sanitizeUrl(url) {
  return isHttpUrl(url) ? url.trim() : "";
}
__name(sanitizeUrl, "sanitizeUrl");
function safeRedirect(referer, requestUrl) {
  if (!referer) return "/";
  try {
    const ref = new URL(referer);
    const base = new URL(requestUrl);
    if (ref.origin === base.origin) {
      return ref.pathname + ref.search || "/";
    }
  } catch (e) {
  }
  return "/";
}
__name(safeRedirect, "safeRedirect");
function selectEngines(engines, category) {
  return Object.entries(engines).filter(([_, engine]) => {
    if (!engine.enabled) return false;
    if (engine.category === "adult") return category === "adult";
    return category === "all" || engine.category === category;
  }).map(([id, engine]) => ({ id, ...engine }));
}
__name(selectEngines, "selectEngines");
function decodeHTMLEntities(str) {
  if (!str) return "";
  return str.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&#39;/g, "'").replace(/&apos;/g, "'");
}
__name(decodeHTMLEntities, "decodeHTMLEntities");
function stripHTML(html) {
  return html.replace(/<[^>]*>/g, "").replace(/&[^;]+;/g, " ").trim();
}
__name(stripHTML, "stripHTML");
var RateLimiter = class {
  static {
    __name(this, "RateLimiter");
  }
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }
  async fetch(request) {
    const url = new URL(request.url);
    const ip = url.searchParams.get("ip") || "unknown";
    const now = Date.now();
    const windowMs = 6e4;
    const maxRequests = 100;
    let data = await this.state.storage.get("rateLimit") || { requests: [], windowStart: now };
    data.requests = data.requests.filter((timestamp) => now - timestamp < windowMs);
    if (data.requests.length >= maxRequests) {
      return new Response(JSON.stringify({
        limited: true,
        remaining: 0,
        resetIn: Math.ceil((data.requests[0] + windowMs - now) / 1e3)
      }), {
        status: 429,
        headers: { "Content-Type": "application/json" }
      });
    }
    data.requests.push(now);
    await this.state.storage.put("rateLimit", data);
    return new Response(JSON.stringify({
      limited: false,
      remaining: maxRequests - data.requests.length,
      total: maxRequests
    }), {
      headers: { "Content-Type": "application/json" }
    });
  }
};
export {
  RateLimiter,
  worker_default as default,
  isHttpUrl,
  safeRedirect,
  sanitizeUrl,
  selectEngines
};
//# sourceMappingURL=worker.js.map