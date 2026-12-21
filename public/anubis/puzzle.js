// Find a SHA-256 digest starting with 00. The page can stop this worker at any time.
async function solve() {
  const seed = crypto.randomUUID();
  const encoder = new TextEncoder();
  for (let attempt = 1; ; attempt++) {
    const input = encoder.encode(seed + ':' + attempt);
    const digest = await crypto.subtle.digest('SHA-256', input);
    if (new Uint8Array(digest)[0] === 0) return attempt;
  }
}

solve().then(
  (attempts) => self.postMessage(attempts),
  () => self.postMessage(null),
);
