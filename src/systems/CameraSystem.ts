// CameraSystem.ts - Camera control system with focal point rotation
import * as THREE from 'three';

export interface CameraControlsConfig {
  enableRotate: boolean;
  enablePan: boolean;
  enableZoom: boolean;
  rotateSpeed: number;
  panSpeed: number;
  zoomSpeed: number;
  dampingFactor: number;
  minDistance: number;
  maxDistance: number;
}

const DEFAULT_CONFIG: CameraControlsConfig = {
  enableRotate: true,
  enablePan: true,
  enableZoom: true,
  rotateSpeed: 0.5,
  panSpeed: 0.33,
  zoomSpeed: 1.0,
  dampingFactor: 0.1,
  minDistance: 2,
  maxDistance: 50,
};

export class CameraSystem {
  private camera: THREE.PerspectiveCamera;
  private domElement: HTMLElement;
  private config: CameraControlsConfig;

  // State
  private isEnabled: boolean = true;
  private isDragging: boolean = false;
  private dragButton: number = -1;
  
  // Spherical coordinates for orbit
  private spherical: THREE.Spherical = new THREE.Spherical();
  private sphericalDelta: THREE.Spherical = new THREE.Spherical();
  
  // Target (focal point) - this is what we orbit around
  private target: THREE.Vector3 = new THREE.Vector3(0, 0, 0);
  
  // Damping
  private panOffset: THREE.Vector3 = new THREE.Vector3();
  private scale: number = 1;
  
  // Mouse tracking
  private rotateStart: THREE.Vector2 = new THREE.Vector2();
  private rotateEnd: THREE.Vector2 = new THREE.Vector2();
  private rotateDelta: THREE.Vector2 = new THREE.Vector2();
  private panStart: THREE.Vector2 = new THREE.Vector2();
  private panEnd: THREE.Vector2 = new THREE.Vector2();
  private panDelta: THREE.Vector2 = new THREE.Vector2();

  // Callbacks
  private onChangeCallback?: () => void;

  constructor(camera: THREE.PerspectiveCamera, domElement: HTMLElement, config?: Partial<CameraControlsConfig>) {
    this.camera = camera;
    this.domElement = domElement;
    this.config = { ...DEFAULT_CONFIG, ...config };
    
    this.bindEvents();
    this.update(); // Initialize spherical coordinates
  }

  private bindEvents(): void {
    this.domElement.addEventListener('mousedown', this.onMouseDown);
    this.domElement.addEventListener('mousemove', this.onMouseMove);
    this.domElement.addEventListener('mouseup', this.onMouseUp);
    this.domElement.addEventListener('mouseleave', this.onMouseUp);
    this.domElement.addEventListener('wheel', this.onMouseWheel, { passive: false });
    this.domElement.addEventListener('contextmenu', this.onContextMenu);
  }

  private unbindEvents(): void {
    this.domElement.removeEventListener('mousedown', this.onMouseDown);
    this.domElement.removeEventListener('mousemove', this.onMouseMove);
    this.domElement.removeEventListener('mouseup', this.onMouseUp);
    this.domElement.removeEventListener('mouseleave', this.onMouseUp);
    this.domElement.removeEventListener('wheel', this.onMouseWheel);
    this.domElement.removeEventListener('contextmenu', this.onContextMenu);
  }

  private onContextMenu = (event: Event): void => {
    event.preventDefault();
  };

  private onMouseDown = (event: MouseEvent): void => {
    if (!this.isEnabled) return;
    
    event.preventDefault();
    this.isDragging = true;
    this.dragButton = event.button;

    if (event.button === 1 && this.config.enableRotate) {
      // MMB - Rotate
      this.rotateStart.set(event.clientX, event.clientY);
    } else if (event.button === 2 && this.config.enablePan) {
      // RMB - Pan
      this.panStart.set(event.clientX, event.clientY);
    }
  };

  private onMouseMove = (event: MouseEvent): void => {
    if (!this.isEnabled || !this.isDragging) return;

    if (this.dragButton === 1 && this.config.enableRotate) {
      // MMB - Rotate around focal point
      this.rotateEnd.set(event.clientX, event.clientY);
      this.rotateDelta.subVectors(this.rotateEnd, this.rotateStart).multiplyScalar(this.config.rotateSpeed);

      const element = this.domElement;
      // Rotate left/right (around Y axis equivalent in spherical = theta)
      this.sphericalDelta.theta -= (2 * Math.PI * this.rotateDelta.x / element.clientHeight);
      // Rotate up/down (phi)
      this.sphericalDelta.phi -= (2 * Math.PI * this.rotateDelta.y / element.clientHeight);

      this.rotateStart.copy(this.rotateEnd);
    } else if (this.dragButton === 2 && this.config.enablePan) {
      // RMB - Pan
      this.panEnd.set(event.clientX, event.clientY);
      this.panDelta.subVectors(this.panEnd, this.panStart).multiplyScalar(this.config.panSpeed);

      this.pan(this.panDelta.x, this.panDelta.y);

      this.panStart.copy(this.panEnd);
    }

    this.update();
  };

  private onMouseUp = (): void => {
    this.isDragging = false;
    this.dragButton = -1;
  };

  private onMouseWheel = (event: WheelEvent): void => {
    if (!this.isEnabled || !this.config.enableZoom) return;
    
    event.preventDefault();

    if (event.deltaY < 0) {
      this.scale /= Math.pow(0.95, this.config.zoomSpeed);
    } else if (event.deltaY > 0) {
      this.scale *= Math.pow(0.95, this.config.zoomSpeed);
    }

    this.update();
  };

  private pan(deltaX: number, deltaY: number): void {
    const offset = new THREE.Vector3();
    const position = this.camera.position;

    // Get the camera's local axes
    offset.copy(position).sub(this.target);
    let targetDistance = offset.length();

    // Calculate pan based on FOV and distance
    targetDistance *= Math.tan((this.camera.fov / 2) * Math.PI / 180.0);

    // Pan left/right
    const panLeft = new THREE.Vector3();
    panLeft.setFromMatrixColumn(this.camera.matrix, 0); // Get X column
    panLeft.multiplyScalar(-2 * deltaX * targetDistance / this.domElement.clientHeight);
    this.panOffset.add(panLeft);

    // Pan up/down
    const panUp = new THREE.Vector3();
    panUp.setFromMatrixColumn(this.camera.matrix, 1); // Get Y column
    panUp.multiplyScalar(2 * deltaY * targetDistance / this.domElement.clientHeight);
    this.panOffset.add(panUp);
  }

  update(): void {
    const position = this.camera.position;
    const offset = new THREE.Vector3();

    // Current position relative to target
    offset.copy(position).sub(this.target);

    // Convert to spherical coordinates
    this.spherical.setFromVector3(offset);

    // Apply rotation deltas
    this.spherical.theta += this.sphericalDelta.theta;
    this.spherical.phi += this.sphericalDelta.phi;

    // Restrict phi to be between desired limits
    this.spherical.phi = Math.max(0.01, Math.min(Math.PI - 0.01, this.spherical.phi));

    // Apply scale (zoom)
    this.spherical.radius *= this.scale;

    // Restrict radius
    this.spherical.radius = Math.max(this.config.minDistance, Math.min(this.config.maxDistance, this.spherical.radius));

    // Apply pan offset to target
    this.target.add(this.panOffset);

    // Convert back to Cartesian
    offset.setFromSpherical(this.spherical);

    // Set new camera position
    position.copy(this.target).add(offset);

    // Look at target
    this.camera.lookAt(this.target);

    // Apply damping
    this.sphericalDelta.theta *= (1 - this.config.dampingFactor);
    this.sphericalDelta.phi *= (1 - this.config.dampingFactor);
    this.panOffset.multiplyScalar(1 - this.config.dampingFactor);

    // Reset scale
    if (Math.abs(this.scale - 1) > 0.001) {
      this.scale = 1 + (this.scale - 1) * (1 - this.config.dampingFactor);
    } else {
      this.scale = 1;
    }

    this.onChangeCallback?.();
  }

  // Public properties for external control
  get enableRotate(): boolean {
    return this.config.enableRotate;
  }

  set enableRotate(value: boolean) {
    this.config.enableRotate = value;
  }

  get enablePan(): boolean {
    return this.config.enablePan;
  }

  set enablePan(value: boolean) {
    this.config.enablePan = value;
  }

  get enableZoom(): boolean {
    return this.config.enableZoom;
  }

  set enableZoom(value: boolean) {
    this.config.enableZoom = value;
  }

  // Public methods
  setEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
  }

  getEnabled(): boolean {
    return this.isEnabled;
  }

  setTarget(x: number, y: number, z: number): void {
    this.target.set(x, y, z);
    this.update();
  }

  getTarget(): THREE.Vector3 {
    return this.target.clone();
  }

  setConfig(config: Partial<CameraControlsConfig>): void {
    this.config = { ...this.config, ...config };
  }

  onChange(callback: () => void): void {
    this.onChangeCallback = callback;
  }

  dispose(): void {
    this.unbindEvents();
  }
}
