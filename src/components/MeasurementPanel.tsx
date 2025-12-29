// MeasurementPanel.tsx - Panel showing measurement history
import { memo, useCallback } from 'react';
import type { Measurement } from '../systems/MeasurementSystem';

interface MeasurementPanelProps {
  measurements: Measurement[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

const MeasurementPanel = memo<MeasurementPanelProps>(
  ({ measurements, selectedId, onSelect, onDelete }) => {
    const formatPoint = useCallback((point: { x: number; y: number; z: number }) => {
      return `(${point.x.toFixed(2)}, ${point.y.toFixed(2)})`;
    }, []);

    if (measurements.length === 0) {
      return (
        <div className="measurement-panel">
          <h3 className="panel-title">Measurements</h3>
          <div className="panel-empty">
            <svg className="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21.64 3.64L18.36.36a1.5 1.5 0 00-2.12 0l-14.5 14.5a1.5 1.5 0 000 2.12l3.28 3.28a1.5 1.5 0 002.12 0l14.5-14.5a1.5 1.5 0 000-2.12z" />
              <path d="M14 7l3 3M5 16l3 3" />
            </svg>
            <p>No measurements yet</p>
            <p className="empty-hint">Activate the measurement tool and click two points to measure distance</p>
          </div>
        </div>
      );
    }

    return (
      <div className="measurement-panel">
        <h3 className="panel-title">
          Measurements
          <span className="panel-count">{measurements.length}</span>
        </h3>
        <div className="measurement-list">
          {measurements.map((measurement, index) => (
            <div
              key={measurement.id}
              className={`measurement-item ${selectedId === measurement.id ? 'selected' : ''}`}
              onClick={() => onSelect(measurement.id)}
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
                  <span className="point-label">Start:</span>
                  <span className="point-value">{formatPoint(measurement.startPoint)}</span>
                </div>
                <div className="measurement-point">
                  <span className="point-label">End:</span>
                  <span className="point-value">{formatPoint(measurement.endPoint)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
);

MeasurementPanel.displayName = 'MeasurementPanel';

export default MeasurementPanel;
