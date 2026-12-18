// LibreCounter exposes siteStats without browser CORS. Publish only regional
// totals on a data-only branch so the website never needs a token or proxy.
import {writeFileSync} from 'node:fs';

const response = await fetch('https://librecounter.org/taoranwu.github.io/siteStats?days=30', {
  signal: AbortSignal.timeout(20000)
});
if (!response.ok) throw new Error(`LibreCounter returned ${response.status}`);
const {total, byCountry = {}} = await response.json();
if (!Number.isSafeInteger(total) || total < 0 || !byCountry || typeof byCountry !== 'object') {
  throw new Error('Unexpected LibreCounter response');
}
const countries = Object.fromEntries(Object.entries(byCountry)
  .filter(([code, count]) => /^[A-Z]{2}$/.test(code) && Number.isSafeInteger(count) && count > 0)
  .sort(([a],[b]) => a.localeCompare(b)));
const date = new Date().toISOString().slice(0,10);
writeFileSync(process.argv[2], JSON.stringify({date, total, countries})+'\n');
