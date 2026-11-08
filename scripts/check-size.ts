import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

interface Budget {
  name: string;
  maxBytes: number;
  actualBytes: number;
  passed: boolean;
  notes?: string;
}

export function checkSizes(): boolean {
  const distDir = path.resolve(process.cwd(), 'dist');
  if (!fs.existsSync(distDir)) {
    console.log('[size] Folder dist/ belum ada. Jalankan npm run build terlebih dahulu.');
    return true;
  }

  function getGzipSize(filePath: string): number {
    const content = fs.readFileSync(filePath);
    return zlib.gzipSync(content).length;
  }

  function getRawSize(filePath: string): number {
    return fs.statSync(filePath).size;
  }

  function scanFiles(dir: string): string[] {
    const results: string[] = [];
    if (!fs.existsSync(dir)) return results;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        results.push(...scanFiles(fullPath));
      } else {
        results.push(fullPath);
      }
    }
    return results;
  }

  const allFiles = scanFiles(distDir);
  const jsFiles = allFiles.filter((f) => f.endsWith('.js'));
  const cssFiles = allFiles.filter((f) => f.endsWith('.css'));
  const contentFiles = allFiles.filter((f) => f.includes(`${path.sep}content${path.sep}`));

  // Total raw dist
  const totalDistRaw = allFiles.reduce((acc, f) => acc + getRawSize(f), 0);
  // Total raw content
  const totalContentRaw = contentFiles.reduce((acc, f) => acc + getRawSize(f), 0);
  // Total JS gzip
  const totalJsGzip = jsFiles.reduce((acc, f) => acc + getGzipSize(f), 0);
  // Total CSS gzip
  const totalCssGzip = cssFiles.reduce((acc, f) => acc + getGzipSize(f), 0);
  // Max single content file gzip
  const maxContentFileGzip = contentFiles.reduce((max, f) => Math.max(max, getGzipSize(f)), 0);

  const budgets: Budget[] = [
    {
      name: 'Total dist mentah (max 12 MB)',
      maxBytes: 12 * 1024 * 1024,
      actualBytes: totalDistRaw,
      passed: totalDistRaw <= 12 * 1024 * 1024,
    },
    {
      name: 'Total konten mentah (max 8 MB)',
      maxBytes: 8 * 1024 * 1024,
      actualBytes: totalContentRaw,
      passed: totalContentRaw <= 8 * 1024 * 1024,
    },
    {
      name: 'Total JS seluruh chunk gzip (max 300 KB)',
      maxBytes: 300 * 1024,
      actualBytes: totalJsGzip,
      passed: totalJsGzip <= 300 * 1024,
    },
    {
      name: 'Total CSS gzip (max 30 KB)',
      maxBytes: 30 * 1024,
      actualBytes: totalCssGzip,
      passed: totalCssGzip <= 30 * 1024,
    },
    {
      name: 'Satu berkas konten gzip (max 250 KB)',
      maxBytes: 250 * 1024,
      actualBytes: maxContentFileGzip,
      passed: maxContentFileGzip <= 250 * 1024,
    },
  ];

  console.log('\n======================================================');
  console.log('PEMERIKSAAN ANGGARAN UKURAN (SIZE CHECK - ARCH §14)');
  console.log('======================================================');
  let allPassed = true;
  for (const b of budgets) {
    const actualKb = (b.actualBytes / 1024).toFixed(1);
    const maxKb = (b.maxBytes / 1024).toFixed(1);
    const status = b.passed ? '✓ LOLOS' : '✗ TERLAMPAUI';
    console.log(`- ${b.name}: ${actualKb} KB / ${maxKb} KB [${status}]`);
    if (!b.passed) allPassed = false;
  }
  console.log('======================================================\n');

  if (!allPassed) {
    console.error('[size] Anggaran ukuran terlampaui!');
    process.exit(1);
  }
  return true;
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('check-size.ts')) {
  checkSizes();
}
