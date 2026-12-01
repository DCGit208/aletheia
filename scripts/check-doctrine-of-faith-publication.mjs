import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const companion = readFileSync(new URL("src/lib/content/companion-faith.ts", root), "utf8");
const index = readFileSync(new URL("src/lib/data/protected-content-index.ts", root), "utf8");
const catalog = readFileSync(new URL("src/lib/data/catalog.ts", root), "utf8");

const ids = [...companion.matchAll(/id:\s*"(ch-faith-\d+)"/g)].map((match) => match[1]);
const titles = [...companion.matchAll(/title:\s*"(Faith as [^"]+)"/g)].map((match) => match[1]);
assert.deepEqual(ids, ["ch-faith-1", "ch-faith-2"], "Part I reader must contain only its two current chapters.");
assert.deepEqual(titles, ["Faith as Hypostasis", "Faith as Pistis"], "Part I chapter titles must match the current structure.");
assert.match(companion, /the substantial quality, nature, of a person or thing/i);
assert.match(companion, /Credence → Acceptance → Acceptable State → Nature/);
assert.match(companion, /Faith essentially defines our state as children of God/);
assert.match(companion, /Galatians 4:5–7/);
assert.match(companion, /Romans 8:15/);
assert.match(companion, /Ephesians 1:5/);
assert.match(companion, /Romans 3:23–24/);
for (const id of ids) assert.ok(index.includes('"id":"' + id + '"'), "Reader index is missing " + id + ".");
for (const title of titles) assert.ok(index.includes(JSON.stringify(title)), "Reader index title mismatch: " + title);

const bookStart = catalog.indexOf('id: "book-doctrine-of-faith"');
assert.notEqual(bookStart, -1, "Book I catalog entry must exist.");
const bookEnd = catalog.indexOf("\n    },", bookStart);
const book = catalog.slice(bookStart, bookEnd);
assert.match(book, /status:\s*"published"/);
assert.match(book, /accessLevel:\s*"entitled"/);
assert.match(book, /previewChapterIds:\s*\["ch-faith-1"\]/);
assert.match(book, /chapterCount:\s*2/);

console.log("Doctrine of Faith publication integrity passed: current Part I chapters 1–2, matching reader index, entitled access, Chapter 1 preview.");
