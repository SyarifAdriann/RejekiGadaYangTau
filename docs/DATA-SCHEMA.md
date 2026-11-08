# DATA-SCHEMA — Kontrak Data Aplikasi Belajar CPNS

| Atribut | Nilai |
|---|---|
| Dokumen | `docs/DATA-SCHEMA.md` (3 dari 10 dokumen blueprint) |
| Versi | 1.0 |
| Tanggal | 7 November 2026 |
| Status | Draf untuk persetujuan pemilik produk |
| Bergantung pada | `PRD.md` §12 (konvensi, enum, ID), `ARCHITECTURE.md` §6, §8 |
| Dokumen turunan | SPEC-CAT, SPEC-ANALYTICS, UX-SPEC, CONTENT-PIPELINE, TEST-PLAN |

**Status dokumen ini: kontrak.** Seluruh kode, konten, dan pengujian wajib mengikuti dokumen ini. Notasi memakai **TypeScript interface** sebagai definisi formal; implementasinya ada sebagai skema **Valibot** di `src/schema` (ADR-10), dengan tipe diturunkan dari skema. Contoh JSON di bawah wajib lulus validasi skema tersebut dan dipakai sebagai fixture di `tests/fixtures/schema-examples/`.

---

## 1. Konvensi umum

### 1.1 Penamaan dan tipe dasar

| Hal | Aturan |
|---|---|
| Nama properti data | `snake_case` (PRD §12.2) |
| ID | huruf kecil, `kebab-case`, pola PRD §12.3; tidak mengandung `/`, `\`, tanda kutip, spasi |
| `EpochMs` | bilangan bulat ≥ 0, milidetik sejak epoch UTC (`Date.now()`); untuk semua `*_at` runtime |
| `DateISO` | string `YYYY-MM-DD` (tanggal kalender lokal pengguna atau tanggal verifikasi konten) |
| `DateTimeISO` | string ISO 8601 UTC, hanya untuk metadata build (`built_at`, `exported_at`) |
| `Uuid` | UUID v4 dari `crypto.randomUUID()` |
| `Confidence` | `'verified' \| 'uncertain' \| 'not_found'` (tampil ✅ ⚠️ ❌) |
| `null` vs hilang | Properti opsional **dihilangkan** atau bernilai `null` secara konsisten sesuai kolom "Wajib"; `null` bermakna "tidak berlaku/tidak diketahui", bukan "tanpa syarat" (R-10) |
| Teks kaya (`Rich`) | Pada **sumber** konten: Markdown-lite (lihat §1.3). Pada artefak **terkompilasi**: HTML tersanitasi pada properti berakhiran `_html` |
| Bilangan pecahan | Bobot dan rasio berupa angka desimal; **perhitungan nilai** memakai aritmatika bilangan bulat berskala (SPEC-CAT §10) untuk menghindari galat float |

### 1.2 Versi skema

| Versi | Nilai awal | Disimpan di | Naik saat |
|---|---|---|---|
| `content_schema_version` | `1` | `manifest.json` | Struktur artefak konten berubah tidak kompatibel |
| `data_schema_version` | `1` | store `meta` | Struktur store IndexedDB berubah (butuh migrasi) |
| `export_version` | `1` | berkas ekspor | Format berkas ekspor berubah |
| `content_version` | `YYYY.MM.DD+<hash8>` | `manifest.json` | Setiap build dengan isi konten berbeda |

### 1.3 Markdown-lite (sumber konten)

Dipakai pada `stem`, `options[].text`, `explanation.*`, dan blok pendek lain di berkas JSON konten.

Diizinkan: paragraf (dipisah `\n\n`), baris baru (`\n`), `**tebal**`, `_miring_`, `` `kode` ``, daftar bernomor/bertitik satu tingkat, tabel sederhana (pipa), dan blok kode berpagar. **Dilarang:** HTML mentah, gambar Markdown, tautan di dalam `stem`/`options` (tautan hanya di `source_refs`). Pipeline mengompilasi ke HTML tersanitasi (ARCHITECTURE §6.2).

### 1.4 Aturan kompilasi `_html`

Untuk setiap properti **Rich** pada skema sumber, artefak terkompilasi **menghapus** properti sumber dan menyimpan HTML di properti berakhiran `_html`:

| Sumber | Terkompilasi |
|---|---|
| `stem` | `stem_html` |
| `options[].text` | `options[].text_html` |
| `explanation.summary` | `explanation.summary_html` |
| `explanation.steps[]` | `explanation.steps_html[]` |
| `explanation.per_option[id]` | `explanation.per_option_html[id]` |
| `explanation.pitfall` | `explanation.pitfall_html` |
| `front`, `back` (kartu) | `front_html`, `back_html` |
| `definition` (glosarium), `answer` (FAQ) | `definition_html`, `answer_html` |
| `scenario`, `steps[]`, `deliverables[]` (lab) | `scenario_html`, `steps_html[]`, `deliverables_html[]` |

Bagian materi topik langsung berbentuk HTML (§4.2).

---

## 2. Enum dan konstanta bersama

Sumber tunggal: `src/schema/enums.ts`. Nilai mengikuti PRD §12.4; tambahan di bawah.

```ts
type Subtest = 'twk' | 'tiu' | 'tkp' | 'skb_it';
type TiuArea = 'verbal' | 'numerik' | 'figural';
type QuestionScope = 'skd' | 'skb_it' | 'panduan';
type Difficulty = 'mudah' | 'sedang' | 'sulit';
type ScoringModel = 'benar_salah' | 'tkp_bobot';
type Confidence = 'verified' | 'uncertain' | 'not_found';
type SessionMode = 'latihan' | 'ujian_penuh' | 'mini_test' | 'diagnostik' | 'kuis_penguasaan' | 'ulangan';
type NavStatus = 'terjawab' | 'ragu' | 'kosong';
type TopicStatus = 'belum_mulai' | 'sedang_dipelajari' | 'dikuasai' | 'dilewati';
type QuestionOrigin = 'original';
type QuestionUsage = 'bank' | 'mastery' | 'example';
type FormationCategory = 'umum' | 'kalimantan' | 'cumlaude' | 'diaspora' | 'disabilitas' | 'papua' | 'daerah_tertinggal';
type ReportReason = 'kunci_salah' | 'ambigu' | 'typo' | 'fakta_kedaluwarsa' | 'lainnya';
type OptionId = 'a' | 'b' | 'c' | 'd' | 'e';

// tambahan khusus dokumen ini
type SessionStatus = 'berjalan' | 'selesai' | 'dibatalkan';
type FinishReason = 'manual' | 'autosubmit_waktu_habis' | 'autosubmit_saat_dibuka' | 'dibatalkan';
type ExamKind = 'skd' | 'skb';
type ProfileOrigin = 'baseline' | 'historical_example' | 'placeholder' | 'user';
type TargetPosition = 'pranata_komputer' | 'penata_kelola_sistem_ti' | 'statistisi' | 'sandiman' | 'manggala_informatika' | 'belum_tahu';
type SkbComponentKind = 'cat_skb' | 'praktik' | 'wawancara' | 'assessment' | 'lainnya';
type VerificationMethod = 'script' | 'blind_resolve' | 'manual' | 'research_trace';
type FlashcardKind = 'fakta' | 'rumus' | 'istilah' | 'konsep';
type ChecklistKind = 'dokumen' | 'hari_h' | 'verifikasi' | 'lainnya';
type InfoStatus = 'resmi_terverifikasi' | 'belum_terverifikasi';
type UncertaintyKind = 'belum_pasti' | 'verifikasi_pengguna';
type UncertaintyNeed = 'administrasi' | 'format_ujian' | 'skb' | 'regulasi_ti' | 'lainnya';
type LabKind = 'mini_lab' | 'mini_case';
type ThemeSetting = 'system' | 'light' | 'dark';
```

---

## 3. Tipe bersama

```ts
interface SourceRef {
  title: string;                 // judul dokumen/halaman sumber
  url: string | null;            // URL resmi; null bila hanya penelusuran Research Pack
  accessed_at: DateISO | null;   // tanggal akses (R-11)
  publisher?: string;            // mis. "BKN", "KemenPANRB"
  research_anchor?: string;      // mis. "Bab_0#0.3.6" -> berkas bab + nomor bagian (NFR-13)
}

interface VerificationMeta {
  confidence: Confidence;
  last_verified: DateISO;        // tanggal terakhir diperiksa
  sources: SourceRef[];          // wajib >= 1 bila konten bergantung regulasi (R-11)
}

type HtmlString = string;        // HTML tersanitasi hasil build (hanya pada artefak terkompilasi)
type Rich = string;              // Markdown-lite pada skema sumber (§1.3); menjadi HTML pada artefak terkompilasi (§1.4)
```

---

## 4. Skema konten (sumber dan terkompilasi)

### 4.1 Modul dan katalog topik (`content/config/modules.json`, `topics.json`)

```ts
interface ModuleCatalogEntry {
  module_id: string;             // PRD §6.2, mis. 'twk'
  title: string;
  description: string;
  order: number;                 // urutan tampil, mulai 1
  scope: QuestionScope;
  subtests: Subtest[];           // subtes yang diwakili modul ([] untuk panduan)
  source_chapter: string;        // mis. 'Bab_2'
  source_file: string;           // nama berkas di /research
}

interface TopicCatalogEntry {
  topic_id: string;              // PRD §6.2
  module_id: string;
  title: string;                 // diambil dari judul topik pada Research Pack
  order: number;                 // urutan dalam modul, mulai 1
  scope: QuestionScope;
  subtest: Subtest | null;       // null untuk scope 'panduan'
  tiu_area: TiuArea | null;      // wajib bila subtest = 'tiu'
  prerequisites: string[];       // topic_id; boleh kosong
  est_minutes: number;           // perkiraan waktu baca + latihan (dipakai perencana)
  source_chapter: string;
  source_section: string;        // mis. '2.3' atau 'Topik 4.1'
  question_targets: { total: number; min_mvp: number }; // PRD §6.3
}
```

### 4.2 Topik

**Berkas sumber** `content/topics/<module_id>/<topic_id>.md` — frontmatter YAML + isi Markdown dengan **tepat sembilan heading H2 berjudul baku** (urutan tetap):

| Urutan | Heading H2 baku | Kunci komponen |
|---|---|---|
| 1 | `## Tujuan belajar` | `learning_objectives` |
| 2 | `## Prasyarat` | `prerequisites` |
| 3 | `## Penjelasan dari nol` | `explanation` |
| 4 | `## Fakta, rumus, dan aturan kunci` | `key_facts` |
| 5 | `## Contoh soal berpembahasan` | `worked_example_ids` (berisi daftar ID soal `usage = example`, bukan teks soal) |
| 6 | `## Pola soal dan jebakan` | `traps` |
| 7 | `## SPEC bank soal` | (internal pipeline; tidak diemisikan) |
| 8 | `## Kuis penguasaan` | `mastery_quiz_ids` (daftar ID soal `usage = mastery`) |
| 9 | `## Sumber dan keyakinan` | `sources` |

Bagian tambahan khusus bab (PRD §6.1) ditulis sebagai `## Tambahan: <judul>` setelah komponen 9 dan menjadi `extras[]`.

```yaml
---
topic_id: twk-01-pancasila
module_id: twk
title: "Pancasila"
order: 1
scope: skd
subtest: twk
tiu_area: null
prerequisites: []
est_minutes: 45
confidence: verified          # ringkasan: keyakinan terendah di antara klaim topik
last_verified: 2026-11-06
source_chapter: Bab_2
source_section: "2.4"
worked_example_ids: [q-twk-01-pancasila-901, q-twk-01-pancasila-902]
mastery_quiz_ids: [q-twk-01-pancasila-911, q-twk-01-pancasila-912, q-twk-01-pancasila-913, q-twk-01-pancasila-914, q-twk-01-pancasila-915]
---
```

> Penomoran khusus: soal `example` memakai blok 900–909 dan soal `mastery` blok 910–919 pada urutan nomor topik agar tidak bertabrakan dengan soal `bank` (001–899). Validator menegakkan blok ini (V-06).

**Artefak terkompilasi** (`content/c/<hash>.topics.<module_id>.json`, berisi larik):

```ts
interface TopicContent {
  topic_id: string;
  module_id: string;
  title: string;
  order: number;
  scope: QuestionScope;
  subtest: Subtest | null;
  tiu_area: TiuArea | null;
  est_minutes: number;
  prerequisites: string[];
  confidence: Confidence;
  last_verified: DateISO;
  components: {
    learning_objectives: HtmlString;
    prerequisites: HtmlString;
    explanation: HtmlString;
    key_facts: HtmlString;
    worked_example_ids: string[];
    traps: HtmlString;
    mastery_quiz_ids: string[];
    sources: SourceRef[];
  };
  extras: ExtraSection[];
  glossary_term_ids: string[];   // istilah yang ditautkan di dalam materi
  uncertainty_ids: string[];     // butir F-19 yang berasal dari topik ini
  source_chapter: string;
  source_section: string;
}

interface ExtraSection {
  extra_id: string;              // 'ex-' + slug, unik di dalam topik
  title: string;
  html: HtmlString;
  kind: 'strategi' | 'logika_skor' | 'peta' | 'template' | 'studi_kasus' | 'lainnya';
}
```

### 4.3 Halaman modul (`content/modules/<module_id>.md` → `content/c/<hash>.modules.json`)

Berisi bagian tingkat bab yang bukan milik satu topik (mis. "Peta Bab", "Tujuan belajar bab", logika skor TKP Bab 6 §6.8, template evaluasi Bab 11 §11.8, "Hal yang Belum Pasti" bab).

```ts
interface ModuleContent {
  module_id: string;
  title: string;
  intro_html: HtmlString;
  extras: ExtraSection[];
  sources: SourceRef[];
  confidence: Confidence;
  last_verified: DateISO;
  uncertainty_ids: string[];
}
```

### 4.4 Soal

#### 4.4.1 Skema sumber (`content/questions/<topic_id>.json` — larik `QuestionSource`)

```ts
interface QuestionSource {
  question_id: string;                 // 'q-<topic_id>-<nnn>' (PRD §12.3)
  topic_id: string;
  scope: QuestionScope;                // harus sama dengan scope topik
  subtest: Subtest | null;             // null hanya untuk scope 'panduan'
  tiu_area: TiuArea | null;            // wajib iff subtest = 'tiu'
  subtopic: string;                    // slug subtopik dari blok SPEC topik
  difficulty: Difficulty;
  usage: QuestionUsage;
  scoring_model: ScoringModel;         // 'tkp_bobot' iff subtest = 'tkp'
  origin: QuestionOrigin;              // selalu 'original' (R-13)
  stem: Rich;
  stem_figure?: FigureRef | null;
  options: QuestionOption[];           // 4–5 opsi; TKP tepat 5
  options_order: 'shuffle' | 'fixed';  // default 'shuffle'
  answer_key: OptionId;                // benar_salah: opsi benar; tkp_bobot: opsi bernilai 5
  explanation: Explanation;
  target_seconds?: number | null;      // sasaran waktu (opsional, SPEC-ANALYTICS §5)
  tags: string[];                      // bebas, huruf kecil
  regulation_dependent: boolean;       // true bila memuat angka/aturan resmi
  regulation_year?: number | null;     // wajib bila regulation_dependent = true
  tkp_meta?: TkpMeta | null;           // wajib iff subtest = 'tkp'
  figural_meta?: FiguralMeta | null;   // wajib iff tiu_area = 'figural'
  verification: QuestionVerification;
  source_refs: SourceRef[];            // wajib >= 1 bila regulation_dependent
  confidence: Confidence;
  last_verified: DateISO;
  revision: number;                    // bilangan bulat >= 1; naik tiap perubahan isi
  key_revision: number;                // revisi terakhir yang mengubah kunci/opsi/skor; <= revision
}

interface QuestionOption {
  option_id: OptionId;                 // urut a, b, c, d, (e) tanpa lompat
  text: Rich;                          // boleh kosong bila figure ada
  figure?: FigureRef | null;           // opsi bergambar (TIU figural)
  score?: 1 | 2 | 3 | 4 | 5;           // wajib iff tkp_bobot; unik antar opsi
  value?: number | string | null;      // nilai mesin untuk verifikasi (numerik); opsional selain itu
}

interface Explanation {
  summary: Rich;                       // alasan kunci, 1–3 kalimat
  steps?: Rich[];                      // langkah penyelesaian (wajib untuk tiu numerik)
  per_option: Record<OptionId, Rich>;  // alasan setiap opsi (wajib untuk SEMUA opsi)
  pitfall?: Rich | null;               // jebakan khas
}

interface FigureRef {
  svg_path: string;                    // relatif ke content/figural/svg/, mis. 'q-tiu-figural-01-...-003-stem.svg'
  alt: string;                         // teks alternatif Bahasa Indonesia (a11y)
}

interface TkpMeta {                    // Bab 6 §6.9
  competency: 'berakhlak' | 'pelayanan_publik' | 'profesionalisme_konflik_kepentingan' | 'sosial_budaya_kolaborasi' | 'tik_keamanan_antiradikalisme';
  stakeholder: string;
  risk_level: 'rendah' | 'sedang' | 'tinggi';
  authority_boundary: string;
  best_action: string;                 // ringkas, menjelaskan opsi bernilai 5
  why_other_options_weaker: string;
  source_year: number | null;
}

interface FiguralMeta {                // Bab 5 §5.7, R-09
  pattern_type: string;
  transformations: string[];
  shape_count: number;
  rotation_degrees: number | null;
  reflection_axis: 'horizontal' | 'vertikal' | 'diagonal' | null;
  generator_id: string;
  generator_seed: number;
  rule_count: 1 | 2 | 3;               // 1 mudah, 2 sedang, 3 sulit
}

interface QuestionVerification {
  method: VerificationMethod;
  solver_id?: string | null;           // wajib bila method = 'script' pada numerik
  params?: Record<string, number | string | boolean | number[]> | null;
  verified_at: DateISO;
  independent_resolve?: 'cocok' | 'tidak_cocok' | 'belum' ; // hasil blind re-solve
  spot_checked?: boolean;              // diperiksa manusia (M-09)
}
```

**Aturan bawaan skema** (divalidasi oleh V-xx pada §9):

1. `benar_salah`: 4–5 opsi, tepat satu `answer_key`; opsi tidak memiliki `score`.
2. `tkp_bobot`: tepat 5 opsi; `score` pada kelima opsi **berbeda** dan merupakan permutasi 1–5; `answer_key` adalah opsi bernilai 5 (rancangan latihan, R-08).
3. `per_option` memiliki entri untuk setiap `option_id`.
4. Teks opsi tidak boleh merujuk opsi lain ("semua benar", "A dan B benar", "kecuali C") agar aman diacak.
5. `options_order = 'fixed'` hanya dibolehkan bila opsi berupa angka/urutan tertata (mis. menaik); default `shuffle`.
6. `regulation_dependent = true` ⇒ `regulation_year` terisi, `source_refs` tidak kosong, dan `confidence` bukan `not_found`.
7. `confidence = 'uncertain'` ⇒ soal dikecualikan dari simulasi (kolam `exam`), hanya muncul di `latihan` dengan lencana ⚠️ (CONTENT-PIPELINE §8).
8. `key_revision <= revision`; setiap perubahan kunci/opsi/skor menaikkan **kedua** nilai, perubahan lain hanya `revision`.

#### 4.4.2 Skema terkompilasi (`content/c/<hash>.questions.<topic_id>.json`)

Struktur sama dengan §4.4.1 dengan aturan §1.4 (`stem_html`, `text_html`, dst.), **ditambah**:

```ts
interface QuestionCompiled /* = QuestionSource dengan _html menggantikan Rich */ {
  figure_url?: string | null;          // untuk stem_figure: URL relatif ber-hash
  // options[].figure_url untuk opsi bergambar
}
```

Properti `verification.params`, `figural_meta.generator_seed`, dan `tkp_meta.*` tetap disertakan (ukuran kecil); properti yang hanya berguna bagi pipeline (`verification.params`) **boleh dihapus** pada artefak runtime untuk menghemat ukuran (keputusan CONTENT-PIPELINE §11).

#### 4.4.3 Indeks ringan soal (`content/c/<hash>.qindex.json`)

```ts
interface QuestionIndexEntry {
  question_id: string;
  topic_id: string;
  module_id: string;
  scope: QuestionScope;
  subtest: Subtest | null;
  tiu_area: TiuArea | null;
  subtopic: string;
  difficulty: Difficulty;
  usage: QuestionUsage;
  scoring_model: ScoringModel;
  option_count: number;
  revision: number;
  key_revision: number;
  confidence: Confidence;
  eligible_for_exam: boolean;          // false bila confidence != 'verified' atau usage != 'bank'
  target_seconds: number | null;
  chunk: string;                       // path berkas questions.<topic_id> berisi badan soal
}
```

Pengambilan sampel simulasi hanya memakai `QuestionIndexEntry`; badan soal dimuat setelah soal dipilih.

#### 4.4.4 Contoh soal (JSON valid; sumber)

**TWK (`benar_salah`):**

```json
{
  "question_id": "q-twk-01-pancasila-001",
  "topic_id": "twk-01-pancasila",
  "scope": "skd",
  "subtest": "twk",
  "tiu_area": null,
  "subtopic": "nilai-sila",
  "difficulty": "sedang",
  "usage": "bank",
  "scoring_model": "benar_salah",
  "origin": "original",
  "stem": "Seorang ASN menolak memberikan layanan lebih cepat kepada kerabat karena antrean harus dihormati. Sikap ini paling mencerminkan nilai Pancasila sila ...",
  "stem_figure": null,
  "options": [
    { "option_id": "a", "text": "Ketuhanan Yang Maha Esa" },
    { "option_id": "b", "text": "Kemanusiaan yang adil dan beradab" },
    { "option_id": "c", "text": "Persatuan Indonesia" },
    { "option_id": "d", "text": "Keadilan sosial bagi seluruh rakyat Indonesia" },
    { "option_id": "e", "text": "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan" }
  ],
  "options_order": "shuffle",
  "answer_key": "d",
  "explanation": {
    "summary": "Memperlakukan semua warga secara adil tanpa pilih kasih mencerminkan keadilan sosial.",
    "per_option": {
      "a": "Berkaitan dengan hubungan manusia dengan Tuhan, bukan konteks antrean layanan.",
      "b": "Dekat tetapi menekankan harkat kemanusiaan; fokus kasus ini adalah keadilan perlakuan.",
      "c": "Berkaitan dengan persatuan bangsa, bukan keadilan layanan.",
      "d": "Benar: layanan yang adil tanpa pengistimewaan kerabat adalah penerapan keadilan sosial.",
      "e": "Berkaitan dengan pengambilan keputusan bersama, bukan perlakuan layanan."
    },
    "pitfall": "Jangan memilih sila yang terdengar paling umum; cari nilai yang paling spesifik pada tindakan."
  },
  "target_seconds": 40,
  "tags": ["sila-5", "pelayanan"],
  "regulation_dependent": false,
  "regulation_year": null,
  "tkp_meta": null,
  "figural_meta": null,
  "verification": { "method": "research_trace", "verified_at": "2026-11-07", "independent_resolve": "belum", "spot_checked": false },
  "source_refs": [{ "title": "Research Pack Bab 2 — Pancasila", "url": null, "accessed_at": null, "research_anchor": "Bab_2#2.4" }],
  "confidence": "verified",
  "last_verified": "2026-11-07",
  "revision": 1,
  "key_revision": 1
}
```

**TKP (`tkp_bobot`):**

```json
{
  "question_id": "q-tkp-01-berakhlak-002",
  "topic_id": "tkp-01-berakhlak",
  "scope": "skd",
  "subtest": "tkp",
  "tiu_area": null,
  "subtopic": "akuntabel",
  "difficulty": "sedang",
  "usage": "bank",
  "scoring_model": "tkp_bobot",
  "origin": "original",
  "stem": "Kamu menemukan angka pada laporan unitmu yang salah input dan sudah terkirim ke atasan. Tindakanmu ...",
  "options": [
    { "option_id": "a", "text": "Diam saja agar tidak ada yang tahu.", "score": 1 },
    { "option_id": "b", "text": "Memperbaiki diam-diam tanpa memberi tahu siapa pun.", "score": 2 },
    { "option_id": "c", "text": "Menunggu ada yang menemukan kesalahan itu.", "score": 3 },
    { "option_id": "d", "text": "Memberi tahu rekan kerja dan membiarkan mereka menangani.", "score": 4 },
    { "option_id": "e", "text": "Segera melaporkan kesalahan, menyampaikan koreksi sesuai prosedur, dan memeriksa penyebabnya agar tidak berulang.", "score": 5 }
  ],
  "options_order": "shuffle",
  "answer_key": "e",
  "explanation": {
    "summary": "Mengakui kesalahan, memperbaikinya lewat prosedur, dan mencegah pengulangan mencerminkan akuntabilitas.",
    "per_option": {
      "a": "Menutupi kesalahan; nilai terendah karena melanggar kejujuran dan akuntabilitas.",
      "b": "Memperbaiki tetapi tanpa transparansi; atasan tidak tahu data sebelumnya keliru.",
      "c": "Pasif dan berisiko membiarkan data salah dipakai.",
      "d": "Ada niat baik, tetapi memindahkan tanggung jawab dari pemilik pekerjaan.",
      "e": "Mengakui, menyampaikan koreksi sesuai prosedur, dan mencegah berulang: paling bertanggung jawab."
    }
  },
  "tags": ["akuntabel", "laporan"],
  "regulation_dependent": false,
  "regulation_year": null,
  "tkp_meta": {
    "competency": "berakhlak",
    "stakeholder": "atasan",
    "risk_level": "sedang",
    "authority_boundary": "pemilik laporan",
    "best_action": "melaporkan dan mengoreksi sesuai prosedur",
    "why_other_options_weaker": "Menutupi, menunda, atau mengalihkan tanggung jawab.",
    "source_year": 2024
  },
  "verification": { "method": "blind_resolve", "verified_at": "2026-11-07", "independent_resolve": "cocok", "spot_checked": false },
  "source_refs": [{ "title": "Research Pack Bab 6 — logika skor TKP", "url": null, "accessed_at": null, "research_anchor": "Bab_6#6.8" }],
  "confidence": "verified",
  "last_verified": "2026-11-07",
  "revision": 1,
  "key_revision": 1
}
```

**TIU numerik (verifikasi skrip):**

```json
{
  "question_id": "q-tiu-numerik-01-berhitung-dasar-004",
  "topic_id": "tiu-numerik-01-berhitung-dasar",
  "scope": "skd",
  "subtest": "tiu",
  "tiu_area": "numerik",
  "subtopic": "persentase-bertingkat",
  "difficulty": "sulit",
  "usage": "bank",
  "scoring_model": "benar_salah",
  "origin": "original",
  "stem": "Harga barang Rp200.000 naik 10%, kemudian turun 10% dari harga baru. Harga akhirnya adalah ...",
  "options": [
    { "option_id": "a", "text": "Rp180.000", "value": 180000 },
    { "option_id": "b", "text": "Rp198.000", "value": 198000 },
    { "option_id": "c", "text": "Rp200.000", "value": 200000 },
    { "option_id": "d", "text": "Rp202.000", "value": 202000 },
    { "option_id": "e", "text": "Rp220.000", "value": 220000 }
  ],
  "options_order": "fixed",
  "answer_key": "b",
  "explanation": {
    "summary": "Persentase bertingkat dihitung berurutan pada basis yang berubah.",
    "steps": [
      "Setelah naik 10%: 200.000 × 1,10 = 220.000.",
      "Setelah turun 10% dari harga baru: 220.000 × 0,90 = 198.000."
    ],
    "per_option": {
      "a": "Menganggap naik 10% lalu turun 10% menjadi turun 10% dari harga awal.",
      "b": "Benar: 200.000 × 1,10 × 0,90 = 198.000.",
      "c": "Menganggap kenaikan dan penurunan 10% saling menghapus; basisnya berbeda.",
      "d": "Salah hitung: menambahkan 1% bukannya mengurangi 1% secara efektif.",
      "e": "Hanya menghitung kenaikan 10%, mengabaikan penurunan."
    },
    "pitfall": "Persentase pada basis yang berubah tidak bisa dijumlahkan langsung."
  },
  "target_seconds": 75,
  "tags": ["persen"],
  "regulation_dependent": false,
  "verification": {
    "method": "script",
    "solver_id": "persen-bertingkat",
    "params": { "basis": 200000, "perubahan": [10, -10] },
    "verified_at": "2026-11-07",
    "independent_resolve": "belum",
    "spot_checked": false
  },
  "source_refs": [{ "title": "Research Pack Bab 4 — Topik 4.1", "url": null, "accessed_at": null, "research_anchor": "Bab_4#4.1" }],
  "confidence": "verified",
  "last_verified": "2026-11-07",
  "revision": 1,
  "key_revision": 1
}
```

**TIU figural (aset SVG):**

```json
{
  "question_id": "q-tiu-figural-01-transformasi-003",
  "topic_id": "tiu-figural-01-transformasi",
  "scope": "skd",
  "subtest": "tiu",
  "tiu_area": "figural",
  "subtopic": "rotasi",
  "difficulty": "mudah",
  "usage": "bank",
  "scoring_model": "benar_salah",
  "origin": "original",
  "stem": "Perhatikan pola gambar berikut. Gambar yang melengkapi pola adalah ...",
  "stem_figure": { "svg_path": "q-tiu-figural-01-transformasi-003-stem.svg", "alt": "Tiga gambar segitiga yang berputar 90 derajat searah jarum jam pada setiap langkah; gambar keempat kosong." },
  "options": [
    { "option_id": "a", "text": "", "figure": { "svg_path": "q-tiu-figural-01-transformasi-003-a.svg", "alt": "Segitiga menghadap ke atas." } },
    { "option_id": "b", "text": "", "figure": { "svg_path": "q-tiu-figural-01-transformasi-003-b.svg", "alt": "Segitiga menghadap ke kanan." } },
    { "option_id": "c", "text": "", "figure": { "svg_path": "q-tiu-figural-01-transformasi-003-c.svg", "alt": "Segitiga menghadap ke bawah." } },
    { "option_id": "d", "text": "", "figure": { "svg_path": "q-tiu-figural-01-transformasi-003-d.svg", "alt": "Segitiga menghadap ke kiri." } },
    { "option_id": "e", "text": "", "figure": { "svg_path": "q-tiu-figural-01-transformasi-003-e.svg", "alt": "Dua segitiga berdampingan." } }
  ],
  "options_order": "shuffle",
  "answer_key": "d",
  "explanation": {
    "summary": "Setiap langkah memutar segitiga 90° searah jarum jam; setelah menghadap bawah, langkah berikutnya menghadap kiri.",
    "per_option": {
      "a": "Posisi awal; tidak mengikuti urutan putaran.",
      "b": "Itu posisi langkah kedua.",
      "c": "Itu posisi langkah ketiga.",
      "d": "Benar: langkah keempat menghadap kiri.",
      "e": "Menambah objek; pola tidak menambah jumlah bentuk."
    }
  },
  "target_seconds": 60,
  "tags": ["rotasi"],
  "regulation_dependent": false,
  "figural_meta": {
    "pattern_type": "rotasi-bertahap",
    "transformations": ["rotasi"],
    "shape_count": 1,
    "rotation_degrees": 90,
    "reflection_axis": null,
    "generator_id": "figural-rotasi-v1",
    "generator_seed": 90031,
    "rule_count": 1
  },
  "verification": { "method": "script", "solver_id": "figural-rotasi-v1", "params": { "seed": 90031 }, "verified_at": "2026-11-07", "independent_resolve": "belum", "spot_checked": false },
  "source_refs": [{ "title": "Research Pack Bab 5 — spesifikasi figural", "url": null, "accessed_at": null, "research_anchor": "Bab_5#5.7" }],
  "confidence": "verified",
  "last_verified": "2026-11-07",
  "revision": 1,
  "key_revision": 1
}
```

### 4.5 Flashcard (`content/flashcards/<topic_id>.json`)

```ts
interface FlashcardSource {
  card_id: string;                 // 'c-<topic_id>-<nnn>'
  topic_id: string;
  kind: FlashcardKind;
  front: Rich;                     // pertanyaan/istilah (satu konsep)
  back: Rich;                      // jawaban ringkas
  source_anchor: string;           // komponen asal, mis. 'key_facts'
  regulation_dependent: boolean;
  regulation_year?: number | null;
  confidence: Confidence;
  last_verified: DateISO;
  source_refs: SourceRef[];
  revision: number;
}
```

```json
{
  "card_id": "c-tiu-numerik-02-deret-angka-001",
  "topic_id": "tiu-numerik-02-deret-angka",
  "kind": "rumus",
  "front": "Suku ke-n deret aritmetika",
  "back": "`Un = a + (n − 1)b`, dengan `a` suku pertama dan `b` beda.",
  "source_anchor": "key_facts",
  "regulation_dependent": false,
  "regulation_year": null,
  "confidence": "verified",
  "last_verified": "2026-11-07",
  "source_refs": [{ "title": "Research Pack Bab 4 — Topik 4.2", "url": null, "accessed_at": null, "research_anchor": "Bab_4#4.2" }],
  "revision": 1
}
```

### 4.6 Glosarium dan FAQ (`content/meta/glossary.json`, `faq.json`)

```ts
interface GlossaryEntry {
  term_id: string;                 // 'g-<slug>'
  term: string;
  aliases: string[];
  definition: Rich;
  related_topic_ids: string[];
  confidence: Confidence;
  last_verified: DateISO;
  sources: SourceRef[];
}

interface FaqEntry {
  faq_id: string;                  // 'f-<slug>'
  question: string;
  answer: Rich;
  topic_ids: string[];
  confidence: Confidence;
  last_verified: DateISO;
  sources: SourceRef[];
}
```

### 4.7 Checklist (`content/meta/checklists/*.json`)

```ts
interface ChecklistTemplate {
  checklist_id: string;            // 'cl-<slug>' (mis. cl-dokumen-pendaftaran, cl-hari-h-skd)
  kind: ChecklistKind;
  title: string;
  warning_text: string;            // wajib: mis. "Ikuti pengumuman instansi Anda" (R-15)
  items: ChecklistItem[];
  confidence: Confidence;
  last_verified: DateISO;
  sources: SourceRef[];
}
interface ChecklistItem {
  item_id: string;                 // unik di dalam checklist
  text: string;
  note?: string | null;
  group?: string | null;           // mis. 'Sebelum berangkat'
  confidence?: Confidence;
}
```

```json
{
  "checklist_id": "cl-hari-h-skd",
  "kind": "hari_h",
  "title": "Checklist hari-H SKD",
  "warning_text": "Ikuti kartu peserta, surat panggilan, dan pengumuman resmi panitia Anda; daftar ini hanya contoh umum.",
  "items": [
    { "item_id": "kartu", "text": "Baca ulang kartu peserta dan surat panggilan.", "group": "Sebelum berangkat" },
    { "item_id": "identitas", "text": "Periksa identitas asli dan dokumen yang secara eksplisit diwajibkan.", "group": "Sebelum berangkat" },
    { "item_id": "waktu-hadir", "text": "Datang sesuai waktu hadir, bukan hanya perkiraan waktu mulai ujian.", "group": "Di lokasi" }
  ],
  "confidence": "verified",
  "last_verified": "2026-11-06",
  "sources": [{ "title": "Research Pack Bab 11 — Topik 11C", "url": null, "accessed_at": null, "research_anchor": "Bab_11#11C" }]
}
```

### 4.8 Template rencana belajar (`content/meta/plan-templates/*.json`)

```ts
interface PlanTemplate {
  plan_template_id: string;        // 'plan-7-hari' | 'plan-14-hari' | 'plan-21-hari' | 'plan-30-hari'
  title: string;
  days_total: 7 | 14 | 21 | 30;
  level: 'intensif' | 'pemantapan' | 'fondasi' | 'komprehensif';
  description: string;             // untuk siapa rencana ini (Bab 11 §11B)
  rest_days: number[];             // nomor hari ringan/istirahat
  days: PlanDay[];                 // panjang = days_total
  authored: 'research' | 'expanded'; // 'expanded' bila hari dijabarkan dari rencana mingguan (rencana 21 hari)
  confidence: Confidence;
  last_verified: DateISO;
  sources: SourceRef[];
}
interface PlanDay {
  day: number;                     // 1..days_total
  focus: string;
  tasks: PlanTask[];
}
interface PlanTask {
  task_id: string;                 // unik di dalam template: 'd03-t1'
  label: string;
  track: 'skd' | 'skb_it' | 'umum';
  est_minutes: number;
  link: PlanLink;
}
type PlanLink =
  | { type: 'topic'; topic_id: string }
  | { type: 'practice'; subtest: Subtest; topic_id?: string; question_count: number }
  | { type: 'simulation'; mode: SessionMode }
  | { type: 'lab'; lab_id: string }
  | { type: 'review'; kind: 'bank_kesalahan' | 'ulangan' | 'kartu' }
  | { type: 'guide'; route: string };
```

```json
{
  "plan_template_id": "plan-7-hari",
  "title": "Rencana 7 hari — Mode intensif/revisi",
  "days_total": 7,
  "level": "intensif",
  "description": "Untuk peserta yang sudah memiliki fondasi dan hanya perlu menguatkan area lemah; tidak direkomendasikan sebagai satu-satunya persiapan dari nol.",
  "rest_days": [7],
  "days": [
    {
      "day": 1,
      "focus": "Diagnosis dan peta kelemahan",
      "tasks": [
        { "task_id": "d01-t1", "label": "Tes diagnostik SKD", "track": "skd", "est_minutes": 45, "link": { "type": "simulation", "mode": "diagnostik" } },
        { "task_id": "d01-t2", "label": "Diagnostik pemrograman/SQL/jaringan", "track": "skb_it", "est_minutes": 30, "link": { "type": "practice", "subtest": "skb_it", "question_count": 15 } }
      ]
    }
  ],
  "authored": "research",
  "confidence": "verified",
  "last_verified": "2026-11-06",
  "sources": [{ "title": "Research Pack Bab 11 — Topik 11B", "url": null, "accessed_at": null, "research_anchor": "Bab_11#11B" }]
}
```

> Contoh di atas dipotong untuk keterbacaan (hanya hari 1); berkas nyata wajib memuat seluruh `days_total` hari (V-30).

### 4.9 Lab praktik SKB IT (`content/meta/labs/*.json`)

Mini-lab Bab 9 §9.8 (6 butir) dan mini-case Bab 10 §10.8 (4 butir) menjadi 10 lab. **Rubrik dan contoh jawaban tidak ada di Research Pack**; pipeline menyusunnya sebagai konten orisinal aplikasi dan menandainya `authored_for_app = true` (CONTENT-PIPELINE §10).

```ts
interface LabSource {
  lab_id: string;                  // 'lab-<slug>'
  kind: LabKind;
  topic_id: string;                // topik SKB IT asal
  title: string;
  scenario: Rich;
  steps: Rich[];
  deliverables: Rich[];
  est_minutes: number;
  rubric: RubricCriterion[];
  model_answer: Rich;
  safety_notice: string | null;    // wajib non-null untuk lab keamanan jaringan/sistem (R-12)
  authored_for_app: boolean;       // true untuk rubrik/contoh jawaban buatan pipeline
  confidence: Confidence;
  last_verified: DateISO;
  sources: SourceRef[];
}
interface RubricCriterion {
  criterion_id: string;
  label: string;
  max_points: number;              // 1..5
  descriptors: { points: number; text: string }[]; // minimal untuk 0, max
}
```

### 4.10 Butir ketidakpastian (dihasilkan; `content/c/<hash>.meta.uncertainties.json`)

```ts
interface UncertaintyItem {
  uncertainty_id: string;          // 'u-<module_id>-<kind>-<nn>'
  kind: UncertaintyKind;
  module_id: string;
  topic_id: string | null;
  text: string;
  needs: UncertaintyNeed[];
  confidence: Confidence | null;   // bila berasal dari lencana ⚠️/❌ pada konten
  source_anchor: string;           // 'Bab_0#Hal-yang-Belum-Pasti' atau lencana pada komponen
}
```

Dihasilkan otomatis oleh `content:build` (F19-AC5); tidak ditulis tangan.

### 4.11 Info Terkini dan formasi bawaan (seed)

```ts
interface InfoEntry {
  entry_id: string;                // 'info-<slug>' (seed) atau UUID (buatan pengguna)
  origin: 'seed' | 'user';
  title: string;
  summary: string;
  effective_date: DateISO | null;
  source_url: string | null;
  updated_at: EpochMs | null;      // diisi saat buatan pengguna
  seed_date?: DateISO | null;      // tanggal konten seed
  status: InfoStatus;
}
```

```json
{
  "entry_id": "info-status-cpns-2026",
  "origin": "seed",
  "title": "Status seleksi CPNS 2026 (per 6 November 2026)",
  "summary": "Penelusuran riset belum menemukan pengumuman resmi yang cukup untuk menetapkan jadwal, kuota, passing grade, atau formasi CPNS umum 2026. BKN pernah membantah poster/informasi tidak resmi. Periksa selalu sscasn.bkn.go.id dan kanal resmi BKN/KemenPAN-RB.",
  "effective_date": "2026-11-06",
  "source_url": "https://sscasn.bkn.go.id/",
  "updated_at": null,
  "seed_date": "2026-11-06",
  "status": "belum_terverifikasi"
}
```

`FormationRecord` didefinisikan di §5.9; seed formasi (`content/meta/formations-seed.json`) memakai skema yang sama dengan `origin: 'seed'`.

### 4.12 Profil Ujian (`content/config/exam-profiles/*.json`)

```ts
interface ExamProfile {
  exam_profile_id: string;               // 'skd-ta2024' (jenis + tahun; kategori TIDAK ada di ID)
  kind: 'skd';
  title: string;
  valid_year: number;                    // tahun berlaku (label wajib di UI, R-11)
  origin: ProfileOrigin;                 // 'baseline' | 'user'
  duration_minutes: number;              // > 0
  subtests: ExamSubtestConfig[];         // twk, tiu, tkp (tiap subtes sekali)
  categories: FormationCategoryRule[];   // minimal 'umum'
  skb_selection: { max_ratio_of_vacancy: number; tie_break_order: ('tkp' | 'tiu' | 'twk')[] };
  final_score: { skd_weight: number; skb_weight: number; tie_break_order: FinalTieBreak[] };
  simulation_modes: {
    mini_test: { question_count: Record<'twk' | 'tiu' | 'tkp', number>; duration_minutes: number; time_policy: 'hard' | 'soft' };
    diagnostik: { per_topic_questions: number; duration_minutes: number; time_policy: 'hard' | 'soft' };
  };
  sampling: {
    difficulty_mix: { default: Record<Difficulty, number>; tkp: Record<Difficulty, number> };
    topic_weighting: 'equal_per_topic' | 'proportional_to_pool' | 'custom';
    custom_topic_weights: Record<string, number> | null;
    avoid_repeat_window_sessions: number; // hindari soal yang muncul di N simulasi terakhir
  };
  ui: { allow_clear_answer: boolean; show_timer: boolean; confirm_before_submit: boolean; order: 'by_subtest' | 'shuffled' };
  confidence: Confidence;
  last_verified: DateISO;
  sources: SourceRef[];
}

interface ExamSubtestConfig {
  subtest: 'twk' | 'tiu' | 'tkp';
  question_count: number;
  scoring_model: ScoringModel;
  points_per_correct?: number;           // benar_salah
  max_points_per_question?: number;      // tkp_bobot
  max_score: number;                     // harus = question_count x (points_per_correct | max_points_per_question)
}

interface FormationCategoryRule {
  formation_category: FormationCategory;
  label: string;
  thresholds: { twk: number | null; tiu: number | null; tkp: number | null; cumulative: number | null };
  note: string;
  special_warning: boolean;              // true untuk kategori khusus (R-03)
}

type FinalTieBreak = 'skd_cumulative' | 'tkp' | 'tiu' | 'twk' | 'ipk' | 'usia_tertinggi';
```

**Aturan evaluasi kategori** (rinci SPEC-CAT §7.3): sebuah kategori **terpenuhi** bila seluruh `thresholds` yang **tidak null** terpenuhi (skor subtes ≥ ambang; total ≥ `cumulative`). `null` berarti "tidak dicantumkan sebagai ambang terpisah", bukan izin mengabaikan ketentuan lain; UI menampilkan peringatan untuk `special_warning = true`.

**Profil baseline (seed lengkap):**

```json
{
  "exam_profile_id": "skd-ta2024",
  "kind": "skd",
  "title": "SKD CPNS — baseline TA 2024",
  "valid_year": 2024,
  "origin": "baseline",
  "duration_minutes": 100,
  "subtests": [
    { "subtest": "twk", "question_count": 30, "scoring_model": "benar_salah", "points_per_correct": 5, "max_score": 150 },
    { "subtest": "tiu", "question_count": 35, "scoring_model": "benar_salah", "points_per_correct": 5, "max_score": 175 },
    { "subtest": "tkp", "question_count": 45, "scoring_model": "tkp_bobot", "max_points_per_question": 5, "max_score": 225 }
  ],
  "categories": [
    { "formation_category": "umum", "label": "Umum", "thresholds": { "twk": 65, "tiu": 80, "tkp": 166, "cumulative": null }, "note": "Seluruh ambang batas subtes harus terpenuhi.", "special_warning": false },
    { "formation_category": "kalimantan", "label": "Putra/Putri Kalimantan", "thresholds": { "twk": 65, "tiu": 80, "tkp": 166, "cumulative": null }, "note": "Seluruh ambang batas subtes harus terpenuhi.", "special_warning": true },
    { "formation_category": "cumlaude", "label": "Lulusan terbaik/Cumlaude", "thresholds": { "twk": null, "tiu": 85, "tkp": null, "cumulative": 311 }, "note": "Nilai kumulatif minimal 311.", "special_warning": true },
    { "formation_category": "diaspora", "label": "Diaspora", "thresholds": { "twk": null, "tiu": 85, "tkp": null, "cumulative": 311 }, "note": "Nilai kumulatif minimal 311.", "special_warning": true },
    { "formation_category": "disabilitas", "label": "Penyandang disabilitas", "thresholds": { "twk": null, "tiu": 60, "tkp": null, "cumulative": 286 }, "note": "Nilai kumulatif minimal 286.", "special_warning": true },
    { "formation_category": "papua", "label": "Putra/Putri Papua", "thresholds": { "twk": null, "tiu": 60, "tkp": null, "cumulative": 286 }, "note": "Nilai kumulatif minimal 286.", "special_warning": true },
    { "formation_category": "daerah_tertinggal", "label": "Putra/Putri Daerah Tertinggal", "thresholds": { "twk": null, "tiu": 60, "tkp": null, "cumulative": 286 }, "note": "Nilai kumulatif minimal 286.", "special_warning": true }
  ],
  "skb_selection": { "max_ratio_of_vacancy": 3, "tie_break_order": ["tkp", "tiu", "twk"] },
  "final_score": { "skd_weight": 0.4, "skb_weight": 0.6, "tie_break_order": ["skd_cumulative", "tkp", "tiu", "twk", "ipk", "usia_tertinggi"] },
  "simulation_modes": {
    "mini_test": { "question_count": { "twk": 6, "tiu": 7, "tkp": 9 }, "duration_minutes": 20, "time_policy": "hard" },
    "diagnostik": { "per_topic_questions": 2, "duration_minutes": 45, "time_policy": "soft" }
  },
  "sampling": {
    "difficulty_mix": {
      "default": { "mudah": 0.3, "sedang": 0.5, "sulit": 0.2 },
      "tkp": { "mudah": 0.25, "sedang": 0.55, "sulit": 0.2 }
    },
    "topic_weighting": "equal_per_topic",
    "custom_topic_weights": null,
    "avoid_repeat_window_sessions": 3
  },
  "ui": { "allow_clear_answer": false, "show_timer": true, "confirm_before_submit": true, "order": "by_subtest" },
  "confidence": "verified",
  "last_verified": "2026-11-06",
  "sources": [
    { "title": "Laporan Kinerja BKN — pelaksanaan seleksi 2024", "url": "https://www.bkn.go.id/wp-content/uploads/2025/06/LKj_PPSS_2024.pdf", "accessed_at": "2026-11-06", "publisher": "BKN", "research_anchor": "Bab_0#0.3.4" },
    { "title": "Pengumuman Jadwal SKD CPNS BKN TA 2024", "url": "https://www.bkn.go.id/wp-content/uploads/2024/10/00-Pengumuman-Jadwal-SKD-CPNS-BKN-T.A.-2024.pdf", "accessed_at": "2026-11-06", "publisher": "BKN", "research_anchor": "Bab_0#0.3.6" },
    { "title": "KepmenPANRB No. 321 Tahun 2024", "url": "https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-321-tahun-2024-tentang-1851", "accessed_at": "2026-11-06", "publisher": "KemenPANRB", "research_anchor": "Bab_0#0.3.6" },
    { "title": "PermenPANRB No. 6 Tahun 2024", "url": "https://www.bkn.go.id/wp-content/uploads/2024/08/2024permenpanrb-Pengadaan-CASN-.pdf", "accessed_at": "2026-11-06", "publisher": "KemenPANRB", "research_anchor": "Bab_0#0.3.7" }
  ]
}
```

> Catatan: nilai `mini_test`, `diagnostik`, `sampling`, dan `ui` adalah **rancangan latihan** (R-14, asumsi A-06 PRD), bukan bagian ketentuan resmi; UI memberi label demikian.

### 4.13 Profil SKB (`content/config/skb-profiles/*.json`)

```ts
interface SkbProfile {
  skb_profile_id: string;               // 'skb-...'
  title: string;
  origin: ProfileOrigin;                // 'historical_example' | 'placeholder' | 'user'
  skd_weight: number;                   // jumlah skd_weight + skb_weight = 1
  skb_weight: number;
  components: SkbComponent[];           // jumlah weight_in_skb = 1
  year_label: string;                   // mis. 'TA 2024 (contoh historis)' atau 'placeholder'
  disclaimer: string;                   // wajib: format asli ditentukan instansi (R-06)
  confidence: Confidence;
  last_verified: DateISO;
  sources: SourceRef[];
}
interface SkbComponent {
  component_id: string;                 // unik di dalam profil
  kind: SkbComponentKind;
  label: string;
  weight_in_skb: number;                // 0..1
  cat?: {                               // hanya untuk kind = 'cat_skb'
    question_count: number;
    duration_minutes: number;
    score_scale_max: number;            // skor 0..score_scale_max = benar/total x score_scale_max (asumsi, SPEC-CAT §11)
    topic_filter: string[] | null;      // topic_id SKB IT; null = semua
  };
}
```

**Profil placeholder (CAT saja, angka latihan):**

```json
{
  "skb_profile_id": "skb-it-latihan-placeholder",
  "title": "Latihan CAT SKB IT (placeholder)",
  "origin": "placeholder",
  "skd_weight": 0.4,
  "skb_weight": 0.6,
  "components": [
    { "component_id": "cat", "kind": "cat_skb", "label": "CAT SKB IT", "weight_in_skb": 1, "cat": { "question_count": 50, "duration_minutes": 60, "score_scale_max": 100, "topic_filter": null } }
  ],
  "year_label": "placeholder — bukan format resmi",
  "disclaimer": "Format SKB ditentukan instansi pembuka formasi. Angka pada profil ini hanya pengaturan latihan, bukan ketentuan resmi.",
  "confidence": "uncertain",
  "last_verified": "2026-11-07",
  "sources": []
}
```

**Profil contoh historis (komposit):**

```json
{
  "skb_profile_id": "skb-contoh-kemenko-ekon-ta2024",
  "title": "Contoh historis — Kemenko Perekonomian TA 2024",
  "origin": "historical_example",
  "skd_weight": 0.4,
  "skb_weight": 0.6,
  "components": [
    { "component_id": "cat", "kind": "cat_skb", "label": "CAT SKB", "weight_in_skb": 0.5, "cat": { "question_count": 50, "duration_minutes": 60, "score_scale_max": 100, "topic_filter": null } },
    { "component_id": "assessment", "kind": "assessment", "label": "Assessment", "weight_in_skb": 0.25 },
    { "component_id": "praktik", "kind": "praktik", "label": "Praktik kerja", "weight_in_skb": 0.25 }
  ],
  "year_label": "TA 2024 (contoh historis)",
  "disclaimer": "Contoh historis dari pengumuman instansi; bukan jaminan berlaku pada periode lain. Jumlah soal dan durasi CAT pada profil ini adalah angka latihan.",
  "confidence": "verified",
  "last_verified": "2026-11-06",
  "sources": [{ "title": "Pengumuman CPNS Kemenko Perekonomian 2024", "url": "https://rekrutmen.ekon.go.id/assets/downloads/cpns/Pengumuman%201%20Seleksi%20CPNS%20Ekon%20TA%202024.pdf", "accessed_at": "2026-11-06", "publisher": "Kemenko Perekonomian", "research_anchor": "Bab_0#0.3.11" }]
}
```

Profil contoh Kemenkes (CAT 0,5 dan praktik 0,5 dari SKB) mengikuti pola yang sama.

### 4.14 Manifest konten (`content/manifest.json`)

```ts
interface ContentManifest {
  content_version: string;               // 'YYYY.MM.DD+<hash8>'
  content_schema_version: number;
  min_app_version: string;               // semver
  built_at: DateTimeISO;
  files: ManifestFile[];
  counts: {
    modules: number;
    topics: number;
    questions: { skd_twk: number; skd_tiu_verbal: number; skd_tiu_numerik: number; skd_tiu_figural: number; skd_tkp: number; skb_it: number; panduan: number };
    flashcards: number;
    labs: number;
  };
  retired_ids: string[];
}
interface ManifestFile {
  path: string;                          // relatif terhadap dist/content/
  bytes: number;
  sha256: string;                        // heksadesimal huruf kecil
  kind: 'topics' | 'modules' | 'questions' | 'qindex' | 'flashcards' | 'meta' | 'config' | 'search' | 'figural';
  module_id?: string;
  topic_id?: string;
}
```

---

## 5. Skema data pengguna (IndexedDB)

Setiap store pada ARCHITECTURE §8.2. Kunci dan indeks di bawah **mengganti** deskripsi singkat di ARCHITECTURE bila berbeda.

### 5.1 `meta`

```ts
interface MetaRecord { key: string; value: unknown } // kunci baku:
// 'data_schema_version': number
// 'active_content_version': string
// 'active_manifest': ContentManifest
// 'device_id': Uuid
// 'first_run_at': EpochMs
// 'last_export_at': EpochMs | null
// 'last_seen_app_version': string
// 'pomodoro_state': { phase, phase_deadline_at, cycle, started_at } | null   (SPEC-ANALYTICS §7.3)
```

### 5.2 `settings` (kunci `'app'`)

```ts
interface Settings {
  theme: ThemeSetting;                         // default 'system'
  font_scale: 'kecil' | 'normal' | 'besar' | 'sangat_besar'; // 0.9 | 1 | 1.15 | 1.3
  reduce_motion: 'system' | 'on' | 'off';
  mastery_threshold: { correct: number; of: number };        // default {4,5}
  default_formation_category: FormationCategory;             // default 'umum'
  default_exam_profile_id: string;                           // default 'skd-ta2024'
  default_skb_profile_id: string;                            // default 'skb-it-latihan-placeholder'
  hide_estimator: boolean;                                   // default false
  exclude_reported_questions: boolean;                       // default false
  instant_feedback_default: boolean;                         // default true (latihan)
  show_timer_in_practice: boolean;                           // default false
  search_include_questions: boolean;                         // default false
  export_reminder_days: number;                              // default 7
  sound_enabled: boolean;                                    // default false
  pomodoro: { focus_minutes: number; short_break_minutes: number; long_break_minutes: number; cycles_before_long: number };
  new_srs_per_day: number;                                   // default 20
  max_reviews_per_day: number;                               // default 100
  streak_rest_day_enabled: boolean;                          // default true
  persist_requested: boolean;
}
```

### 5.3 `profile` (kunci `'me'`)

```ts
interface UserProfile {
  onboarding_completed_at: EpochMs | null;
  target_positions: TargetPosition[];
  skb_track_enabled: boolean;                  // true bila target_positions bukan hanya 'belum_tahu' atau diaktifkan manual
  test_date: DateISO | null;                   // diisi pengguna (R-07); tidak pernah diasumsikan
  daily_minutes: number;                       // default 60
  formation_category: FormationCategory;       // default 'umum'
  degree_program_name: string | null;          // nama prodi ijazah (untuk F08-AC4); opsional
}
```

### 5.4 `topic_progress` (kunci `topic_id`; indeks `module_id`, `status`)

```ts
interface TopicProgress {
  topic_id: string;
  module_id: string;
  status: TopicStatus;
  last_component: string | null;               // komponen terakhir dibuka
  scroll_anchor: string | null;                // posisi baca
  started_at: EpochMs | null;
  mastered_at: EpochMs | null;
  skipped_at: EpochMs | null;
  mastery_attempts: { session_id: string; correct: number; of: number; at: EpochMs }[];
  best_mastery: { correct: number; of: number } | null;
  updated_at: EpochMs;
}
```

### 5.5 `sessions` (kunci `session_id`; indeks `mode`, `status`, `started_at`)

```ts
interface Session {
  session_id: Uuid;
  mode: SessionMode;
  status: SessionStatus;
  finish_reason: FinishReason | null;
  exam_kind: ExamKind | null;                  // null untuk latihan/kuis/ulangan
  exam_profile_id: string | null;
  exam_profile_snapshot: ExamProfile | null;   // salinan lengkap saat mulai (F05-AC11)
  skb_profile_id: string | null;
  skb_profile_snapshot: SkbProfile | null;
  formation_category: FormationCategory | null;
  content_version: string;
  topic_id: string | null;                     // untuk kuis_penguasaan / latihan per topik
  filters: PracticeFilters | null;
  rng_seed: number;                            // uint32; urutan soal dapat direproduksi
  started_at: EpochMs;
  deadline_at: EpochMs | null;                 // null bila tanpa batas waktu
  time_policy: 'hard' | 'soft' | 'none';
  finished_at: EpochMs | null;
  current_index: number;                       // 0-based
  items: SessionItem[];
  result: SessionResult | null;                // terisi saat selesai; final (ARCHITECTURE §8.6)
  show_instant_feedback: boolean;
  updated_at: EpochMs;
}

interface PracticeFilters {
  difficulties: Difficulty[];
  subtests: Subtest[];
  only: 'semua' | 'salah' | 'ragu' | 'belum_dikerjakan';
  question_count: number;
}

interface SessionItem {
  position: number;                            // 1-based
  question_id: string;
  revision: number;
  key_revision: number;
  subtest: Subtest | null;
  topic_id: string;
  option_order: OptionId[];                    // urutan tampil setelah pengacakan
  selected_option_id: OptionId | null;
  doubt: boolean;                              // tanda ragu-ragu
  time_spent_ms: number;                       // terakumulasi saat soal tampil dan halaman terlihat
  first_answered_at: EpochMs | null;
  last_changed_at: EpochMs | null;
  answer_changes: number;
  visits: number;
}
// nav_status diturunkan (tidak disimpan): doubt -> 'ragu'; selain itu selected -> 'terjawab'; selain itu 'kosong'

interface SessionResult {
  scored_at: EpochMs;
  subtest_scores: Partial<Record<Subtest, {
    question_count: number; answered: number; blank: number; correct: number | null; // correct null untuk TKP
    score: number; max_score: number;
  }>>;
  total_score: number;
  total_max: number;
  category_result: CategoryResult | null;      // hanya simulasi SKD dengan profil
  skb_result: { score_100: number; correct: number; total: number } | null;
  duration_used_ms: number;
  doubt_count: number;
}

interface CategoryResult {
  formation_category: FormationCategory;
  met: boolean;
  checks: { key: 'twk' | 'tiu' | 'tkp' | 'cumulative'; threshold: number; value: number; pass: boolean }[];
  special_warning: boolean;
}
```

### 5.6 `attempts` (kunci `[session_id, question_id, n]`; indeks `question_id`, `topic_id`, `answered_at`)

Satu catatan per butir **setelah sesi dinilai** (jawaban akhir), ditulis dalam transaksi penilaian (ARCHITECTURE §8.3).

```ts
interface Attempt {
  session_id: Uuid;
  question_id: string;
  n: number;                                   // 1 (satu catatan per sesi per soal; n untuk masa depan)
  revision: number;
  key_revision: number;
  topic_id: string;
  subtest: Subtest | null;
  tiu_area: TiuArea | null;
  difficulty: Difficulty;
  mode: SessionMode;
  selected_option_id: OptionId | null;         // null = kosong
  correct: boolean | null;                     // null bila kosong (dihitung sebagai bukan benar pada akurasi); TKP: score === max
  score: number;
  max_score: number;
  performance_ratio: number;                   // 0..1: benar_salah 1/0; tkp score/5; kosong 0
  time_spent_ms: number;
  doubt: boolean;
  answered_at: EpochMs;
}
```

### 5.7 `srs_items` (kunci `item_id`; indeks `due_date`, `kind`, `topic_id`)

```ts
interface SrsItem {
  item_id: string;                             // 'question:<question_id>' atau 'card:<card_id>'
  kind: 'question' | 'card';
  ref_id: string;                              // question_id atau card_id
  topic_id: string;
  state: 'baru' | 'belajar' | 'ulang' | 'dikuasai';
  ease_factor: number;                         // 1.3..2.8
  interval_days: number;                       // 0 untuk baru
  repetitions: number;                         // berturut-turut berhasil
  lapses: number;
  due_date: DateISO;                           // tanggal kalender lokal; stabil terhadap perubahan zona waktu
  last_reviewed_at: EpochMs | null;
  last_grade: 0 | 1 | 2 | 3 | null;            // 0 Lagi, 1 Sulit, 2 Baik, 3 Mudah
  created_at: EpochMs;
  suspended: boolean;
}
```

### 5.8 `error_bank` (kunci `question_id`; indeks `last_wrong_at`, `status`)

```ts
interface ErrorBankItem {
  question_id: string;
  topic_id: string;
  subtest: Subtest | null;
  reasons: ('salah' | 'ragu' | 'lambat' | 'kosong')[];
  first_added_at: EpochMs;
  last_wrong_at: EpochMs | null;
  wrong_count: number;
  doubt_count: number;
  slow_count: number;
  blank_count: number;
  correct_streak: number;                      // benar berturut-turut sejak kesalahan terakhir
  status: 'aktif' | 'dikuasai';
  user_note: string | null;
}
```

### 5.9 `formations` (kunci `formation_id`; indeks `recruitment_year`)

```ts
interface FormationRecord {
  formation_id: string;                        // UUID (pengguna) atau 'seed-...'
  origin: 'seed' | 'user';
  recruitment_year: number | null;
  agency_name: string | null;
  position_name: string | null;
  position_level: string | null;
  education_level: string | null;
  accepted_program_studies: string[] | null;
  minimum_gpa: number | null;
  age_rule: string | null;
  special_requirements: string[] | null;
  work_unit: string | null;
  placement_location: string | null;
  vacancy_count: number | null;
  job_description: string | null;
  selection_stages: string[] | null;
  skb_components: string[] | null;
  skb_component_weights: number[] | null;
  service_commitment: string | null;
  official_announcement_url: string | null;
  announcement_date: DateISO | null;
  verified_at: DateISO | null;
  verification_status: 'terverifikasi' | 'belum_terverifikasi' | 'contoh_historis';
  weights_profile: Record<string, number> | null; // bobot worksheet pribadi (Bab 1 §1.3.15), kunci kriteria -> bobot
  worksheet_scores: Record<string, number> | null; // skor pribadi per kriteria 1..5
  personal_notes: string | null;
  created_at: EpochMs;
  updated_at: EpochMs;
}
```

Field pertama 22 identik dengan data model Bab 1 §1.7.E; sisanya tambahan aplikasi. Nilai `null` **tidak pernah** diartikan "tanpa syarat" (R-10).

### 5.10 Store lain

```ts
interface NoteRecord { note_id: Uuid; topic_id: string | null; question_id: string | null; text: string; created_at: EpochMs; updated_at: EpochMs }
// store notes: kunci note_id; indeks topic_id

interface BookmarkRecord { type: 'topic' | 'question' | 'card' | 'glossary'; id: string; created_at: EpochMs }
// store bookmarks: kunci [type, id]

interface ChecklistState {
  checklist_id: string;
  checked: Record<string, boolean>;            // item_id -> centang
  user_items: { item_id: Uuid; text: string; checked: boolean }[];
  hidden_items: string[];                      // item bawaan yang disembunyikan pengguna
  updated_at: EpochMs;
}
// store checklists: kunci checklist_id

interface VerificationCheck { item_id: string; checked: boolean; checked_at: EpochMs | null } // store verification_checks: kunci item_id (uncertainty_id)

interface ReportRecord {
  report_id: Uuid;
  question_id: string | null;
  topic_id: string | null;
  target: 'soal' | 'pembahasan' | 'materi';
  anchor: string | null;                       // komponen/paragraf bila target materi
  content_version: string;
  revision: number | null;
  reason: ReportReason;
  note: string;
  created_at: EpochMs;
  status: 'baru' | 'diekspor';
}
// store reports: kunci report_id; indeks question_id

interface StudyLogDay {
  date: DateISO;                               // kunci
  focus_minutes: number;
  activities: { type: 'topic' | 'practice' | 'simulation' | 'review' | 'lab' | 'flashcard'; ref: string | null; minutes: number }[];
  questions_answered: number;
  pomodoros_completed: number;
  rest_day: boolean;                           // hari libur yang tidak memutus streak
}

interface WeeklyReview {
  week_start: DateISO;                         // kunci; Senin lokal
  auto: {
    accuracy: Partial<Record<'twk' | 'tiu_verbal' | 'tiu_numerik' | 'tiu_figural' | 'tkp', number | null>>;
    avg_seconds_per_question: number | null;
    blank_count: number;
  };
  manual: {
    coding_exercises_done: number | null;
    sql_queries_ok: number | null;
    it_mini_cases_done: number | null;
    avg_sleep_hours: number | null;
    next_week_focus: string | null;
  };
  actions: Record<string, string>;             // indikator -> tindakan
  updated_at: EpochMs;
}
// store weekly_reviews: kunci week_start

interface PlanRecord {
  plan_id: Uuid;
  kind: 'template' | 'adaptif';
  plan_template_id: string | null;
  start_date: DateISO;
  test_date: DateISO | null;
  status: 'aktif' | 'selesai' | 'diganti';
  days: { date: DateISO; day: number | null; tasks: { task_id: string; label: string; track: 'skd' | 'skb_it' | 'umum'; est_minutes: number; link: PlanLink; done: boolean; done_at: EpochMs | null }[] }[];
  adaptation_log: { at: EpochMs; reason: string; summary: string }[];
  created_at: EpochMs;
  updated_at: EpochMs;
}
// store plans: kunci plan_id; indeks status

interface LogEntry { id: number; at: EpochMs; level: 'info' | 'warn' | 'error'; code: string; message: string } // store logs: kunci auto-increment; indeks at
```

Store `custom_exam_profiles` menyimpan `ExamProfile` (`origin: 'user'`), `custom_skb_profiles` menyimpan `SkbProfile` (`origin: 'user'`), `info_entries` menyimpan `InfoEntry` (`origin: 'user'`), dan `lab_progress` (kunci `lab_id`) menyimpan:

```ts
interface LabProgress {
  lab_id: string;
  self_scores: Record<string, number>;         // criterion_id -> skor
  total_score: number;
  max_score: number;
  notes: string | null;
  completed_at: EpochMs | null;
  attempts: { at: EpochMs; total_score: number }[];
}
```

### 5.11 Daftar store final (menggantikan ARCHITECTURE §8.2 bila berbeda)

`meta`, `settings`, `profile`, `topic_progress`, `sessions`, `attempts`, `srs_items`, `error_bank`, `notes`, `bookmarks`, `checklists`, `plans`, `custom_exam_profiles`, `custom_skb_profiles`, `formations`, `reports`, `info_entries`, `verification_checks`, `study_log`, `weekly_reviews`, `lab_progress`, `logs`.

---

## 6. Contoh data pengguna

**Sesi simulasi berjalan (dipotong ke dua butir; berkas nyata memuat seluruh `items`):**

```json
{
  "session_id": "5b0a7b1e-6d0f-4f1a-9a5e-0c2e7a1f9d11",
  "mode": "ujian_penuh",
  "status": "berjalan",
  "finish_reason": null,
  "exam_kind": "skd",
  "exam_profile_id": "skd-ta2024",
  "exam_profile_snapshot": null,
  "skb_profile_id": null,
  "skb_profile_snapshot": null,
  "formation_category": "umum",
  "content_version": "2026.11.07+a1b2c3d4",
  "topic_id": null,
  "filters": null,
  "rng_seed": 3141592653,
  "started_at": 1793000000000,
  "deadline_at": 1793006000000,
  "time_policy": "hard",
  "finished_at": null,
  "current_index": 1,
  "items": [
    {
      "position": 1,
      "question_id": "q-twk-01-pancasila-001",
      "revision": 1,
      "key_revision": 1,
      "subtest": "twk",
      "topic_id": "twk-01-pancasila",
      "option_order": ["c", "a", "d", "e", "b"],
      "selected_option_id": "d",
      "doubt": false,
      "time_spent_ms": 31200,
      "first_answered_at": 1793000031000,
      "last_changed_at": 1793000031000,
      "answer_changes": 0,
      "visits": 1
    },
    {
      "position": 2,
      "question_id": "q-tkp-01-berakhlak-002",
      "revision": 1,
      "key_revision": 1,
      "subtest": "tkp",
      "topic_id": "tkp-01-berakhlak",
      "option_order": ["e", "b", "a", "d", "c"],
      "selected_option_id": null,
      "doubt": true,
      "time_spent_ms": 12000,
      "first_answered_at": null,
      "last_changed_at": 1793000043000,
      "answer_changes": 0,
      "visits": 1
    }
  ],
  "result": null,
  "show_instant_feedback": false,
  "updated_at": 1793000043000
}
```

> `exam_profile_snapshot` berisi salinan lengkap `ExamProfile` pada berkas nyata (diringkas `null` di contoh agar tidak menggandakan §4.12). Validator impor wajib menolak sesi `berjalan` bertanda `exam_profile_snapshot = null` pada mode simulasi (V-41).

**Attempt:**

```json
{
  "session_id": "5b0a7b1e-6d0f-4f1a-9a5e-0c2e7a1f9d11",
  "question_id": "q-twk-01-pancasila-001",
  "n": 1,
  "revision": 1,
  "key_revision": 1,
  "topic_id": "twk-01-pancasila",
  "subtest": "twk",
  "tiu_area": null,
  "difficulty": "sedang",
  "mode": "ujian_penuh",
  "selected_option_id": "d",
  "correct": true,
  "score": 5,
  "max_score": 5,
  "performance_ratio": 1,
  "time_spent_ms": 31200,
  "doubt": false,
  "answered_at": 1793000031000
}
```

**Butir SRS:**

```json
{
  "item_id": "question:q-tiu-numerik-01-berhitung-dasar-004",
  "kind": "question",
  "ref_id": "q-tiu-numerik-01-berhitung-dasar-004",
  "topic_id": "tiu-numerik-01-berhitung-dasar",
  "state": "belajar",
  "ease_factor": 2.3,
  "interval_days": 3,
  "repetitions": 2,
  "lapses": 1,
  "due_date": "2026-11-12",
  "last_reviewed_at": 1793000500000,
  "last_grade": 2,
  "created_at": 1792900000000,
  "suspended": false
}
```

---

## 7. Format berkas ekspor/impor

```ts
interface ExportFile {
  export_version: number;                      // 1
  app_version: string;
  data_schema_version: number;
  content_version: string;                     // versi konten saat ekspor
  exported_at: DateTimeISO;
  device_id: Uuid;
  includes_logs: boolean;
  data: {
    settings: Settings | null;
    profile: UserProfile | null;
    topic_progress: TopicProgress[];
    sessions: Session[];
    attempts: Attempt[];
    srs_items: SrsItem[];
    error_bank: ErrorBankItem[];
    notes: NoteRecord[];
    bookmarks: BookmarkRecord[];
    checklists: ChecklistState[];
    plans: PlanRecord[];
    custom_exam_profiles: ExamProfile[];
    custom_skb_profiles: SkbProfile[];
    formations: FormationRecord[];
    reports: ReportRecord[];
    info_entries: InfoEntry[];
    verification_checks: VerificationCheck[];
    study_log: StudyLogDay[];
    weekly_reviews: WeeklyReview[];
    lab_progress: LabProgress[];
    logs?: LogEntry[];
  };
}
```

**Aturan:**

1. Berkas **tidak** memuat konten kursus atau `meta` internal (`active_manifest`, dsb.).
2. **Laporan jawaban keliru** dapat diekspor sebagai berkas terpisah (`cpns-reports-<tanggal>.json`) berisi `{export_version, content_version, reports: ReportRecord[]}`; setelah ekspor, `status` menjadi `diekspor` (F20-AC2, F20-AC4).
3. Nama berkas: `cpns-backup-YYYYMMDD-HHmm.json` (`.gitignore` menutupinya, ARCHITECTURE §15.6).
4. **Aturan gabung** (mode "Gabungkan"), per store:

| Store | Kunci tabrakan | Penyelesaian |
|---|---|---|
| `settings`, `profile` | tunggal | Nilai berkas menggantikan hanya bila `updated_at` berkas lebih baru; bila tidak ada `updated_at`, pertahankan lokal |
| `topic_progress` | `topic_id` | Status lebih tinggi menang (`dikuasai` > `dilewati` > `sedang_dipelajari` > `belum_mulai`); `mastery_attempts` digabung unik |
| `sessions` | `session_id` | Tidak bertabrakan (UUID); keduanya dipertahankan. Sesi `berjalan` dari berkas **tidak** dihidupkan: diubah menjadi `dibatalkan` dengan `finish_reason: 'dibatalkan'` |
| `attempts` | `[session_id, question_id, n]` | Dipertahankan bila belum ada |
| `srs_items`, `error_bank` | kunci item | Pilih yang `last_reviewed_at`/`last_wrong_at` lebih baru |
| `notes` | `note_id` | `updated_at` lebih baru menang |
| `bookmarks` | `[type, id]` | Gabungan |
| `checklists` | `checklist_id` | `updated_at` lebih baru menang |
| `plans` | `plan_id` | `updated_at` lebih baru menang; paling banyak satu `aktif` (yang `updated_at`-nya terbaru) |
| `formations`, `info_entries`, profil kustom | id | `updated_at` lebih baru menang |
| `reports` | `report_id` | Gabungan |
| `verification_checks` | `item_id` | Yang `checked_at` lebih baru menang |
| `study_log`, `weekly_reviews` | `date` / `week_start` | Jumlahkan `focus_minutes`, `questions_answered`, `pomodoros_completed`; gabung `activities`; `rest_day` = OR |
| `lab_progress` | `lab_id` | Skor tertinggi menang; `attempts` digabung |

5. Mode **Ganti semua**: kosongkan store pengguna lalu muat isi berkas dalam satu transaksi.
6. Impor berkas dengan `export_version` lebih tinggi dari yang didukung ditolak dengan pesan "perbarui aplikasi".

---

## 8. Relasi, integritas, dan kebijakan versi konten

1. **Rujukan hanya lewat ID.** `question_id`, `topic_id`, `card_id`, `lab_id`, `checklist_id`, `uncertainty_id` tidak pernah dipakai ulang untuk isi yang berbeda (`retired-ids.json`).
2. **Rujukan yang hilang:** bila ID pada data pengguna tidak ada di konten aktif (dan ada di `retired_ids`), tampilkan penanda "dihapus"; bila tidak ada di mana pun (konten belum terunduh), tunggu `ContentSync` dan jangan menghapus data pengguna.
3. **Analitik** mengabaikan `Attempt` yang `key_revision` lebih kecil dari `key_revision` soal saat ini (kunci/opsi berubah) tetapi tetap menampilkannya pada riwayat sesi (SPEC-ANALYTICS §2.4).
4. **Skor sesi final.** `SessionResult` tidak pernah dihitung ulang dari konten baru.
5. **Penghapusan berantai:** menghapus catatan formasi/catatan/dll. tidak menghapus data lain; menghapus data pengguna ("reset") menghapus seluruh store pengguna kecuali `meta.device_id`.

---

## 9. Aturan validasi (dipakai skrip build, impor, dan uji)

`Sev` = tingkat keparahan: **E** menggagalkan build/impor; **W** peringatan terlapor (tidak menggagalkan kecuali ditandai).

| ID | Aturan | Sev | Metrik PRD |
|---|---|---|---|
| V-01 | Setiap berkas konten lolos skema Valibot masing-masing | E | M-02 |
| V-02 | Pola ID sesuai PRD §12.3; unik di seluruh konten; tidak ada di `retired-ids.json` | E | M-02 |
| V-03 | `topic_id` pada soal ada di katalog; `scope` soal = `scope` topik; `subtest` konsisten dengan topik | E | M-02 |
| V-04 | `tiu_area` terisi iff `subtest = 'tiu'`; `subtest = null` iff `scope = 'panduan'` | E | M-02 |
| V-05 | `origin = 'original'` pada setiap soal | E | R-13 |
| V-06 | Blok nomor: `bank` 001–899, `example` 900–909, `mastery` 910–919 | E | — |
| V-07 | Jumlah opsi 4–5 (`benar_salah`) atau tepat 5 (`tkp_bobot`); `option_id` berurutan tanpa lompat | E | M-02 |
| V-08 | `answer_key` ada di `options`; `tkp_bobot`: `score` permutasi 1–5, `answer_key` bernilai 5 | E | M-02 |
| V-09 | `explanation.summary` tidak kosong; `per_option` memuat semua `option_id` dan tiap teks tidak kosong | E | M-03 |
| V-10 | `tiu_area = 'numerik'` ⇒ `explanation.steps` tidak kosong dan `verification.method = 'script'` dengan `solver_id` terdaftar | E | M-04 |
| V-11 | `tiu_area = 'figural'` ⇒ `figural_meta` lengkap, setiap `figure.svg_path` ada, SVG lolos sanitasi, `alt` tidak kosong | E | M-05 |
| V-12 | `subtest = 'tkp'` ⇒ `tkp_meta` lengkap | E | M-03 |
| V-13 | Teks opsi tidak merujuk opsi lain (pola: "semua (jawaban )?di atas", "kecuali [a-e]", "[a-e] dan [a-e] benar", dst.) | E | M-02 |
| V-14 | `regulation_dependent = true` ⇒ `regulation_year` terisi, `source_refs` ≥ 1, `confidence` ≠ `not_found` | E | M-07 |
| V-15 | Setiap `SourceRef.accessed_at` (bila ada URL) berformat `DateISO` dan ≤ tanggal build | E | M-07 |
| V-16 | `last_verified` ≤ tanggal build | E | M-07 |
| V-17 | `key_revision` ≤ `revision`; keduanya bilangan bulat ≥ 1 | E | — |
| V-18 | Duplikat: teks `stem` ternormalisasi identik dalam subtes yang sama ditolak; kemiripan n-gram ≥ 0,85 dilaporkan | E / W | M-06 |
| V-19 | `stem` tidak memuat HTML mentah; Markdown-lite valid | E | NFR-10 |
| V-20 | Topik: tepat sembilan H2 baku berurutan; `worked_example_ids` dan `mastery_quiz_ids` merujuk soal yang ada dengan `usage` yang sesuai (3–5 contoh; tepat 5 kuis) | E | M-01 |
| V-21 | `topics.json` mencakup 48 topik PRD §6.2; tiap topik memiliki berkas konten | E | M-01 |
| V-22 | Kuota: jumlah soal `bank` per topik ≥ `question_targets.min_mvp` (R1) / `total` (target rilis penuh); distribusi kesulitan dalam ±10 poin dari SPEC topik | W (E pada tag rilis) | M-08 |
| V-23 | Setiap subtopik di blok SPEC topik memiliki ≥ 1 soal | W | — |
| V-24 | Flashcard: `front` dan `back` tidak kosong; ≤ 1 konsep; tautan topik valid | E | — |
| V-25 | Glosarium/FAQ: ID unik; `related_topic_ids`/`topic_ids` valid | E | — |
| V-26 | Checklist: `warning_text` tidak kosong; `item_id` unik | E | R-15 |
| V-27 | Profil Ujian: `max_score` = `question_count` × poin per soal; jumlah soal total = jumlah subtes; kategori `umum` ada; `skd_weight + skb_weight = 1` | E | R-01…R-05 |
| V-28 | Profil SKB: `Σ weight_in_skb = 1`; `skd_weight + skb_weight = 1`; `disclaimer` tidak kosong | E | R-06 |
| V-29 | `eligible_for_exam` diturunkan: `usage = 'bank'` ∧ `confidence = 'verified'` ∧ `scope` sesuai | E | — |
| V-30 | Template rencana: `days.length = days_total`; `task_id` unik; tiap `link` valid (topik/lab/rute ada) | E | — |
| V-31 | Lab: `safety_notice` terisi untuk lab bertema keamanan jaringan/sistem (daftar `lab_id` ditandai `requires_safety_notice` pada katalog); `rubric` ≥ 2 kriteria | E | R-12 |
| V-32 | Konten hasil kompilasi tidak mengandung `<script`, `on*=`, `javascript:` (pindai HTML) | E | NFR-10 |
| V-33 | Kolam simulasi mencukupi (PRD §6.3): jumlah soal `eligible_for_exam` ≥ 3× kebutuhan subtes pada R1 | E (pada tag R1) | M-08 |
| V-34 | Semua `research_anchor` merujuk berkas dan bagian yang ada di `/research` | W | NFR-13 |
| V-41 | (impor/uji) Sesi `berjalan` pada mode simulasi memiliki `exam_profile_snapshot`/`skb_profile_snapshot` yang sah | E | F05-AC11 |
| V-42 | (impor) Tidak ada `session_id` ganda; `current_index` dalam rentang; `deadline_at` ≥ `started_at` | E | NFR-14 |
| V-43 | (impor) `export_version` didukung; `data_schema_version` ≤ versi aplikasi | E | F22-AC2 |

Setiap aturan memiliki **fixture negatif** di `tests/fixtures/content-invalid/` (TEST-PLAN §6).

---

## 10. Asumsi dan pertanyaan terbuka (dokumen ini)

| ID | Asumsi | Dampak |
|---|---|---|
| DS-A1 | Jumlah opsi: soal TWK/TIU/SKB memiliki 4–5 opsi (default penulisan 5); soal TKP tepat 5 opsi dengan skor 1–5 unik. Research Pack tidak menetapkan jumlah opsi resmi; contoh di Research Pack memakai A–D. | Skema, penulisan soal, antarmuka |
| DS-A2 | Skor TKP per opsi yang unik (1–5, satu opsi bernilai 5) adalah **rancangan latihan** (R-08), bukan tabel resmi. | Label UI, TKP |
| DS-A3 | Skala skor CAT SKB = benar/total × `score_scale_max` (default 100); skala asli instansi tidak diketahui. | SKB, kalkulator |
| DS-A4 | `ExamProfile` per tahun (`skd-ta2024`) memuat semua kategori; ID tidak memuat kategori (revisi dari contoh `skd-ta2024-umum` pada PRD; PRD diperbarui). | PRD, SPEC-CAT |
| DS-A5 | Penomoran khusus soal `example`/`mastery` (900–919) untuk menjaga ID stabil. | Pipeline |
| DS-A6 | `due_date` SRS memakai tanggal kalender lokal (bukan epoch) agar stabil terhadap perubahan zona waktu (F12-AC5). | SRS |

**Pertanyaan terbuka:** tidak ada yang menghalangi pembangunan; keputusan DS-A1…DS-A6 mengikuti default di atas kecuali pemilik produk mengubahnya.

---

## 11. Keterkaitan dengan dokumen lain

| Dokumen | Diwarisi dari DATA-SCHEMA |
|---|---|
| `SPEC-CAT.md` | `ExamProfile`, `SkbProfile`, `Session`, `SessionItem`, `SessionResult`, `CategoryResult` (§4.12, §4.13, §5.5) |
| `SPEC-ANALYTICS.md` | `Attempt`, `SrsItem`, `ErrorBankItem`, `StudyLogDay`, `WeeklyReview`, `PlanRecord`, `PlanTemplate` (§4.8, §5.6–5.10) |
| `UX-SPEC.md` | `Settings`, `NavStatus`, `Confidence`, `ChecklistTemplate`, `InfoEntry`, `FormationRecord` |
| `CONTENT-PIPELINE.md` | Skema sumber (§4), aturan kompilasi (§1.4), aturan validasi V-01…V-34 (§9), format topik (§4.2), blok nomor (§4.2) |
| `TEST-PLAN.md` | Fixture contoh (§4.4.4, §6), aturan V-xx beserta fixture negatif, aturan gabung impor (§7) |
| `ROADMAP.md` | Urutan implementasi skema → repositori → pipeline |
| `CLAUDE.md` | Konvensi §1, aturan "satu sumber kebenaran skema" |

---

**Akhir DATA-SCHEMA.md.** Dokumen berikutnya: `SPEC-CAT.md`.
