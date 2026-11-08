import { JSX } from 'preact';
import { useState } from 'preact/hooks';

export interface FigureImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

export function FigureImage({ src, alt, caption, className = '' }: FigureImageProps): JSX.Element {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <figure className={`figure-container ${className}`.trim()}>
      <div className="figure-preview-wrap">
        <img src={src} alt={alt} className="figure-img" />
        <button
          type="button"
          onClick={() => setIsZoomed(true)}
          aria-label="Perbesar diagram"
          className="btn-zoom-trigger"
        >
          🔍 Perbesar
        </button>
      </div>
      {caption && <figcaption className="figure-caption text-muted">{caption}</figcaption>}

      {isZoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau besar: ${alt}`}
          className="modal-overlay"
        >
          <div className="modal-content figure-zoom-dialog">
            <div className="modal-header">
              <span className="modal-title font-medium">Pratinjau Diagram</span>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                aria-label="Tutup tampilan penuh"
                className="btn-icon"
              >
                ✕
              </button>
            </div>
            <div className="figure-zoom-body">
              <img src={src} alt={alt} className="figure-zoomed-img" />
            </div>
            <p className="figure-alt-text text-muted">{alt}</p>
          </div>
        </div>
      )}
    </figure>
  );
}

