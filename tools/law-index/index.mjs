// Turns records.jsonl (from build.py) into a Pagefind search bundle the static
// site can load in the browser, a few small files at a time.
// Usage: node index.mjs <records.jsonl> <output dir>
import * as pagefind from "pagefind";
import fs from "node:fs";
import readline from "node:readline";

const [input, output] = process.argv.slice(2);
const { index, errors } = await pagefind.createIndex({ forceLanguage: "en", maxFragments: 4000 });
if (!index) throw new Error(errors.join("\n"));

const rl = readline.createInterface({ input: fs.createReadStream(input), crlfDelay: Infinity });
let n = 0;
let batch = [];
async function flush() {
  const res = await Promise.all(batch);
  res.forEach((r) => { if (r.errors && r.errors.length) console.error(r.errors.join("\n")); });
  batch = [];
}
for await (const line of rl) {
  if (!line.trim()) continue;
  const r = JSON.parse(line);
  batch.push(index.addCustomRecord({
    url: r.url,
    content: r.title + ". " + r.text,
    language: "en",
    meta: { title: r.title, path: r.path || "" },
    filters: { jurisdiction: [r.jurisdiction], code: [r.code] },
  }));
  n++;
  if (batch.length >= 500) await flush();
  if (n % 20000 === 0) console.log("indexed", n);
}
await flush();
const w = await index.writeFiles({ outputPath: output });
if (w.errors && w.errors.length) throw new Error(w.errors.join("\n"));
console.log("indexed", n, "records into", output);
await pagefind.close();
