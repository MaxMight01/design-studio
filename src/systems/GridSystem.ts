// GridSystem.ts - Manages 3D grid visualization and vertex snapping
import * as THREE from 'three';

export interface GridConfig {
  size: number;         // Total grid size (e.g., 40 = 40x40x40 for 3D)
  spacing: number;      // Distance between grid lines
  color1: number;       // Primary grid line color
  color2: number;       // Secondary grid line color
}

export interface GridVertex {
  x: number;
  y: number;
  z: number;
}

export interface AxisVisibility {
  x: boolean;
  y: boolean;
  z: boolean;
}

const DEFAULT_CONFIG: GridConfig = {
  size: 40,
  spacing: 1,
  color1: 0xcccccc,
  color2: 0xe0e0e0,
};

const SPACING_OPTIONS = [0.25, 0.5, 1, 2, 4];

// Axis colors following standard conventions
const AXIS_COLORS = {
  x: 0xff4444, // Red
  y: 0x44ff44, // Green
  z: 0x4444ff, // Blue
};

class GridSystem {
  private scene: THREE.Scene | null = null;
  private gridGroup: THREE.Group | null = null;
  private axisLabelsGroup: THREE.Group | null = null;
  private config: GridConfig = { ...DEFAULT_CONFIG };
  private axisVisibility: AxisVisibility = { x: true, y: true, z: true };
  private listeners: Set<() => void> = new Set();
  
  // Cached snapshot for useSyncExternalStore compatibility
  private cachedAxisVisibility: AxisVisibility = { x: true, y: true, z: true };
  
  // References to individual grid planes for toggling
  private gridXY: THREE.GridHelper | null = null;
  private gridXZ: THREE.GridHelper | null = null;
  private gridYZ: THREE.GridHelper | null = null;
  
  // Cached grid vertices for snapping in 3D
  private vertices: Map<string, GridVertex> = new Map();

  init(scene: THREE.Scene): void {
    this.scene = scene;
    this.createGrid();
    this.createAxisLabels();
    this.computeVertices();
  }

  getConfig(): GridConfig {
    return { ...this.config };
  }

  getSpacing(): number {
    return this.config.spacing;
  }

  getSpacingOptions(): number[] {
    return [...SPACING_OPTIONS];
  }

  getAxisVisibility(): AxisVisibility {
    // Return cached reference for useSyncExternalStore compatibility
    return this.cachedAxisVisibility;
  }

  setAxisVisibility(axis: 'x' | 'y' | 'z', visible: boolean): void {
    this.axisVisibility[axis] = visible;
    this.invalidateAxisVisibilityCache();
    this.updateGridVisibility();
    this.notifyListeners();
  }

  toggleAxis(axis: 'x' | 'y' | 'z'): void {
    this.axisVisibility[axis] = !this.axisVisibility[axis];
    this.invalidateAxisVisibilityCache();
    this.updateGridVisibility();
    this.notifyListeners();
  }

  private invalidateAxisVisibilityCache(): void {
    this.cachedAxisVisibility = { ...this.axisVisibility };
  }

  private updateGridVisibility(): void {
    // XY plane shows X and Y axes
    if (this.gridXY) {
      this.gridXY.visible = this.axisVisibility.x && this.axisVisibility.y;
    }
    // XZ plane shows X and Z axes
    if (this.gridXZ) {
      this.gridXZ.visible = this.axisVisibility.x && this.axisVisibility.z;
    }
    // YZ plane shows Y and Z axes
    if (this.gridYZ) {
      this.gridYZ.visible = this.axisVisibility.y && this.axisVisibility.z;
    }
  }

  setSpacing(spacing: number): void {
    if (!SPACING_OPTIONS.includes(spacing)) {
      console.warn(`Invalid spacing: ${spacing}. Valid options: ${SPACING_OPTIONS.join(', ')}`);
      return;
    }
    
    this.config.spacing = spacing;
    this.recreateGrid();
    this.computeVertices();
    this.notifyListeners();
  }

  increaseSpacing(): void {
    const currentIndex = SPACING_OPTIONS.indexOf(this.config.spacing);
    if (currentIndex < SPACING_OPTIONS.length - 1) {
      this.setSpacing(SPACING_OPTIONS[currentIndex + 1]);
    }
  }

  decreaseSpacing(): void {
    const currentIndex = SPACING_OPTIONS.indexOf(this.config.spacing);
    if (currentIndex > 0) {
      this.setSpacing(SPACING_OPTIONS[currentIndex - 1]);
    }
  }

  canIncreaseSpacing(): boolean {
    return SPACING_OPTIONS.indexOf(this.config.spacing) < SPACING_OPTIONS.length - 1;
  }

  canDecreaseSpacing(): boolean {
    return SPACING_OPTIONS.indexOf(this.config.spacing) > 0;
  }

  /**
   * Snap a world position to the nearest grid vertex in 3D.
   * Returns the snapped position, always on the grid.
   */
  snapToVertex(position: THREE.Vector3): THREE.Vector3 {
    const spacing = this.config.spacing;
    const halfSize = this.config.size / 2;

    // Snap to nearest grid intersection in all three dimensions
    let snappedX = Math.round(position.x / spacing) * spacing;
    let snappedY = Math.round(position.y / spacing) * spacing;
    let snappedZ = Math.round(position.z / spacing) * spacing;

    // Clamp to grid bounds
    snappedX = Math.max(-halfSize, Math.min(halfSize, snappedX));
    snappedY = Math.max(-halfSize, Math.min(halfSize, snappedY));
    snappedZ = Math.max(-halfSize, Math.min(halfSize, snappedZ));

    return new THREE.Vector3(snappedX, snappedY, snappedZ);
  }

  /**
   * Find the grid vertex closest to the ray that's also closest to the camera.
   * This iterates through grid vertices, finds those near the ray, and returns
   * the one closest to the ray origin (camera).
   * 
   * @param rayOrigin - The ray origin (camera position)
   * @param rayDirection - The normalized ray direction
   * @param screenTolerance - Max perpendicular distance from ray to consider a vertex
   * @returns The best vertex or null if none found
   */
  snapToVertexAlongRay(rayOrigin: THREE.Vector3, rayDirection: THREE.Vector3, screenTolerance: number = 0.5): THREE.Vector3 | null {
    const spacing = this.config.spacing;
    const halfSize = this.config.size / 2;
    
    let bestVertex: THREE.Vector3 | null = null;
    let bestDistanceAlongRay = Infinity;
    let bestPerpendicularDist = Infinity;

    // Iterate through all grid vertices within bounds
    // For efficiency, we only check vertices in the visible region
    const numDivisions = Math.floor(this.config.size / spacing);
    
    for (let i = 0; i <= numDivisions; i++) {
      for (let j = 0; j <= numDivisions; j++) {
        for (let k = 0; k <= numDivisions; k++) {
          const vertex = new THREE.Vector3(
            -halfSize + i * spacing,
            -halfSize + j * spacing,
            -halfSize + k * spacing
          );

          // Calculate the closest point on the ray to this vertex
          const toVertex = vertex.clone().sub(rayOrigin);
          const distanceAlongRay = toVertex.dot(rayDirection);
          
          // Skip vertices behind the camera or too close (within 5m)
          if (distanceAlongRay < 5) continue;

          // Calculate perpendicular distance from vertex to ray
          const closestPointOnRay = rayOrigin.clone().add(rayDirection.clone().multiplyScalar(distanceAlongRay));
          const perpendicularDist = vertex.distanceTo(closestPointOnRay);

          // Check if this vertex is close enough to the ray
          if (perpendicularDist <= screenTolerance) {
            // Prefer vertex closest to camera (smallest distanceAlongRay)
            // If similar distance along ray, prefer closest perpendicular distance
            if (distanceAlongRay < bestDistanceAlongRay - 0.01 || 
                (Math.abs(distanceAlongRay - bestDistanceAlongRay) < 0.01 && perpendicularDist < bestPerpendicularDist)) {
              bestDistanceAlongRay = distanceAlongRay;
              bestPerpendicularDist = perpendicularDist;
              bestVertex = vertex;
            }
          }
        }
      }
    }

    return bestVertex;
  }

  /**
   * Get the nearest grid vertex to a position within a threshold.
   * Returns null if no vertex is within the threshold.
   */
  getNearestVertex(position: THREE.Vector3, threshold: number = Infinity): GridVertex | null {
    const snapped = this.snapToVertex(position);
    const distance = position.distanceTo(snapped);
    
    if (distance <= threshold) {
      return { x: snapped.x, y: snapped.y, z: snapped.z };
    }
    
    return null;
  }

  /**
   * Check if a position is exactly on a grid vertex.
   */
  isOnVertex(position: THREE.Vector3, tolerance: number = 0.001): boolean {
    const snapped = this.snapToVertex(position);
    return position.distanceTo(snapped) < tolerance;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  dispose(): void {
    if (this.gridGroup && this.scene) {
      this.scene.remove(this.gridGroup);
      this.gridGroup.traverse((child) => {
        if (child instanceof THREE.LineSegments) {
          child.geometry?.dispose();
          (child.material as THREE.Material)?.dispose();
        }
      });
      this.gridGroup = null;
    }
    if (this.axisLabelsGroup && this.scene) {
      this.scene.remove(this.axisLabelsGroup);
      this.axisLabelsGroup.traverse((child) => {
        if (child instanceof THREE.Sprite) {
          (child.material as THREE.SpriteMaterial).map?.dispose();
          (child.material as THREE.SpriteMaterial).dispose();
        }
      });
      this.axisLabelsGroup = null;
    }
    this.gridXY = null;
    this.gridXZ = null;
    this.gridYZ = null;
    this.vertices.clear();
    this.listeners.clear();
    this.scene = null;
  }

  private createAxisLabels(): void {
    if (!this.scene) return;

    this.axisLabelsGroup = new THREE.Group();
    const halfSize = this.config.size / 2;
    const labelOffset = 1.5; // Distance past the grid edge

    // X-axis label (red)
    const xLabel = this.createTextLabel('X', AXIS_COLORS.x);
    xLabel.position.set(halfSize + labelOffset, 0, 0);
    this.axisLabelsGroup.add(xLabel);

    // Y-axis label (green)
    const yLabel = this.createTextLabel('Y', AXIS_COLORS.y);
    yLabel.position.set(0, halfSize + labelOffset, 0);
    this.axisLabelsGroup.add(yLabel);

    // Z-axis label (blue)
    const zLabel = this.createTextLabel('Z', AXIS_COLORS.z);
    zLabel.position.set(0, 0, halfSize + labelOffset);
    this.axisLabelsGroup.add(zLabel);

    this.scene.add(this.axisLabelsGroup);
  }

  private createTextLabel(text: string, color: number): THREE.Sprite {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d')!;
    const fontSize = 64;
    
    canvas.width = 128;
    canvas.height = 128;

    // Draw text
    context.fillStyle = `#${color.toString(16).padStart(6, '0')}`;
    context.font = `bold ${fontSize}px Arial`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, canvas.width / 2, canvas.height / 2);

    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
    });
    
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(2, 2, 1);
    
    return sprite;
  }

  private createGrid(): void {
    if (!this.scene) return;

    const divisions = Math.floor(this.config.size / this.config.spacing);
    
    // Create a group to hold all grid planes
    this.gridGroup = new THREE.Group();

    // Create three orthogonal grid planes to show 3D structure
    
    // XY Plane (at Z=0) - main working plane
    this.gridXY = new THREE.GridHelper(
      this.config.size,
      divisions,
      this.config.color1,
      this.config.color2
    );
    this.gridXY.rotation.x = Math.PI / 2;
    this.gridXY.position.z = 0;
    this.gridXY.name = 'grid-xy';
    this.applyGridTransparency(this.gridXY);
    this.gridGroup.add(this.gridXY);

    // XZ Plane (at Y=0) - horizontal ground plane
    this.gridXZ = new THREE.GridHelper(
      this.config.size,
      divisions,
      this.config.color1,
      this.config.color2
    );
    this.gridXZ.position.y = 0;
    this.gridXZ.name = 'grid-xz';
    this.applyGridTransparency(this.gridXZ);
    this.gridGroup.add(this.gridXZ);

    // YZ Plane (at X=0) - vertical side plane
    this.gridYZ = new THREE.GridHelper(
      this.config.size,
      divisions,
      this.config.color1,
      this.config.color2
    );
    this.gridYZ.rotation.z = Math.PI / 2;
    this.gridYZ.position.x = 0;
    this.gridYZ.name = 'grid-yz';
    this.applyGridTransparency(this.gridYZ);
    this.gridGroup.add(this.gridYZ);

    // Apply current visibility state
    this.updateGridVisibility();

    // Add subtle wireframe box to show 3D bounds
    const boxGeometry = new THREE.BoxGeometry(
      this.config.size,
      this.config.size,
      this.config.size
    );
    const boxEdges = new THREE.EdgesGeometry(boxGeometry);
    const boxLines = new THREE.LineSegments(
      boxEdges,
      new THREE.LineBasicMaterial({ color: 0xaaaaaa, transparent: true, opacity: 0.15 })
    );
    this.gridGroup.add(boxLines);
    
    this.scene.add(this.gridGroup);
  }

  private applyGridTransparency(grid: THREE.GridHelper): void {
    // Make grid lines more transparent
    const materials = Array.isArray(grid.material) ? grid.material : [grid.material];
    materials.forEach((mat: THREE.Material) => {
      if (mat instanceof THREE.LineBasicMaterial) {
        mat.transparent = true;
        mat.opacity = 0.4;
      }
    });
  }

  private recreateGrid(): void {
    if (!this.scene) return;

    // Remove old grid
    if (this.gridGroup) {
      this.scene.remove(this.gridGroup);
      this.gridGroup.traverse((child) => {
        if (child instanceof THREE.LineSegments || child instanceof THREE.GridHelper) {
          child.geometry?.dispose();
          (child.material as THREE.Material)?.dispose();
        }
      });
      this.gridGroup = null;
      this.gridXY = null;
      this.gridXZ = null;
      this.gridYZ = null;
    }

    // Remove old axis labels
    if (this.axisLabelsGroup) {
      this.scene.remove(this.axisLabelsGroup);
      this.axisLabelsGroup.traverse((child) => {
        if (child instanceof THREE.Sprite) {
          (child.material as THREE.SpriteMaterial).map?.dispose();
          (child.material as THREE.SpriteMaterial).dispose();
        }
      });
      this.axisLabelsGroup = null;
    }

    // Create new grid and labels with updated config
    this.createGrid();
    this.createAxisLabels();
  }

  private computeVertices(): void {
    this.vertices.clear();
    
    const halfSize = this.config.size / 2;
    const spacing = this.config.spacing;

    // Generate vertices in 3D space
    for (let x = -halfSize; x <= halfSize; x += spacing) {
      for (let y = -halfSize; y <= halfSize; y += spacing) {
        for (let z = -halfSize; z <= halfSize; z += spacing) {
          const key = `${x.toFixed(4)},${y.toFixed(4)},${z.toFixed(4)}`;
          this.vertices.set(key, { x, y, z });
        }
      }
    }
  }

  private notifyListeners(): void {
    this.listeners.forEach((listener) => listener());
  }
}

// Singleton instance
export const gridSystem = new GridSystem();
export default GridSystem;
