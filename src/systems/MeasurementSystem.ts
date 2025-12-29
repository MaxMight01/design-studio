// MeasurementSystem.ts
import System from '../System';
import * as THREE from 'three';
import { EVENT_TYPES } from '../Events';

export const MEASUREMENT_EVENTS = {
  CATEGORY: 'MEASUREMENT',
  START: 'MEASUREMENT_START',
  POINT_ADDED: 'MEASUREMENT_POINT_ADDED',
  COMPLETE: 'MEASUREMENT_COMPLETE',
  CANCEL: 'MEASUREMENT_CANCEL',
} as const;

// Visual specification constants following engineering standards
const DIMENSION_LINE_COLOR = 0x2563eb;
const PREVIEW_LINE_COLOR = 0x94a3b8;
const TEXT_COLOR = '#1e40af';
const TEXT_BG_COLOR = 'rgba(255,255,255,0.9)';
const EXTENSION_GAP = 0.02; // 2px equivalent in world units (scaled)
const EXTENSION_OVERSHOOT = 0.03; // 3px equivalent in world units (scaled)
const ARROW_LENGTH = 0.08; // 8px equivalent at default zoom
const TEXT_OFFSET = 0.06; // 6px gap from dimension line
const TEXT_PADDING = 4;
const DIMENSION_LINE_OFFSET = 0.15; // Distance above the measured points

export interface Measurement {
  id: string;
  startPoint: THREE.Vector3;
  endPoint: THREE.Vector3;
  distance: number;
  lineGroup: THREE.Group;
}

export interface MeasurementEventData {
  id?: string;
  startPoint?: THREE.Vector3;
  endPoint?: THREE.Vector3;
  distance?: number;
  measurements?: Measurement[];
}

export class MeasurementSystem extends System {
  private scene: THREE.Scene | null = null;
  private _camera: THREE.Camera | null = null;

  // State
  private isActive: boolean = false;
  private isMeasuring: boolean = false;
  private startPoint: THREE.Vector3 | null = null;
  private selectedMeasurementId: string | null = null;

  // Visual elements
  private previewLine: THREE.Line | null = null;
  private previewGroup: THREE.Group | null = null;
  private startPointMarker: THREE.Mesh | null = null;
  private measurements: Map<string, Measurement> = new Map();

  // Reusable materials (for memory efficiency)
  private dimensionLineMaterial!: THREE.LineBasicMaterial;
  private previewLineMaterial!: THREE.LineDashedMaterial;
  private arrowMaterial!: THREE.MeshBasicMaterial;
  private extensionLineMaterial!: THREE.LineBasicMaterial;
  private markerMaterial!: THREE.MeshBasicMaterial;

  // Event callbacks for React integration
  private onMeasurementComplete?: (measurement: Measurement) => void;
  private onMeasurementCancel?: () => void;
  private onMeasurementsChange?: (measurements: Measurement[]) => void;

  constructor() {
    super();
  }

  init(dependencies: { scene: THREE.Scene; camera: THREE.Camera }): void {
    this.scene = dependencies.scene;
    this._camera = dependencies.camera;
    this.initMaterials();
  }

  private initMaterials(): void {
    // Main dimension line - solid blue
    this.dimensionLineMaterial = new THREE.LineBasicMaterial({
      color: DIMENSION_LINE_COLOR,
      linewidth: 2,
    });

    // Preview line - dashed gray
    this.previewLineMaterial = new THREE.LineDashedMaterial({
      color: PREVIEW_LINE_COLOR,
      linewidth: 1,
      dashSize: 0.1,
      gapSize: 0.05,
    });

    // Arrow heads - filled blue
    this.arrowMaterial = new THREE.MeshBasicMaterial({
      color: DIMENSION_LINE_COLOR,
      side: THREE.DoubleSide,
    });

    // Extension lines - same as dimension
    this.extensionLineMaterial = new THREE.LineBasicMaterial({
      color: DIMENSION_LINE_COLOR,
      linewidth: 1,
    });

    // Start point marker
    this.markerMaterial = new THREE.MeshBasicMaterial({
      color: DIMENSION_LINE_COLOR,
    });
  }

  // ============ CALLBACK SETTERS ============

  setOnMeasurementComplete(callback: (measurement: Measurement) => void): void {
    this.onMeasurementComplete = callback;
  }

  setOnMeasurementCancel(callback: () => void): void {
    this.onMeasurementCancel = callback;
  }

  setOnMeasurementsChange(callback: (measurements: Measurement[]) => void): void {
    this.onMeasurementsChange = callback;
  }

  // ============ STATE GETTERS ============

  getIsActive(): boolean {
    return this.isActive;
  }

  getIsMeasuring(): boolean {
    return this.isMeasuring;
  }

  getMeasurements(): Measurement[] {
    return Array.from(this.measurements.values());
  }

  getSelectedMeasurementId(): string | null {
    return this.selectedMeasurementId;
  }

  getCamera(): THREE.Camera | null {
    return this._camera;
  }

  // ============ EVENT HANDLING ============

  handleEvent(category: string, eventData: any): boolean {
    if (!this.isActive) return false;

    switch (category) {
      case EVENT_TYPES.MOUSE.CATEGORY:
        return this.handleMouseEvent(eventData);
      case EVENT_TYPES.KEYBOARD.CATEGORY:
        return this.handleKeyboardEvent(eventData);
      default:
        return false;
    }
  }

  private handleMouseEvent(eventData: any): boolean {
    switch (eventData.type) {
      case EVENT_TYPES.MOUSE.CLICK:
        this.handleClick(
          eventData.worldPosition,
          eventData.shiftKey || false,
          eventData.ctrlKey || false
        );
        return true;
      case EVENT_TYPES.MOUSE.MOVE:
        if (this.isMeasuring && eventData.worldPosition) {
          this.handleMouseMove(
            eventData.worldPosition,
            eventData.shiftKey || false,
            eventData.ctrlKey || false
          );
        }
        return this.isMeasuring;
      default:
        return false;
    }
  }

  private handleKeyboardEvent(eventData: any): boolean {
    if (eventData.type === EVENT_TYPES.KEYBOARD.KEY_DOWN) {
      switch (eventData.key) {
        case 'Escape':
          if (this.isMeasuring) {
            this.cancelMeasurement();
            return true;
          }
          break;
        case 'Delete':
        case 'Backspace':
          if (this.selectedMeasurementId) {
            this.removeMeasurement(this.selectedMeasurementId);
            this.selectedMeasurementId = null;
            return true;
          }
          break;
      }
    }
    return false;
  }

  // ============ LIFECYCLE METHODS ============

  activate(): void {
    this.isActive = true;
    this.isMeasuring = false;
    this.startPoint = null;
    this.selectedMeasurementId = null;
    
    // Reset any partial measurement state
    this.removePreviewElements();
  }

  deactivate(): void {
    this.isActive = false;
    
    // Cancel any in-progress measurement
    if (this.isMeasuring) {
      this.cancelMeasurement();
    }
    
    // Remove preview line but keep completed measurements visible
    this.removePreviewElements();
  }

  dispose(): void {
    // Remove all measurements from scene
    this.clearAllMeasurements();

    // Remove preview elements
    this.removePreviewElements();

    // Dispose all materials
    this.dimensionLineMaterial?.dispose();
    this.previewLineMaterial?.dispose();
    this.arrowMaterial?.dispose();
    this.extensionLineMaterial?.dispose();
    this.markerMaterial?.dispose();

    // Reset state
    this.scene = null;
    this._camera = null;
    this.isActive = false;
    this.isMeasuring = false;
    this.startPoint = null;
  }

  // ============ HELPER METHODS ============

  private generateId(): string {
    return `measurement-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private handleClick(
    worldPosition: THREE.Vector3,
    _shiftKey: boolean,
    _ctrlKey: boolean
  ): void {
    if (!worldPosition) return;

    // Position is already snapped to grid vertex by ThreeCanvas
    const snappedPosition = worldPosition.clone();

    if (!this.isMeasuring) {
      // First click: set start point
      this.startPoint = snappedPosition.clone();
      this.isMeasuring = true;
      
      // Create start point marker
      this.createStartPointMarker(this.startPoint);
      
      // Create preview line
      this.createPreviewLine(this.startPoint);
    } else {
      // Second click: complete measurement
      this.completeMeasurement(snappedPosition);
    }
  }

  private handleMouseMove(
    worldPosition: THREE.Vector3,
    _shiftKey: boolean,
    _ctrlKey: boolean
  ): void {
    if (!this.startPoint || !this.previewLine || !worldPosition) return;

    // Position is already snapped to grid vertex by ThreeCanvas
    const snappedPosition = worldPosition.clone();

    // Update preview line geometry
    const geometry = this.previewLine.geometry as THREE.BufferGeometry;
    const positions = geometry.attributes.position;
    
    positions.setXYZ(1, snappedPosition.x, snappedPosition.y, snappedPosition.z);
    positions.needsUpdate = true;

    // Recompute line distances for dashed line
    this.previewLine.computeLineDistances();

    // Update preview group with dimension visualization
    this.updatePreviewGroup(this.startPoint, snappedPosition);
  }

  private createStartPointMarker(position: THREE.Vector3): void {
    if (!this.scene) return;

    // Create a small sphere to mark the start point
    const geometry = new THREE.SphereGeometry(0.03, 16, 16);
    this.startPointMarker = new THREE.Mesh(geometry, this.markerMaterial);
    this.startPointMarker.position.copy(position);
    this.scene.add(this.startPointMarker);
  }

  private createPreviewLine(startPoint: THREE.Vector3): void {
    if (!this.scene) return;

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array([
      startPoint.x, startPoint.y, startPoint.z,
      startPoint.x, startPoint.y, startPoint.z,
    ]);
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    this.previewLine = new THREE.Line(geometry, this.previewLineMaterial);
    this.previewLine.computeLineDistances();
    this.scene.add(this.previewLine);

    // Create preview group for dimension visualization
    this.previewGroup = new THREE.Group();
    this.scene.add(this.previewGroup);
  }

  private updatePreviewGroup(start: THREE.Vector3, end: THREE.Vector3): void {
    if (!this.previewGroup) return;

    // Clear previous preview elements
    while (this.previewGroup.children.length > 0) {
      const child = this.previewGroup.children[0];
      this.previewGroup.remove(child);
      this.disposeObject(child);
    }

    // Add dimension text preview
    const distance = this.calculateDistance(start, end);
    const midPoint = start.clone().add(end).multiplyScalar(0.5);
    
    // Calculate offset for text positioning
    const direction = end.clone().sub(start).normalize();
    const perpendicular = new THREE.Vector3(-direction.y, direction.x, 0).normalize();
    const textPosition = midPoint.clone().add(perpendicular.multiplyScalar(DIMENSION_LINE_OFFSET + TEXT_OFFSET));

    const textSprite = this.createTextSprite(this.formatDistance(distance), textPosition, start, end);
    this.previewGroup.add(textSprite);
  }

  private cancelMeasurement(): void {
    this.isMeasuring = false;
    this.startPoint = null;

    // Remove preview elements
    this.removePreviewElements();

    // Trigger callback
    this.onMeasurementCancel?.();
  }

  private removePreviewElements(): void {
    if (this.previewLine && this.scene) {
      this.scene.remove(this.previewLine);
      this.previewLine.geometry.dispose();
      this.previewLine = null;
    }

    if (this.startPointMarker && this.scene) {
      this.scene.remove(this.startPointMarker);
      (this.startPointMarker.geometry as THREE.BufferGeometry).dispose();
      this.startPointMarker = null;
    }

    if (this.previewGroup && this.scene) {
      this.scene.remove(this.previewGroup);
      this.disposeGroup(this.previewGroup);
      this.previewGroup = null;
    }
  }

  private completeMeasurement(endPoint: THREE.Vector3): void {
    if (!this.startPoint || !this.scene) return;

    const id = this.generateId();
    const distance = this.calculateDistance(this.startPoint, endPoint);
    const lineGroup = this.createDimensionLineGroup(this.startPoint, endPoint);
    lineGroup.userData.measurementId = id;

    // Add to scene
    this.scene.add(lineGroup);

    // Create measurement record
    const measurement: Measurement = {
      id,
      startPoint: this.startPoint.clone(),
      endPoint: endPoint.clone(),
      distance,
      lineGroup,
    };

    // Store measurement
    this.measurements.set(id, measurement);

    // Reset state for next measurement
    this.isMeasuring = false;
    this.startPoint = null;

    // Remove preview elements
    this.removePreviewElements();

    // Trigger callbacks
    this.onMeasurementComplete?.(measurement);
    this.onMeasurementsChange?.(this.getMeasurements());
  }

  private createDimensionLineGroup(
    start: THREE.Vector3,
    end: THREE.Vector3
  ): THREE.Group {
    const group = new THREE.Group();

    // Clone materials for this measurement so highlighting doesn't affect others
    const localDimensionLineMaterial = this.dimensionLineMaterial.clone();
    const localExtensionLineMaterial = this.extensionLineMaterial.clone();
    const localArrowMaterial = this.arrowMaterial.clone();

    // Calculate direction and perpendicular vectors
    const direction = end.clone().sub(start).normalize();
    const perpendicular = new THREE.Vector3(-direction.y, direction.x, 0).normalize();
    
    // Offset positions for dimension line (above the measured points)
    const offsetStart = start.clone().add(perpendicular.multiplyScalar(DIMENSION_LINE_OFFSET));
    const offsetEnd = end.clone().add(perpendicular.multiplyScalar(DIMENSION_LINE_OFFSET));

    // 1. Create extension lines (from points to dimension line)
    const extensionLine1 = this.createExtensionLine(start, offsetStart, perpendicular, localExtensionLineMaterial);
    const extensionLine2 = this.createExtensionLine(end, offsetEnd, perpendicular, localExtensionLineMaterial);
    group.add(extensionLine1);
    group.add(extensionLine2);

    // 2. Create arrow heads at both ends
    const arrow1 = this.createArrowHead(offsetStart, direction, localArrowMaterial);
    const arrow2 = this.createArrowHead(offsetEnd, direction.clone().negate(), localArrowMaterial);
    group.add(arrow1);
    group.add(arrow2);

    // 3. Create main dimension line (between arrows)
    const arrowInset = direction.clone().multiplyScalar(ARROW_LENGTH);
    const lineStart = offsetStart.clone().add(arrowInset);
    const lineEnd = offsetEnd.clone().sub(arrowInset);
    const dimensionLine = this.createLine(lineStart, lineEnd, localDimensionLineMaterial);
    group.add(dimensionLine);

    // 4. Create text sprite with distance label
    const distance = this.calculateDistance(start, end);
    const midPoint = offsetStart.clone().add(offsetEnd).multiplyScalar(0.5);
    const textPosition = midPoint.clone().add(perpendicular.multiplyScalar(TEXT_OFFSET));
    const textSprite = this.createTextSprite(this.formatDistance(distance), textPosition, start, end);
    group.add(textSprite);

    // 5. Add point markers at measured locations
    const marker1 = this.createPointMarker(start, localArrowMaterial);
    const marker2 = this.createPointMarker(end, localArrowMaterial);
    group.add(marker1);
    group.add(marker2);

    return group;
  }

  private createLine(
    start: THREE.Vector3,
    end: THREE.Vector3,
    material: THREE.LineBasicMaterial
  ): THREE.Line {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array([
      start.x, start.y, start.z,
      end.x, end.y, end.z,
    ]);
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return new THREE.Line(geometry, material);
  }

  private createExtensionLine(
    point: THREE.Vector3,
    offsetPoint: THREE.Vector3,
    perpendicular: THREE.Vector3,
    material: THREE.LineBasicMaterial
  ): THREE.Line {
    // Start with a gap from the measured point
    const gapStart = point.clone().add(perpendicular.clone().multiplyScalar(EXTENSION_GAP));
    // Extend past the dimension line (overshoot)
    const overshootEnd = offsetPoint.clone().add(perpendicular.clone().multiplyScalar(EXTENSION_OVERSHOOT));

    return this.createLine(gapStart, overshootEnd, material);
  }

  private createArrowHead(
    position: THREE.Vector3,
    direction: THREE.Vector3,
    material: THREE.MeshBasicMaterial
  ): THREE.Mesh {
    // Create a filled arrow triangle (45-degree angle, 8px length)
    const shape = new THREE.Shape();
    const arrowWidth = ARROW_LENGTH * Math.tan(Math.PI / 4); // 45-degree angle

    // Triangle pointing in positive X direction
    shape.moveTo(0, 0);
    shape.lineTo(-ARROW_LENGTH, arrowWidth / 2);
    shape.lineTo(-ARROW_LENGTH, -arrowWidth / 2);
    shape.closePath();

    const geometry = new THREE.ShapeGeometry(shape);
    const mesh = new THREE.Mesh(geometry, material);

    // Position and rotate to point in the given direction
    mesh.position.copy(position);
    const angle = Math.atan2(direction.y, direction.x);
    mesh.rotation.z = angle;

    return mesh;
  }

  private createPointMarker(position: THREE.Vector3, material: THREE.MeshBasicMaterial): THREE.Mesh {
    const geometry = new THREE.CircleGeometry(0.02, 16);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(position);
    return mesh;
  }

  private createTextSprite(
    text: string,
    position: THREE.Vector3,
    _start: THREE.Vector3,
    _end: THREE.Vector3
  ): THREE.Sprite {
    // Create canvas for text rendering
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d')!;
    
    // Configure canvas size
    const fontSize = 48; // Higher resolution for clarity
    const fontFamily = 'Consolas, Monaco, "Courier New", monospace';
    context.font = `${fontSize}px ${fontFamily}`;
    
    // Measure text
    const metrics = context.measureText(text);
    const textWidth = metrics.width;
    const textHeight = fontSize;
    
    // Set canvas size with padding
    const padding = TEXT_PADDING * 4; // Scale up padding
    canvas.width = textWidth + padding * 2;
    canvas.height = textHeight + padding * 2;

    // Redraw after resize
    context.font = `${fontSize}px ${fontFamily}`;
    
    // Background with subtle shadow for visibility
    context.fillStyle = TEXT_BG_COLOR;
    context.shadowColor = 'rgba(0, 0, 0, 0.1)';
    context.shadowBlur = 4;
    context.shadowOffsetY = 2;
    context.roundRect(0, 0, canvas.width, canvas.height, 8);
    context.fill();
    
    // Reset shadow for text
    context.shadowColor = 'transparent';
    context.shadowBlur = 0;
    context.shadowOffsetY = 0;
    
    // Text - always horizontal for readability
    context.fillStyle = TEXT_COLOR;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, canvas.width / 2, canvas.height / 2);

    // Create sprite
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    
    const spriteMaterial = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    
    const sprite = new THREE.Sprite(spriteMaterial);
    
    // Scale sprite to appropriate world size
    const scale = 0.004; // Adjust based on scene scale
    sprite.scale.set(canvas.width * scale, canvas.height * scale, 1);
    
    // Position sprite - always above the measurement line
    sprite.position.copy(position);
    // Add slight Z offset to ensure label renders above line
    sprite.position.z += 0.01;

    return sprite;
  }

  private calculateDistance(p1: THREE.Vector3, p2: THREE.Vector3): number {
    return p1.distanceTo(p2);
  }

  private formatDistance(distance: number): string {
    return `${distance.toFixed(2)} m`;
  }

  // ============ UPDATE METHODS ============

  /**
   * Update a measurement's coordinates and refresh its geometry.
   */
  updateMeasurement(
    id: string,
    newStartPoint: { x: number; y: number; z: number },
    newEndPoint: { x: number; y: number; z: number }
  ): void {
    const measurement = this.measurements.get(id);
    if (!measurement || !this.scene) return;

    // Remove old line group from scene
    this.scene.remove(measurement.lineGroup);
    this.disposeGroup(measurement.lineGroup);

    // Update points
    const startVec = new THREE.Vector3(newStartPoint.x, newStartPoint.y, newStartPoint.z);
    const endVec = new THREE.Vector3(newEndPoint.x, newEndPoint.y, newEndPoint.z);

    // Calculate new distance
    const distance = this.calculateDistance(startVec, endVec);

    // Create new line group
    const lineGroup = this.createDimensionLineGroup(startVec, endVec);
    lineGroup.userData.measurementId = id;

    // Add to scene
    this.scene.add(lineGroup);

    // Update measurement record
    measurement.startPoint = startVec;
    measurement.endPoint = endVec;
    measurement.distance = distance;
    measurement.lineGroup = lineGroup;

    // Trigger callback
    this.onMeasurementsChange?.(this.getMeasurements());
  }

  // ============ CLEANUP METHODS ============

  removeMeasurement(id: string): void {
    const measurement = this.measurements.get(id);
    if (!measurement || !this.scene) return;

    // Remove group from scene
    this.scene.remove(measurement.lineGroup);
    
    // Dispose all geometries in the group
    this.disposeGroup(measurement.lineGroup);
    
    // Remove from map
    this.measurements.delete(id);

    // Trigger callback
    this.onMeasurementsChange?.(this.getMeasurements());
  }

  clearAllMeasurements(): void {
    for (const [id] of this.measurements) {
      this.removeMeasurement(id);
    }
    this.measurements.clear();
  }

  private disposeGroup(group: THREE.Group): void {
    group.traverse((child) => {
      this.disposeObject(child);
    });
  }

  private disposeObject(object: THREE.Object3D): void {
    if (object instanceof THREE.Mesh) {
      object.geometry?.dispose();
      if (object.material instanceof THREE.Material) {
        // Materials are cloned per measurement, so dispose them
        object.material.dispose();
      }
    } else if (object instanceof THREE.Line) {
      object.geometry?.dispose();
      if (object.material instanceof THREE.Material) {
        object.material.dispose();
      }
    } else if (object instanceof THREE.Sprite) {
      if (object.material instanceof THREE.SpriteMaterial) {
        object.material.map?.dispose();
        object.material.dispose();
      }
    }
  }

  // ============ SELECTION METHODS ============

  selectMeasurement(id: string): void {
    // Deselect previous
    if (this.selectedMeasurementId) {
      this.highlightMeasurement(this.selectedMeasurementId, false);
    }

    // Select new
    if (this.measurements.has(id)) {
      this.selectedMeasurementId = id;
      this.highlightMeasurement(id, true);
    }
  }

  deselectMeasurement(): void {
    if (this.selectedMeasurementId) {
      this.highlightMeasurement(this.selectedMeasurementId, false);
      this.selectedMeasurementId = null;
    }
  }

  private highlightMeasurement(id: string, highlight: boolean): void {
    const measurement = this.measurements.get(id);
    if (!measurement) return;

    // Change visual appearance for selection
    measurement.lineGroup.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        (child.material as THREE.MeshBasicMaterial).color.setHex(
          highlight ? 0xf59e0b : DIMENSION_LINE_COLOR
        );
      } else if (child instanceof THREE.Line) {
        (child.material as THREE.LineBasicMaterial).color.setHex(
          highlight ? 0xf59e0b : DIMENSION_LINE_COLOR
        );
      }
    });
  }

  // ============ PUBLIC HIGHLIGHT METHODS ============

  highlightMeasurementById(id: string, highlight: boolean): void {
    this.highlightMeasurement(id, highlight);
  }

  clearHighlight(): void {
    // Clear all highlights
    for (const [id] of this.measurements) {
      if (id !== this.selectedMeasurementId) {
        this.highlightMeasurement(id, false);
      }
    }
  }

  // ============ FIND MEASUREMENT AT POINT ============

  findMeasurementAtPoint(worldPosition: THREE.Vector3, threshold: number = 0.2): Measurement | null {
    let closestMeasurement: Measurement | null = null;
    let closestDistance = threshold;

    for (const measurement of this.measurements.values()) {
      // Calculate distance from point to line segment
      const distance = this.pointToLineDistance(
        worldPosition,
        measurement.startPoint,
        measurement.endPoint
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestMeasurement = measurement;
      }
    }

    return closestMeasurement;
  }

  private pointToLineDistance(
    point: THREE.Vector3,
    lineStart: THREE.Vector3,
    lineEnd: THREE.Vector3
  ): number {
    const line = lineEnd.clone().sub(lineStart);
    const len = line.length();
    
    if (len === 0) return point.distanceTo(lineStart);
    
    const t = Math.max(0, Math.min(1, 
      point.clone().sub(lineStart).dot(line) / (len * len)
    ));
    
    const projection = lineStart.clone().add(line.multiplyScalar(t));
    return point.distanceTo(projection);
  }
}