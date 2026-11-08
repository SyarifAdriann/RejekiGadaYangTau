export function importBlind() {
  console.log('[blind:import] Kerangka blind import siap.');
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('import.ts')) {
  importBlind();
}
