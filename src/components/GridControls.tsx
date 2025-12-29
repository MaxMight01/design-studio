// GridControls.tsx - UI controls for grid spacing and axis visibility
import { memo, useCallback, useSyncExternalStore } from 'react';
import { gridSystem } from '../systems/GridSystem';

export interface GridControlsProps {
  className?: string;
}

const GridControls = memo<GridControlsProps>(({ className = '' }) => {
  // Subscribe to grid system changes
  const spacing = useSyncExternalStore(
    (callback) => gridSystem.subscribe(callback),
    () => gridSystem.getSpacing()
  );

  const canIncrease = useSyncExternalStore(
    (callback) => gridSystem.subscribe(callback),
    () => gridSystem.canIncreaseSpacing()
  );

  const canDecrease = useSyncExternalStore(
    (callback) => gridSystem.subscribe(callback),
    () => gridSystem.canDecreaseSpacing()
  );

  const axisVisibility = useSyncExternalStore(
    (callback) => gridSystem.subscribe(callback),
    () => gridSystem.getAxisVisibility()
  );

  const handleDecrease = useCallback(() => {
    gridSystem.decreaseSpacing();
  }, []);

  const handleIncrease = useCallback(() => {
    gridSystem.increaseSpacing();
  }, []);

  const handleToggleAxis = useCallback((axis: 'x' | 'y' | 'z') => {
    gridSystem.toggleAxis(axis);
  }, []);

  const axisColors = { x: '#ff4444', y: '#44ff44', z: '#4444ff' };

  return (
    <div className={`grid-controls ${className}`}>
      {/* Grid Spacing Controls */}
      <span className="grid-controls-label">Grid</span>
      
      <div className="grid-controls-buttons">
        <button
          className="grid-control-btn"
          onClick={handleDecrease}
          disabled={!canDecrease}
          title="Decrease grid spacing (Q)"
          aria-label="Decrease grid spacing"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>

        <span className="grid-spacing-value" title="Current grid spacing">
          {spacing}m
        </span>

        <button
          className="grid-control-btn"
          onClick={handleIncrease}
          disabled={!canIncrease}
          title="Increase grid spacing (E)"
          aria-label="Increase grid spacing"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>

      {/* Axis Visibility Toggles */}
      <div className="grid-controls-divider" />
      
      <span className="grid-controls-label">Axes</span>
      
      <div className="axis-toggles">
        {(['x', 'y', 'z'] as const).map((axis) => (
          <button
            key={axis}
            className={`axis-toggle-btn ${axisVisibility[axis] ? 'active' : ''}`}
            onClick={() => handleToggleAxis(axis)}
            title={`Toggle ${axis.toUpperCase()} axis`}
            style={{ 
              '--axis-color': axisColors[axis],
              borderColor: axisVisibility[axis] ? axisColors[axis] : undefined,
              color: axisVisibility[axis] ? axisColors[axis] : undefined,
            } as React.CSSProperties}
          >
            {axis.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
});

GridControls.displayName = 'GridControls';

export default GridControls;
