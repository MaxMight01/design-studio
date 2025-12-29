// CollapsibleSidebar.tsx - Collapsible sidebar with measurement list
import { memo, useCallback, useState, useRef, useEffect } from 'react';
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
  onUpdateMeasurement?: (id: string, startPoint: { x: number; y: number; z: number }, endPoint: { x: number; y: number; z: number }) => void;
}

// Editable coordinate input component
const CoordinateInput = memo<{
  value: number;
  axis: 'x' | 'y' | 'z';
  onChange: (value: number) => void;
}>(({ value, axis, onChange }) => {
  const [localValue, setLocalValue] = useState(value.toFixed(2));
  const inputRef = useRef<HTMLInputElement>(null);

  // Update local value when prop changes (unless we're editing)
  useEffect(() => {
    if (document.activeElement !== inputRef.current) {
      setLocalValue(value.toFixed(2));
    }
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalValue(e.target.value);
  };

  const handleBlur = () => {
    const parsed = parseFloat(localValue);
    if (!isNaN(parsed)) {
      onChange(parsed);
    } else {
      setLocalValue(value.toFixed(2));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      (e.target as HTMLInputElement).blur();
    } else if (e.key === 'Escape') {
      setLocalValue(value.toFixed(2));
      (e.target as HTMLInputElement).blur();
    }
  };

  const axisColors = { x: '#ff4444', y: '#44ff44', z: '#4444ff' };

  return (
    <div className="coordinate-input-wrapper">
      <span className="coordinate-axis" style={{ color: axisColors[axis] }}>{axis.toUpperCase()}</span>
      <input
        ref={inputRef}
        type="text"
        className="coordinate-input"
        value={localValue}
        onChange={handleChange}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
});

CoordinateInput.displayName = 'CoordinateInput';

const CollapsibleSidebar = memo<CollapsibleSidebarProps>(
  ({ isOpen, onToggle, measurements, selectedId, hoveredId, onSelect, onDelete, onHover, onUpdateMeasurement }) => {
    const handleCoordinateChange = useCallback((
      measurementId: string,
      pointType: 'start' | 'end',
      axis: 'x' | 'y' | 'z',
      value: number
    ) => {
      const measurement = measurements.find(m => m.id === measurementId);
      if (!measurement || !onUpdateMeasurement) return;

      const startPoint = {
        x: measurement.startPoint.x,
        y: measurement.startPoint.y,
        z: measurement.startPoint.z,
      };
      const endPoint = {
        x: measurement.endPoint.x,
        y: measurement.endPoint.y,
        z: measurement.endPoint.z,
      };

      if (pointType === 'start') {
        startPoint[axis] = value;
      } else {
        endPoint[axis] = value;
      }

      onUpdateMeasurement(measurementId, startPoint, endPoint);
    }, [measurements, onUpdateMeasurement]);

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
                  <div className="measurement-details-3d">
                    <div className="measurement-point-3d">
                      <span className="point-label-3d">Start</span>
                      <div className="coordinates-row">
                        <CoordinateInput
                          value={measurement.startPoint.x}
                          axis="x"
                          onChange={(v) => handleCoordinateChange(measurement.id, 'start', 'x', v)}
                        />
                        <CoordinateInput
                          value={measurement.startPoint.y}
                          axis="y"
                          onChange={(v) => handleCoordinateChange(measurement.id, 'start', 'y', v)}
                        />
                        <CoordinateInput
                          value={measurement.startPoint.z}
                          axis="z"
                          onChange={(v) => handleCoordinateChange(measurement.id, 'start', 'z', v)}
                        />
                      </div>
                    </div>
                    <div className="measurement-point-3d">
                      <span className="point-label-3d">End</span>
                      <div className="coordinates-row">
                        <CoordinateInput
                          value={measurement.endPoint.x}
                          axis="x"
                          onChange={(v) => handleCoordinateChange(measurement.id, 'end', 'x', v)}
                        />
                        <CoordinateInput
                          value={measurement.endPoint.y}
                          axis="y"
                          onChange={(v) => handleCoordinateChange(measurement.id, 'end', 'y', v)}
                        />
                        <CoordinateInput
                          value={measurement.endPoint.z}
                          axis="z"
                          onChange={(v) => handleCoordinateChange(measurement.id, 'end', 'z', v)}
                        />
                      </div>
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
