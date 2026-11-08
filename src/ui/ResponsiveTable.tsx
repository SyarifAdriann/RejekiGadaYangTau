import { JSX, ComponentChildren } from 'preact';

export interface ResponsiveTableProps {
  children: ComponentChildren;
  caption?: string;
  stickyFirstColumn?: boolean;
  className?: string;
}

export function ResponsiveTable({
  children,
  caption,
  stickyFirstColumn = true,
  className = '',
}: ResponsiveTableProps): JSX.Element {
  return (
    <div
      role="region"
      aria-label={caption || 'Tabel Data'}
      tabIndex={0}
      className={`table-responsive ${stickyFirstColumn ? 'sticky-col' : ''} ${className}`.trim()}
    >
      {caption && <div className="sr-only">{caption}</div>}
      {children}
    </div>
  );
}

