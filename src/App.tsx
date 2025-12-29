// App.tsx - SurgePV Design Studio Measurement Tool
import { useState, useCallback, useRef } from 'react';
import { ThreeCanvas, MeasurementToolbar, MeasurementPanel } from './components';
import type { ThreeCanvasHandle } from './components';
import type { Measurement } from './systems/MeasurementSystem';
import './App.css';

function App() {
  // State for measurement tool
  const [isMeasurementActive, setIsMeasurementActive] = useState(false);
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [measurements, setMeasurements] = useState<Measurement[]>([]);
  const [selectedMeasurementId, setSelectedMeasurementId] = useState<string | null>(null);

  // Ref to access the canvas and measurement system
  const canvasRef = useRef<ThreeCanvasHandle>(null);

  // Toggle measurement mode
  const handleToggleMeasurement = useCallback(() => {
    setIsMeasurementActive((prev) => !prev);
    if (isMeasurementActive) {
      setIsMeasuring(false);
    }
  }, [isMeasurementActive]);

  // Handle measurement completion
  const handleMeasurementComplete = useCallback((measurement: Measurement) => {
    setMeasurements((prev) => [...prev, measurement]);
    setIsMeasuring(false);
  }, []);

  // Handle measurement cancel
  const handleMeasurementCancel = useCallback(() => {
    setIsMeasuring(false);
  }, []);

  // Handle measurements change
  const handleMeasurementsChange = useCallback((newMeasurements: Measurement[]) => {
    setMeasurements(newMeasurements);
  }, []);

  // Clear all measurements
  const handleClearAll = useCallback(() => {
    if (canvasRef.current?.measurementSystem) {
      canvasRef.current.measurementSystem.clearAllMeasurements();
      setMeasurements([]);
      setSelectedMeasurementId(null);
    }
  }, []);

  // Select a measurement
  const handleSelectMeasurement = useCallback((id: string) => {
    setSelectedMeasurementId((prev) => (prev === id ? null : id));
    if (canvasRef.current?.measurementSystem) {
      if (selectedMeasurementId === id) {
        canvasRef.current.measurementSystem.deselectMeasurement();
      } else {
        canvasRef.current.measurementSystem.selectMeasurement(id);
      }
    }
  }, [selectedMeasurementId]);

  // Delete a measurement
  const handleDeleteMeasurement = useCallback((id: string) => {
    if (canvasRef.current?.measurementSystem) {
      canvasRef.current.measurementSystem.removeMeasurement(id);
      if (selectedMeasurementId === id) {
        setSelectedMeasurementId(null);
      }
    }
  }, [selectedMeasurementId]);

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-brand">
          <svg className="brand-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
          <h1 className="brand-name">SurgePV Design Studio</h1>
        </div>
        <nav className="header-nav">
          <span className="nav-item active">Measurement Tool</span>
        </nav>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {/* Left Sidebar - Toolbar */}
        <aside className="app-sidebar left">
          <MeasurementToolbar
            isMeasurementActive={isMeasurementActive}
            isMeasuring={isMeasuring}
            measurementCount={measurements.length}
            onToggleMeasurement={handleToggleMeasurement}
            onClearAll={handleClearAll}
          />
        </aside>

        {/* Canvas Area */}
        <section className="app-canvas">
          <ThreeCanvas
            ref={canvasRef}
            isMeasurementActive={isMeasurementActive}
            onMeasurementComplete={handleMeasurementComplete}
            onMeasurementCancel={handleMeasurementCancel}
            onMeasurementsChange={handleMeasurementsChange}
          />
        </section>

        {/* Right Sidebar - Measurements Panel */}
        <aside className="app-sidebar right">
          <MeasurementPanel
            measurements={measurements}
            selectedId={selectedMeasurementId}
            onSelect={handleSelectMeasurement}
            onDelete={handleDeleteMeasurement}
          />
        </aside>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <span>SurgePV Design Studio © 2025</span>
        <span className="footer-divider">|</span>
        <span>Three.js Developer Assessment</span>
      </footer>
    </div>
  );
}

export default App;
