import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');

test('the built page contains recruiter-facing content before JavaScript runs', () => {
  assert.match(html, /Building software/);
  assert.match(html, /Engineering AI/);
  for (const name of ['CareCall AI', 'Twinly for Windows', 'IncidentPilot', 'SQE.io', 'Re Protocol', 'Closet Mate', 'Venturly']) assert.ok(html.includes(name), name);
  for (const id of ['home', 'impact', 'work', 'experience', 'lab', 'notes', 'about', 'contact']) assert.ok(html.includes('id="' + id + '"'), id);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
});

test('public case study links and development status survive the production build', () => {
  assert.match(html, /href="https:\/\/www\.twinly\.tech\/"/);
  assert.match(html, /href="https:\/\/github\.com\/OjasMishra32\/WindowsTwinly"/);
  assert.match(html, /href="https:\/\/youtu\.be\/QhTO2faiuPQ"/);
  assert.match(html, /IN DEVELOPMENT/);
  assert.match(html, /Results and a public demo are not available yet/);
  assert.doesNotMatch(html, /href="tel:/);
});

test('download, fonts, and all gallery photographs are shipped', async () => {
  for (const file of ['Labhesh-Mahajan-Resume.pdf', 'fonts/inter-latin.woff2', 'fonts/space-grotesk-latin.woff2', 'fonts/ibm-plex-mono-latin.woff2', 'images/labhesh.webp', 'images/red-hat.webp', ...[1, 2, 3, 4].map(n => 'images/event-' + n + '.webp')]) await access(new URL('../dist/' + file, import.meta.url));
  const pdf = await readFile(new URL('../dist/Labhesh-Mahajan-Resume.pdf', import.meta.url));
  assert.equal(pdf.subarray(0, 4).toString(), '%PDF');
});

test('every initial in-page navigation target resolves', () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(match[1]), 'Missing anchor: ' + match[1]);
  const structured = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.equal(JSON.parse(structured[1])['@type'], 'Person');
});
