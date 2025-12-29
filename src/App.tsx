// App.tsx - Design Studio Measurement Tool
import { useState, useCallback, useRef, useEffect, useSyncExternalStore } from 'react';
import { ThreeCanvas, FloatingToolbar, CollapsibleSidebar, GridControls, ObjectLibrarySidebar, HelpButton } from './components';
import type { ThreeCanvasHandle } from './components';
import type { Measurement } from './systems/MeasurementSystem';
import { toolRegistry } from './systems/ToolRegistry';
import { gridSystem } from './systems/GridSystem';
import './App.css';

// Register measurement tool (D = Dimension/Distance)
toolRegistry.register({
  id: 'measure',
  name: 'Measure',
  icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 12h4m4 0h4m4 0h4" />
      <path d="M6 8v8M14 8v8" />
    </svg>
  ),
  shortcut: 'D',
  tooltip: 'Measure Tool (D)',
});

// Register camera/pan tool (C = Camera)
toolRegistry.register({
  id: 'camera',
  name: 'Camera',
  icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  ),
  shortcut: 'C',
  tooltip: 'Camera Tool (C)',
});

function App() {
  // State for measurement tool
  const [measurements, setMeasurements] = useState<Measurement[]>([]);
  const [selectedMeasurementId, setSelectedMeasurementId] = useState<string | null>(null);
  const [hoveredMeasurementId, setHoveredMeasurementId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isObjectLibraryOpen, setIsObjectLibraryOpen] = useState(true);

  // Subscribe to tool registry for active tool - this ensures sync between keyboard and toolbar
  const activeToolId = useSyncExternalStore(
    (callback) => toolRegistry.subscribe(callback),
    () => toolRegistry.getActiveToolId()
  );

  // Derive measurement active state from the single source of truth (toolRegistry)
  const isMeasurementActive = activeToolId === 'measure';

  // Ref to access the canvas and measurement system
  const canvasRef = useRef<ThreeCanvasHandle>(null);

  // Handle tool activation from toolbar
  // No need to set state - we derive isMeasurementActive from toolRegistry
  const handleToolActivate = useCallback((_toolId: string) => {
    // Tool activation is handled by toolRegistry, state is derived via useSyncExternalStore
  }, []);

  // Handle tool deactivation
  const handleToolDeactivate = useCallback((_toolId: string) => {
    // Tool deactivation is handled by toolRegistry, state is derived via useSyncExternalStore
  }, []);

  // Global keyboard shortcut handler
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ignore shortcuts when typing in input fields
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      // Handle grid spacing shortcuts (Q = decrease, E = increase)
      if (event.key.toLowerCase() === 'q') {
        event.preventDefault();
        gridSystem.decreaseSpacing();
        return;
      }
      
      if (event.key.toLowerCase() === 'e') {
        event.preventDefault();
        gridSystem.increaseSpacing();
        return;
      }

      // Handle tool shortcuts via registry
      const tool = toolRegistry.findToolByShortcut(event.key);
      if (tool) {
        event.preventDefault();
        
        // If tool is already active, do nothing (don't toggle off)
        // If different tool, activate it (which deactivates previous)
        if (!tool.isActive) {
          toolRegistry.activate(tool.id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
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

  // Update measurement coordinates from sidebar
  const handleUpdateMeasurement = useCallback((
    id: string,
    startPoint: { x: number; y: number; z: number },
    endPoint: { x: number; y: number; z: number }
  ) => {
    if (canvasRef.current?.measurementSystem) {
      canvasRef.current.measurementSystem.updateMeasurement(id, startPoint, endPoint);
    }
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

      {/* Grid Controls - Bottom Left */}
      <GridControls />

      {/* Object Library Sidebar - Left */}
      <ObjectLibrarySidebar
        isOpen={isObjectLibraryOpen}
        onToggle={() => setIsObjectLibraryOpen(!isObjectLibraryOpen)}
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
        onUpdateMeasurement={handleUpdateMeasurement}
      />

      {/* Help Button - Top Right */}
      <HelpButton />
    </div>
  );
}

export default App;
