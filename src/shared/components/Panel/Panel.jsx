import { useEffect, useRef } from 'react';
import './Panel.css';

const FOCUSABLE = 'button:not(:disabled), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/** On narrow screens the panel covers the app and behaves as a modal dialog. */
export const isNarrow = () => window.matchMedia?.('(max-width: 768px)').matches ?? false;

/**
 * Sliding side panel used by Learn and Challenge. Closed panels are inert. Focus
 * moves into the panel on opening and returns on closing. Tab is trapped only
 * when the panel covers the app; on wide screens the app stays usable beside it.
 */
export default function Panel({ side = 'left', isOpen, onClose, title, icon, accentColor, children }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const opener = document.activeElement;
    const panel = panelRef.current;
    closeRef.current.focus({ preventScroll: true });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !isNarrow()) return;
      const items = [...panel.querySelectorAll(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      // Return focus unless the user has already moved somewhere else.
      if (panel.contains(document.activeElement) || document.activeElement === document.body) {
        opener?.focus?.({ preventScroll: true });
      }
    };
  }, [isOpen, onClose]);

  return (
    <>
      {isOpen && <div className="panel-overlay" onClick={onClose} aria-hidden="true" />}
      <aside
        ref={panelRef}
        className={`panel panel-${side} ${isOpen ? 'open' : ''}`}
        style={{ '--accent-color': accentColor }}
        aria-label={title}
        inert={!isOpen}
      >
        <div className="panel-header">
          <div className="panel-title">
            <span className="panel-icon" aria-hidden="true">{icon}</span>
            <h2>{title}</h2>
          </div>
          <button ref={closeRef} className="panel-close" onClick={onClose} aria-label={`Close ${title}`}>✕</button>
        </div>
        <div className="panel-body">{children}</div>
      </aside>
    </>
  );
}
