import { JSX, ComponentChildren } from 'preact';

export interface CardProps {
  children: ComponentChildren;
  title?: string;
  subtitle?: string;
  action?: ComponentChildren;
  className?: string;
  onClick?: () => void;
}

export function Card({
  children,
  title,
  subtitle,
  action,
  className = '',
  onClick,
}: CardProps): JSX.Element {
  return (
    <div
      className={`card ${onClick ? 'card-clickable' : ''} ${className}`.trim()}
      onClick={onClick}
    >
      {(title || subtitle || action) && (
        <div className="card-header">
          <div>
            {title && <h3 className="card-title font-semibold">{title}</h3>}
            {subtitle && <p className="card-subtitle text-muted text-sm">{subtitle}</p>}
          </div>
          {action && <div className="card-action">{action}</div>}
        </div>
      )}
      <div className="card-body">{children}</div>
    </div>
  );
}

