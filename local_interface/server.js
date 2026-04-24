const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const port = Number(process.env.PORT || 4173);
const cache = new Map();
const visibleRoots = [
  "Product Management 2.0 - Codex",
  "PROJECTS",
  "PROCESS"
];
const visibleRootFiles = [
  "CHANGELOG.md",
  "ROOT_LEVEL_INSTRUCTIONS_FOR_CODEX.md",
  "TODO_LIST.md"
];

function send(res, status, headers, body) {
  res.writeHead(status, headers);
  res.end(body);
}

function getCached(key, maxAgeMs) {
  const cached = cache.get(key);
  if (!cached || Date.now() - cached.time > maxAgeMs) return null;
  return cached.value;
}

function setCached(key, value) {
  cache.set(key, { time: Date.now(), value });
  return value;
}

function normalizeSymbol(symbol) {
  return String(symbol || "").trim().toUpperCase().replace(/\./g, "/");
}

function serveFile(res, filePath, contentType) {
  fs.readFile(filePath, (error, content) => {
    if (error) {
      send(res, 404, { "content-type": "text/plain; charset=utf-8" }, "Not found");
      return;
    }
    send(res, 200, { "content-type": contentType, "cache-control": "no-store" }, content);
  });
}

function isMarkdown(filePath) {
  return filePath.toLowerCase().endsWith(".md");
}

function toPosixPath(filePath) {
  return filePath.split(path.sep).join("/");
}

function walkMarkdownFiles(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  entries.forEach(entry => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkMarkdownFiles(fullPath, base));
      return;
    }
    if (entry.isFile() && isMarkdown(entry.name)) {
      const relative = toPosixPath(path.relative(root, fullPath));
      const content = fs.readFileSync(fullPath, "utf8");
      const stat = fs.statSync(fullPath);
      files.push({
        path: relative,
        name: entry.name,
        section: toPosixPath(path.relative(base, path.dirname(fullPath))) || ".",
        preview: content.slice(0, 120000),
        size: stat.size,
        modifiedAt: stat.mtime.toISOString()
      });
    }
  });

  return files;
}

function listLocalMarkdownFiles() {
  const files = visibleRoots.flatMap(folder => walkMarkdownFiles(path.join(root, folder)));
  visibleRootFiles.forEach(file => {
    const fullPath = path.join(root, file);
    if (fs.existsSync(fullPath)) {
      const content = fs.readFileSync(fullPath, "utf8");
      const stat = fs.statSync(fullPath);
      files.unshift({
        path: file,
        name: file,
        section: ".",
        preview: content.slice(0, 120000),
        size: stat.size,
        modifiedAt: stat.mtime.toISOString()
      });
    }
  });
  return files.sort((a, b) => a.path.localeCompare(b.path));
}

function safeMarkdownPath(relativePath) {
  const normalized = path.normalize(String(relativePath || ""));
  const fullPath = path.resolve(root, normalized);
  if (!fullPath.startsWith(`${root}${path.sep}`) && fullPath !== root) return null;
  if (!isMarkdown(fullPath)) return null;
  const relative = toPosixPath(path.relative(root, fullPath));
  const allowed = visibleRootFiles.includes(relative)
    || visibleRoots.some(folder => relative === folder || relative.startsWith(`${folder}/`));
  return allowed ? fullPath : null;
}

function fetchNasdaq(targetPath) {
  const options = {
    hostname: "api.nasdaq.com",
    path: targetPath,
    method: "GET",
    headers: {
      "accept": "application/json",
      "user-agent": "Mozilla/5.0",
      "origin": "https://www.nasdaq.com",
      "referer": "https://www.nasdaq.com/"
    }
  };

  return new Promise((resolve, reject) => {
    const request = https.request(options, upstream => {
      let body = "";
      upstream.setEncoding("utf8");
      upstream.on("data", chunk => {
        body += chunk;
      });
      upstream.on("end", () => {
        if ((upstream.statusCode || 500) >= 400) {
          reject(new Error(`Nasdaq returned ${upstream.statusCode}`));
          return;
        }
        try {
          resolve(JSON.parse(body));
        } catch (error) {
          reject(error);
        }
      });
    });

    request.on("error", reject);
    request.end();
  });
}

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { "user-agent": "Mozilla/5.0" } }, response => {
      let body = "";
      response.setEncoding("utf8");
      response.on("data", chunk => {
        body += chunk;
      });
      response.on("end", () => {
        if ((response.statusCode || 500) >= 400) {
          reject(new Error(`${url} returned ${response.statusCode}`));
          return;
        }
        resolve(body);
      });
    }).on("error", reject);
  });
}

function stripHtml(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, "")
    .replace(/&#160;|&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .trim();
}

function parseMoney(value) {
  return Number(String(value || "").replace(/[$,% ,]/g, ""));
}

function parseDate(value) {
  const [month, day, year] = value.split("/").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function cleanCompanyName(name) {
  return String(name || "")
    .replace(/\s+(Common Stock|Class [A-Z] Common Stock|Ordinary Shares|Common Shares).*$/i, "")
    .replace(/\s+Inc\.$/i, " Inc.")
    .trim();
}

async function getSp500Constituents() {
  const cached = getCached("constituents:sp500", 24 * 60 * 60 * 1000);
  if (cached) return cached;

  const html = await fetchUrl("https://en.wikipedia.org/wiki/List_of_S%26P_500_companies");
  const start = html.indexOf('id="constituents"');
  const end = html.indexOf("</table>", start);
  const table = html.slice(start, end);
  const map = new Map();

  for (const row of table.matchAll(/<tr[\s\S]*?<\/tr>/g)) {
    const cells = [...row[0].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(match => stripHtml(match[1]));
    if (cells.length >= 2) map.set(normalizeSymbol(cells[0]), cleanCompanyName(cells[1]));
  }

  return setCached("constituents:sp500", map);
}

async function getDowConstituents() {
  const cached = getCached("constituents:dow30", 24 * 60 * 60 * 1000);
  if (cached) return cached;

  const html = await fetchUrl("https://en.wikipedia.org/wiki/Dow_Jones_Industrial_Average");
  const start = html.indexOf("DJIA component companies");
  const end = html.indexOf("</table>", start);
  const table = html.slice(start, end);
  const map = new Map();

  for (const row of table.matchAll(/<tr[\s\S]*?<\/tr>/g)) {
    const cells = [...row[0].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(match => stripHtml(match[1]));
    if (cells.length >= 2) map.set(normalizeSymbol(cells[1]), "");
  }

  return setCached("constituents:dow30", map);
}

async function getNasdaq100Constituents() {
  const cached = getCached("constituents:nasdaq100", 30 * 60 * 1000);
  if (cached) return cached;

  const data = await fetchNasdaq("/api/quote/list-type/nasdaq100");
  const rows = data?.data?.data?.rows || [];
  const map = new Map();
  rows.forEach(row => map.set(normalizeSymbol(row.symbol), cleanCompanyName(row.companyName)));

  return setCached("constituents:nasdaq100", map);
}

async function getConstituents(index) {
  if (index === "sp500") return getSp500Constituents();
  if (index === "nasdaq100") return getNasdaq100Constituents();
  if (index === "dow30") return getDowConstituents();
  throw new Error("Unknown index");
}

async function getScreenerRows() {
  const cached = getCached("screener:stocks", 2 * 60 * 1000);
  if (cached) return cached;

  const data = await fetchNasdaq("/api/screener/stocks?tableonly=true&limit=10000");
  const rows = data?.data?.table?.rows || [];
  const normalized = rows.map(row => ({
    symbol: normalizeSymbol(row.symbol),
    company: cleanCompanyName(row.name),
    price: parseMoney(row.lastsale),
    today: parseMoney(row.pctchange)
  })).filter(row => row.symbol && Number.isFinite(row.today));

  return setCached("screener:stocks", normalized);
}

function findOnOrBefore(rows, target) {
  let chosen = rows[0];
  for (const row of rows) {
    if (row.dateObj <= target) chosen = row;
    if (row.dateObj > target) break;
  }
  return chosen;
}

function returnSince(latest, base) {
  if (!latest || !base || !base.close) return 0;
  return ((latest.close / base.close) - 1) * 100;
}

function todayString(offsetDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
}

function isLikelyTicker(query) {
  return /^[A-Z.]{1,6}$/.test(query.trim());
}

async function resolveSearch(query) {
  const trimmed = query.trim();
  const data = await fetchNasdaq(`/api/autocomplete/slookup/10?search=${encodeURIComponent(trimmed)}`);
  const matches = (data.data || []).filter(item => item.asset === "STOCKS");
  const exact = isLikelyTicker(trimmed) ? matches.find(item => item.symbol.toUpperCase() === trimmed.toUpperCase()) : null;
  const preferred = exact || matches.find(item => /NASDAQ|NYSE|AMEX/i.test(`${item.exchange} ${item.mrktCategory}`)) || matches[0];
  if (isLikelyTicker(trimmed) && !preferred) {
    return { symbol: trimmed.toUpperCase(), name: trimmed.toUpperCase() };
  }
  if (!preferred) throw new Error("No stock match found");
  return { symbol: preferred.symbol, name: preferred.name };
}

async function buildStock(symbol, fallbackName) {
  const toDate = todayString(1);
  const fromDate = todayString(-390);
  const data = await fetchNasdaq(`/api/quote/${encodeURIComponent(symbol)}/historical?assetclass=stocks&fromdate=${fromDate}&todate=${toDate}&limit=9999`);
  const rows = (data?.data?.tradesTable?.rows || [])
    .map(row => ({
      date: row.date,
      dateObj: parseDate(row.date),
      close: parseMoney(row.close),
      high: parseMoney(row.high),
      low: parseMoney(row.low)
    }))
    .filter(row => Number.isFinite(row.close) && Number.isFinite(row.dateObj.getTime()))
    .sort((a, b) => a.dateObj - b.dateObj);

  if (rows.length < 4) throw new Error("Not enough historical data");

  const latest = rows[rows.length - 1];
  const previous = rows[rows.length - 2];
  const threeBack = rows[Math.max(0, rows.length - 4)];
  const last200 = rows.slice(-200);
  const ma200 = last200.reduce((sum, row) => sum + row.close, 0) / last200.length;
  const cutoff52 = new Date(latest.dateObj);
  cutoff52.setUTCFullYear(cutoff52.getUTCFullYear() - 1);
  const rows52 = rows.filter(row => row.dateObj >= cutoff52 && row.dateObj <= latest.dateObj);
  const windowReturn = days => {
    const target = new Date(latest.dateObj);
    target.setUTCDate(target.getUTCDate() - days);
    return returnSince(latest, findOnOrBefore(rows, target));
  };

  return {
    ticker: symbol.toUpperCase(),
    company: cleanCompanyName(fallbackName || symbol),
    price: latest.close,
    ma200,
    today: returnSince(latest, previous),
    threeDay: returnSince(latest, threeBack),
    week: windowReturn(7),
    month: windowReturn(30),
    quarter: windowReturn(91),
    sixMonth: windowReturn(182),
    low52: Math.min(...rows52.map(row => row.low)),
    high52: Math.max(...rows52.map(row => row.high))
  };
}

async function buildTopMovers(index) {
  const cached = getCached(`movers:${index}`, 2 * 60 * 1000);
  if (cached) return cached;

  const constituents = await getConstituents(index);
  const screenerRows = await getScreenerRows();
  const candidates = screenerRows
    .filter(row => constituents.has(row.symbol))
    .map(row => ({
      ...row,
      company: constituents.get(row.symbol) || row.company
    }))
    .sort((a, b) => Math.abs(b.today) - Math.abs(a.today))
    .slice(0, 25);

  const stocks = await Promise.all(candidates.map(candidate => buildStock(candidate.symbol, candidate.company)));
  return setCached(`movers:${index}`, stocks.sort((a, b) => Math.abs(b.today) - Math.abs(a.today)));
}

function proxyNasdaq(req, res) {
  const targetPath = req.url.replace(/^\/nasdaq/, "/api");
  const options = {
    hostname: "api.nasdaq.com",
    path: targetPath,
    method: "GET",
    headers: {
      "accept": "application/json",
      "user-agent": "Mozilla/5.0",
      "origin": "https://www.nasdaq.com",
      "referer": "https://www.nasdaq.com/"
    }
  };

  const proxy = https.request(options, upstream => {
    let body = "";
    upstream.setEncoding("utf8");
    upstream.on("data", chunk => {
      body += chunk;
    });
    upstream.on("end", () => {
      send(res, upstream.statusCode || 502, { "content-type": "application/json; charset=utf-8" }, body);
    });
  });

  proxy.on("error", error => {
    send(res, 502, { "content-type": "application/json; charset=utf-8" }, JSON.stringify({ error: error.message }));
  });
  proxy.end();
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/api/files") {
    try {
      send(res, 200, { "content-type": "application/json; charset=utf-8" }, JSON.stringify({ files: listLocalMarkdownFiles() }));
    } catch (error) {
      send(res, 500, { "content-type": "application/json; charset=utf-8" }, JSON.stringify({ error: error.message }));
    }
    return;
  }

  if (url.pathname === "/api/file") {
    const requested = url.searchParams.get("path") || "";
    const filePath = safeMarkdownPath(requested);
    if (!filePath) {
      send(res, 400, { "content-type": "application/json; charset=utf-8" }, JSON.stringify({ error: "Invalid file path" }));
      return;
    }
    fs.readFile(filePath, "utf8", (error, content) => {
      if (error) {
        send(res, 404, { "content-type": "application/json; charset=utf-8" }, JSON.stringify({ error: "File not found" }));
        return;
      }
      send(res, 200, { "content-type": "application/json; charset=utf-8" }, JSON.stringify({ path: toPosixPath(path.relative(root, filePath)), content }));
    });
    return;
  }

  if (url.pathname === "/lookup") {
    const query = url.searchParams.get("query") || "";
    resolveSearch(query)
      .then(match => buildStock(match.symbol, match.name))
      .then(stock => {
        send(res, 200, { "content-type": "application/json; charset=utf-8" }, JSON.stringify({ stock }));
      })
      .catch(error => {
        send(res, 400, { "content-type": "application/json; charset=utf-8" }, JSON.stringify({ error: error.message }));
      });
    return;
  }

  if (url.pathname === "/movers") {
    const index = url.searchParams.get("index") || "sp500";
    buildTopMovers(index)
      .then(stocks => {
        send(res, 200, { "content-type": "application/json; charset=utf-8" }, JSON.stringify({ stocks }));
      })
      .catch(error => {
        send(res, 400, { "content-type": "application/json; charset=utf-8" }, JSON.stringify({ error: error.message }));
      });
    return;
  }

  if (url.pathname.startsWith("/nasdaq/")) {
    proxyNasdaq(req, res);
    return;
  }

  if (url.pathname === "/" || url.pathname === "/index.html") {
    serveFile(res, path.join(root, "index.html"), "text/html; charset=utf-8");
    return;
  }

  if (url.pathname === "/styles.css") {
    serveFile(res, path.join(__dirname, "styles.css"), "text/css; charset=utf-8");
    return;
  }

  send(res, 404, { "content-type": "text/plain; charset=utf-8" }, "Not found");
});

server.listen(port, () => {
  console.log(`PM 2.0 file browser running at http://localhost:${port}`);
});
