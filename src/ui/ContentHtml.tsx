import { JSX } from 'preact';

export interface ContentHtmlProps {
  html: string;
  className?: string;
  tag?: 'div' | 'span' | 'section' | 'article';
}

/**
 * Satu-satunya komponen yang diizinkan menggunakan dangerouslySetInnerHTML (NF-12, ARCH §12.1).
 * Hanya menerima string HTML yang sudah disanitasi saat proses build konten.
 */
export function ContentHtml({ html, className, tag = 'div' }: ContentHtmlProps): JSX.Element {
  const Tag = tag;
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
