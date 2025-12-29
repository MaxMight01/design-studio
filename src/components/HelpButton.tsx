// HelpButton.tsx - Floating help button with controls overlay
import { memo, useState, useCallback } from 'react';

const HelpButton = memo(() => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleHelp = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const closeHelp = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <>
      {/* Help Button */}
      <button
        className="help-button"
        onClick={toggleHelp}
        title="Help & Controls"
        aria-label="Help and controls"
        aria-expanded={isOpen}
      >
        ?
      </button>

      {/* Help Overlay */}
      {isOpen && (
        <div className="help-overlay" onClick={closeHelp}>
          <div className="help-modal" onClick={(e) => e.stopPropagation()}>
            <header className="help-header">
              <h2>Controls & Usage</h2>
              <button className="help-close" onClick={closeHelp} aria-label="Close help">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="20" />
                  <line x1="6" y1="6" x2="18" y2="20" />
                </svg>
              </button>
            </header>

            <div className="help-content">
              {/* Tools */}
              <section className="help-section">
                <h3>Tools</h3>
                <ul>
                  <li><kbd>D</kbd> — Measure Tool (create dimension lines)</li>
                  <li><kbd>C</kbd> — Camera Tool (pan and rotate view)</li>
                </ul>
              </section>

              {/* Measurement */}
              <section className="help-section">
                <h3>Measuring</h3>
                <ul>
                  <li><strong>First click</strong> — Set start point</li>
                  <li><strong>Second click</strong> — Complete measurement</li>
                  <li><kbd>Esc</kbd> — Cancel in-progress measurement</li>
                  <li><kbd>Delete</kbd> — Remove selected measurement</li>
                </ul>
              </section>

              {/* Camera */}
              <section className="help-section">
                <h3>Camera</h3>
                <ul>
                  <li><strong>Left drag</strong> — Rotate view</li>
                  <li><strong>Right drag</strong> — Pan view</li>
                  <li><strong>Scroll</strong> — Zoom in/out</li>
                </ul>
              </section>

              {/* Grid */}
              <section className="help-section">
                <h3>Grid</h3>
                <ul>
                  <li><kbd>Q</kbd> — Decrease grid spacing</li>
                  <li><kbd>E</kbd> — Increase grid spacing</li>
                  <li><strong>X / Y / Z buttons</strong> — Toggle axis visibility</li>
                </ul>
              </section>

              {/* Sidebars */}
              <section className="help-section">
                <h3>Sidebars</h3>
                <ul>
                  <li><strong>Left panel</strong> — Spawn reference objects</li>
                  <li><strong>Right panel</strong> — View and edit measurements</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      )}
    </>
  );
});

HelpButton.displayName = 'HelpButton';

export default HelpButton;
