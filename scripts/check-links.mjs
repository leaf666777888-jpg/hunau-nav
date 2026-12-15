import { sites } from "../assets/data.js";

const CONCURRENCY = 8;
const TIMEOUT_MS = 25000;
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36";

async function checkSite(site) {
  try {
    const response = await fetch(site.url, {
      method: "GET",
      redirect: "follow",
      headers: {
        "User-Agent": UA,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    await response.body?.cancel().catch(() => {});
    return { site, ok: response.ok, status: String(response.status) };
  } catch (error) {
    const detail =
      error?.name === "TimeoutError"
        ? "TIMEOUT"
        : error?.cause?.code ?? error?.cause?.name ?? error?.name ?? "ERROR";
    return { site, ok: false, status: detail };
  }
}

const results = new Array(sites.length);
let next = 0;

async function worker() {
  while (next < sites.length) {
    const index = next;
    next += 1;
    results[index] = await checkSite(sites[index]);
  }
}

await Promise.all(
  Array.from({ length: Math.min(CONCURRENCY, sites.length) }, () => worker()),
);

let failures = 0;
for (const result of results) {
  if (!result.ok) failures += 1;
  console.log(`${result.ok ? "OK " : "ERR"}  ${result.status}  ${result.site.id}  ${result.site.url}`);
}

console.log(`TOTAL ${sites.length} OK ${sites.length - failures} FAIL ${failures}`);
if (failures > 0) process.exitCode = 1;
