/**
 * PRNG Deterministik (Mulberry32)
 * Digunakan untuk seleksi soal, pengacakan opsi, dan simulasi deterministik (SC-02, UT-RNG-01).
 * Engine murni: tanpa IO, tanpa Date.now() langsung.
 */

export function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return function next(): number {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Menghasilkan benih turunan deterministik dari benih induk dan kunci string/angka.
 * Memastikan pengacakan opsi independen antar soal tetapi sepenuhnya dapat direproduksi.
 */
export function deriveSeed(parentSeed: number, key: string | number): number {
  const str = String(key);
  let hash = parentSeed >>> 0;
  for (let i = 0; i < str.length; i++) {
    hash = Math.imul(hash ^ str.charCodeAt(i), 0x5bd1e995);
    hash ^= hash >>> 15;
  }
  return hash >>> 0;
}

/**
 * Mengacak salinan array menggunakan algoritma Fisher-Yates dengan PRNG yang disuntikkan.
 * Array asli tidak dimutasi.
 */
export function shuffleWithRng<T>(array: readonly T[], rng: () => number): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }
  return result;
}

/**
 * Menghasilkan bilangan bulat acak di rentang [min, max] inklusif.
 */
export function randomIntWithRng(min: number, max: number, rng: () => number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

