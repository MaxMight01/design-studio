// App.tsx - Design Studio Measurement Tool
import { useState, useCallback, useRef } from 'react';
import { ThreeCanvas, FloatingToolbar, CollapsibleSidebar } from './components';
import type { ThreeCanvasHandle } from './components';
import type { Measurement } from './systems/MeasurementSystem';
import { toolRegistry } from './systems/ToolRegistry';
import './App.css';

// Register measurement tool
toolRegistry.register({
  id: 'measure',
  name: 'Measure',
  icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 12h4m4 0h4m4 0h4" />
      <path d="M6 8v8M14 8v8" />
    </svg>
  ),
  shortcut: 'M',
});

function App() {
  // State for measurement tool
  const [isMeasurementActive, setIsMeasurementActive] = useState(false);
  const [measurements, setMeasurements] = useState<Measurement[]>([]);
  const [selectedMeasurementId, setSelectedMeasurementId] = useState<string | null>(null);
  const [hoveredMeasurementId, setHoveredMeasurementId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Ref to access the canvas and measurement system
  const canvasRef = useRef<ThreeCanvasHandle>(null);

  // Handle tool activation from toolbar
  const handleToolActivate = useCallback((toolId: string) => {
    if (toolId === 'measure') {
      setIsMeasurementActive(true);
    }
  }, []);

  // Handle tool deactivation
  const handleToolDeactivate = useCallback((toolId: string) => {
    if (toolId === 'measure') {
      setIsMeasurementActive(false);
    }
  }, []);

  // Handle measurement completion
  const handleMeasurementComplete = useCallback((measurement: Measurement) => {
    setMeasurements((prev) => [...prev, measurement]);
  }, []);

  // Handle measurement cancel
  const handleMeasurementCancel = useCallback(() => {
    // Measurement was cancelled - could show user feedback here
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

  // Handle sidebar hover for bi-directional highlighting
  const handleMeasurementHover = useCallback((id: string | null) => {
    setHoveredMeasurementId(id);
  }, []);

  return (
    <div className="app">
      {/* Main Canvas Area - Full Screen */}
      <main className="app-main">
        <ThreeCanvas
          ref={canvasRef}
          isMeasurementActive={isMeasurementActive}
          hoveredMeasurementId={hoveredMeasurementId}
          onMeasurementComplete={handleMeasurementComplete}
          onMeasurementCancel={handleMeasurementCancel}
          onMeasurementsChange={handleMeasurementsChange}
        />
      </main>

      {/* Floating Toolbar - Bottom Center */}
      <FloatingToolbar
        onToolActivate={handleToolActivate}
        onToolDeactivate={handleToolDeactivate}
        onClearAll={handleClearAll}
        measurementCount={measurements.length}
      />

      {/* Collapsible Sidebar - Right */}
      <CollapsibleSidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        measurements={measurements}
        selectedId={selectedMeasurementId}
        hoveredId={hoveredMeasurementId}
        onSelect={handleSelectMeasurement}
        onDelete={handleDeleteMeasurement}
        onHover={handleMeasurementHover}
      />
    </div>
  );
}

export default App;
