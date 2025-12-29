# Design Studio — 3D Measurement Tool

![React](https://img.shields.io/badge/React-19.2-blue)
![Three.js](https://img.shields.io/badge/Three.js-0.182-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![License](https://img.shields.io/badge/license-MIT-green)

A professional 3D measurement tool built with React and Three.js, following engineering drawing standards for dimension line visualization.

## 1. Runthrough Guide

### **Installing dependencies**
```sh
npm install
```

### **Running the development server**
```sh
npm run dev
```

### **Building for production**
```sh
npm run build
```

## 2. Architecture & Implementation

### **System Pattern**
The application follows an Entity-Component-System (ECS) architecture where Systems handle specific functionality. All interactive features extend a base `System` class implementing a singleton factory pattern.

| System | Purpose |
|--------|---------|
| `MeasurementSystem` | Handles measurement creation, visualization, selection, and deletion |
| `GridSystem` | Manages 3D grid visualization, spacing, axis toggles, and vertex snapping |
| `CameraSystem` | Controls camera rotation, panning, and zoom with focal-point rotation |
| `ToolRegistry` | Plugin system for tool registration, activation, and keyboard shortcuts |
| `ReferenceObjectSystem` | Spawns and manages non-interactive 3D reference objects |

### **Event-Driven Interaction**
Events are organized by category (`MOUSE`, `KEYBOARD`, `UI`) and dispatched to active systems. Systems return `true` to stop propagation when an event is handled.

### **React Integration**
State synchronization between Three.js systems and React components uses `useSyncExternalStore` with cached snapshots to prevent infinite re-render loops in React 19's strict mode.

## 3. Measurement Tool Implementation

### **Workflow**
1. **First click** — Sets the start point with a visual marker
2. **Mouse move** — Renders a dashed preview line following the cursor
3. **Second click** — Completes the measurement and creates the dimension line group
4. **Escape key** — Cancels any in-progress measurement

### **Visual Standards (Engineering Drawing Compliance)**

| Element | Specification |
|---------|--------------|
| **Dimension Line** | Solid line, color: `#2563eb` |
| **Extension Lines** | 2px gap from point, 3px overshoot past dimension line |
| **Arrow Terminators** | Filled triangles, 45-degree, 8px length at default zoom |
| **Text** | Monospace font, color: `#1e40af`, white background with padding |
| **Text Position** | Centered above line, 6px gap from dimension line |
| **Precision** | 2 decimal places with unit: `"4.52 m"` |
| **Preview Line** | Dashed line while measuring, color: `#94a3b8` |

### **Memory Management**
- Reusable materials (`dimensionLineMaterial`, `previewLineMaterial`, `arrowMaterial`) are initialized once
- Per-measurement materials are cloned to prevent shared state (e.g., highlighting)
- `disposeGroup()` recursively disposes all geometries and materials
- Sprite textures are properly disposed on removal

## 4. 3D Grid System

### **Grid Structure**
- Three orthogonal grid planes (XY, XZ, YZ) forming a 40×40×40 unit cube
- Color-coded axis labels: X (red), Y (green), Z (blue)
- Per-axis visibility toggles

### **Spacing Options**
Available spacing values: `0.25m`, `0.5m`, `1m`, `2m`, `4m`

### **Camera-Aware Vertex Snapping**
The snapping algorithm prioritizes vertices closest to the camera along the view ray:
1. Iterates through all grid vertices
2. Filters vertices behind the camera or within 5m (minimum distance)
3. Calculates perpendicular distance from vertex to the cursor ray
4. Selects the vertex closest to the camera that falls within tolerance

This eliminates snapping to distant or occluded vertices when closer ones are intended.

## 5. Sidebar Features

### **Measurements Panel (Right)**
- Lists all measurements with distance values
- Editable 3D coordinates (X, Y, Z) for start and end points
- Bi-directional hover highlighting between sidebar and 3D scene
- Individual measurement deletion

### **Object Library (Left)**
- Spawns non-interactive reference objects: Cube, Sphere, Pyramid, Cylinder, Cone
- Objects sized at ~40% of grid space for measurement context
- Per-object removal or bulk clear

## 6. Design Decisions

### **Singleton Systems with Factory Pattern**
Each system uses `createReference()` to ensure a single instance exists. This enables shared state between React components and Three.js without prop drilling.

### **Tool Registry Plugin System**
Tools register themselves with metadata (id, name, icon, shortcut, tooltip). The registry handles activation/deactivation, ensuring only one tool is active at a time. Keyboard shortcuts are resolved via `findToolByShortcut()`.

### **Cached Snapshots for React 19**
`useSyncExternalStore` requires stable object references. Systems cache their state snapshots and invalidate on changes, preventing infinite loops caused by new object creation on each `getSnapshot()` call.

### **Cloned Materials for Highlighting**
Measurement materials are cloned per instance to avoid shared color state when highlighting. This ensures selecting one measurement doesn't visually affect others.

## 7. Bonus Features Implemented

- **Measurement Deletion**: Click to select, Delete/Backspace key to remove
- **Editable Coordinates**: Direct input of X/Y/Z values in sidebar updates the measurement in real-time
- **Reference Objects**: Spawn primitive shapes for visual measurement context
- **Axis Toggles**: Show/hide individual grid planes

---

Built for the SurgePV Design Studio Three.js Developer Assessment.
