import { JSX, ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';

export interface AccordionProps {
  title: string;
  defaultExpanded?: boolean;
  children: ComponentChildren;
  id?: string;
  className?: string;
}

export function Accordion({
  title,
  defaultExpanded = false,
  children,
  id = 'accordion',
  className = '',
}: AccordionProps): JSX.Element {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const contentId = `${id}-content`;
  const headerId = `${id}-header`;

  return (
    <div className={`accordion-container ${className}`.trim()}>
      <h3 className="accordion-heading">
        <button
          type="button"
          id={headerId}
          aria-expanded={isExpanded ? 'true' : 'false'}
          aria-controls={contentId}
          onClick={() => setIsExpanded((prev) => !prev)}
          className="accordion-trigger"
        >
          <span>{title}</span>
          <span className="accordion-icon" aria-hidden="true">
            {isExpanded ? '▲' : '▼'}
          </span>
        </button>
      </h3>
      {isExpanded && (
        <div id={contentId} role="region" aria-labelledby={headerId} className="accordion-panel">
          {children}
        </div>
      )}
    </div>
  );
}

