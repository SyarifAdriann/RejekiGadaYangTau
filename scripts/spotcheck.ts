export function pickSpotcheck() {
  console.log('[spotcheck:pick] Kerangka spotcheck pick siap.');
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('spotcheck.ts')) {
  pickSpotcheck();
}
