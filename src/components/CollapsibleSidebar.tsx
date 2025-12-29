// CollapsibleSidebar.tsx - Collapsible sidebar with measurement list
import { memo, useCallback } from 'react';
import type { Measurement } from '../systems/MeasurementSystem';

export interface CollapsibleSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  measurements: Measurement[];
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onHover: (id: string | null) => void;
}

const CollapsibleSidebar = memo<CollapsibleSidebarProps>(
  ({ isOpen, onToggle, measurements, selectedId, hoveredId, onSelect, onDelete, onHover }) => {
    const formatPoint = useCallback((point: { x: number; y: number; z: number }) => {
      return `(${point.x.toFixed(2)}, ${point.y.toFixed(2)})`;
    }, []);

    return (
      <aside className={`collapsible-sidebar ${isOpen ? '' : 'collapsed'}`}>
        {/* Toggle Button */}
        <button
          className="sidebar-toggle"
          onClick={onToggle}
          aria-label={isOpen ? 'Close sidebar' : 'Open sidebar'}
          aria-expanded={isOpen}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Header */}
        <div className="sidebar-header">
          <h3 className="sidebar-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 12h4m4 0h4m4 0h4" />
              <path d="M6 8v8M14 8v8" />
            </svg>
            Measurements
          </h3>
          {measurements.length > 0 && (
            <span className="sidebar-count">{measurements.length}</span>
          )}
        </div>

        {/* Content */}
        <div className="sidebar-content">
          {measurements.length === 0 ? (
            <div className="sidebar-empty">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 12h4m4 0h4m4 0h4" />
                <path d="M6 8v8M14 8v8" />
              </svg>
              <p>No measurements yet</p>
              <p className="hint">Use the measure tool to create measurements</p>
            </div>
          ) : (
            <div className="measurement-list">
              {measurements.map((measurement, index) => (
                <div
                  key={measurement.id}
                  className={`measurement-item ${selectedId === measurement.id ? 'selected' : ''} ${hoveredId === measurement.id ? 'highlighted' : ''}`}
                  onClick={() => onSelect(measurement.id)}
                  onMouseEnter={() => onHover(measurement.id)}
                  onMouseLeave={() => onHover(null)}
                >
                  <div className="measurement-header">
                    <span className="measurement-index">#{index + 1}</span>
                    <span className="measurement-distance">{measurement.distance.toFixed(2)} m</span>
                    <button
                      className="measurement-delete"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(measurement.id);
                      }}
                      title="Delete measurement"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                  <div className="measurement-details">
                    <div className="measurement-point">
                      <span className="point-label">From</span>
                      <span className="point-value">{formatPoint(measurement.startPoint)}</span>
                    </div>
                    <div className="measurement-point">
                      <span className="point-label">To</span>
                      <span className="point-value">{formatPoint(measurement.endPoint)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    );
  }
);

CollapsibleSidebar.displayName = 'CollapsibleSidebar';

export default CollapsibleSidebar;
