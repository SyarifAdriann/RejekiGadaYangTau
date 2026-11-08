export function exportBlind() {
  console.log('[blind:export] Kerangka blind export siap.');
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('export.ts')) {
  exportBlind();
}
