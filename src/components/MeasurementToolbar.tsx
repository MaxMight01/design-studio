// MeasurementToolbar.tsx - Toolbar for measurement controls
import { memo } from 'react';

interface MeasurementToolbarProps {
  isMeasurementActive: boolean;
  isMeasuring: boolean;
  measurementCount: number;
  onToggleMeasurement: () => void;
  onClearAll: () => void;
}

const MeasurementToolbar = memo<MeasurementToolbarProps>(
  ({ isMeasurementActive, isMeasuring, measurementCount, onToggleMeasurement, onClearAll }) => {
    return (
      <div className="measurement-toolbar">
        <div className="toolbar-section">
          <h3 className="toolbar-title">
            <svg className="toolbar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 12h20M12 2v20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            </svg>
            Measurement Tool
          </h3>
        </div>

        <div className="toolbar-section">
          <button
            className={`toolbar-btn ${isMeasurementActive ? 'active' : ''}`}
            onClick={onToggleMeasurement}
            title={isMeasurementActive ? 'Deactivate Measurement Tool' : 'Activate Measurement Tool'}
          >
            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21.64 3.64L18.36.36a1.5 1.5 0 00-2.12 0l-14.5 14.5a1.5 1.5 0 000 2.12l3.28 3.28a1.5 1.5 0 002.12 0l14.5-14.5a1.5 1.5 0 000-2.12z" />
              <path d="M14 7l3 3M5 16l3 3" />
            </svg>
            {isMeasurementActive ? 'Measuring' : 'Measure'}
          </button>

          <button
            className="toolbar-btn danger"
            onClick={onClearAll}
            disabled={measurementCount === 0}
            title="Clear all measurements"
          >
            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
              <line x1="10" y1="11" x2="10" y2="17" />
              <line x1="14" y1="11" x2="14" y2="17" />
            </svg>
            Clear All
          </button>
        </div>

        <div className="toolbar-status">
          {isMeasurementActive && (
            <div className="status-indicator">
              <span className={`status-dot ${isMeasuring ? 'measuring' : 'ready'}`} />
              {isMeasuring ? 'Click to set end point (Esc to cancel)' : 'Click to set start point'}
            </div>
          )}
          <div className="status-count">
            {measurementCount} measurement{measurementCount !== 1 ? 's' : ''}
          </div>
        </div>

        <div className="toolbar-help">
          <div className="help-item">
            <kbd>Shift</kbd> Snap to 0.5m
          </div>
          <div className="help-item">
            <kbd>Ctrl</kbd> Snap to 0.1m
          </div>
          <div className="help-item">
            <kbd>Esc</kbd> Cancel
          </div>
          <div className="help-item">
            <kbd>Del</kbd> Delete selected
          </div>
        </div>
      </div>
    );
  }
);

MeasurementToolbar.displayName = 'MeasurementToolbar';

export default MeasurementToolbar;
