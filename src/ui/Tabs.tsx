import { JSX } from 'preact';

export interface TabItem {
  id: string;
  label: string;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onSelect: (id: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onSelect, className = '' }: TabsProps): JSX.Element {
  const handleKeyDown = (e: JSX.TargetedKeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let targetIndex = currentIndex;
    if (e.key === 'ArrowRight') {
      targetIndex = (currentIndex + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      targetIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      targetIndex = 0;
    } else if (e.key === 'End') {
      targetIndex = tabs.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    onSelect(tabs[targetIndex].id);
  };

  return (
    <div role="tablist" className={`tabs-list ${className}`.trim()}>
      {tabs.map((tab, idx) => {
        const isSelected = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            role="tab"
            id={`tab-btn-${tab.id}`}
            aria-selected={isSelected ? 'true' : 'false'}
            aria-controls={`tabpanel-${tab.id}`}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`tab-btn ${isSelected ? 'is-active' : ''}`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

