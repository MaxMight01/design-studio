// ReferenceObjectSystem.ts - Manages non-interactive 3D reference objects for measurement context
import * as THREE from 'three';

export type ReferenceObjectType = 'cube' | 'sphere' | 'pyramid' | 'cylinder' | 'cone';

export interface ReferenceObjectDefinition {
  type: ReferenceObjectType;
  name: string;
  icon: string; // Unicode symbol for simple display
  defaultSize: number;
  color: number;
}

export interface SpawnedReferenceObject {
  id: string;
  type: ReferenceObjectType;
  name: string;
  mesh: THREE.Mesh;
  position: THREE.Vector3;
  size: number;
}

// Predefined object library
// Objects are ~40% of grid size (40 units), so defaultSize = 16
export const OBJECT_LIBRARY: ReferenceObjectDefinition[] = [
  { type: 'cube', name: 'Cube', icon: '◼', defaultSize: 16, color: 0x6366f1 },
  { type: 'sphere', name: 'Sphere', icon: '●', defaultSize: 16, color: 0x10b981 },
  { type: 'pyramid', name: 'Pyramid', icon: '▲', defaultSize: 16, color: 0xf59e0b },
  { type: 'cylinder', name: 'Cylinder', icon: '▮', defaultSize: 16, color: 0xec4899 },
  { type: 'cone', name: 'Cone', icon: '◆', defaultSize: 16, color: 0x8b5cf6 },
];

class ReferenceObjectSystem {
  private scene: THREE.Scene | null = null;
  private objects: Map<string, SpawnedReferenceObject> = new Map();
  private listeners: Set<() => void> = new Set();
  
  // Cached snapshot for useSyncExternalStore
  private cachedObjectsArray: SpawnedReferenceObject[] = [];
  private spawnCounter: number = 0;

  init(scene: THREE.Scene): void {
    this.scene = scene;
  }

  getObjects(): SpawnedReferenceObject[] {
    return this.cachedObjectsArray;
  }

  getObjectLibrary(): ReferenceObjectDefinition[] {
    return OBJECT_LIBRARY;
  }

  spawnObject(type: ReferenceObjectType, position?: THREE.Vector3): SpawnedReferenceObject | null {
    if (!this.scene) return null;

    const definition = OBJECT_LIBRARY.find(def => def.type === type);
    if (!definition) return null;

    this.spawnCounter++;
    const id = `ref-obj-${Date.now()}-${this.spawnCounter}`;
    
    // Create geometry based on type
    const geometry = this.createGeometry(type, definition.defaultSize);
    
    // Create material with slight transparency for reference appearance
    const material = new THREE.MeshPhongMaterial({
      color: definition.color,
      transparent: true,
      opacity: 0.85,
      flatShading: type === 'pyramid',
    });

    const mesh = new THREE.Mesh(geometry, material);
    
    // Set position - default to grid-aligned position if not specified
    const spawnPosition = position?.clone() ?? new THREE.Vector3(0, 0, definition.defaultSize / 2);
    mesh.position.copy(spawnPosition);
    
    // Mark as reference object (non-interactive for raycasting)
    mesh.userData.isReferenceObject = true;
    mesh.userData.referenceObjectId = id;
    mesh.name = `reference-${type}-${id}`;

    this.scene.add(mesh);

    const spawnedObject: SpawnedReferenceObject = {
      id,
      type,
      name: `${definition.name} ${this.spawnCounter}`,
      mesh,
      position: spawnPosition,
      size: definition.defaultSize,
    };

    this.objects.set(id, spawnedObject);
    this.invalidateCache();
    this.notifyListeners();

    return spawnedObject;
  }

  removeObject(id: string): void {
    const obj = this.objects.get(id);
    if (!obj || !this.scene) return;

    this.scene.remove(obj.mesh);
    obj.mesh.geometry.dispose();
    if (obj.mesh.material instanceof THREE.Material) {
      obj.mesh.material.dispose();
    }

    this.objects.delete(id);
    this.invalidateCache();
    this.notifyListeners();
  }

  clearAllObjects(): void {
    for (const id of this.objects.keys()) {
      this.removeObject(id);
    }
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  dispose(): void {
    this.clearAllObjects();
    this.listeners.clear();
    this.scene = null;
  }

  private createGeometry(type: ReferenceObjectType, size: number): THREE.BufferGeometry {
    switch (type) {
      case 'cube':
        return new THREE.BoxGeometry(size, size, size);
      
      case 'sphere':
        return new THREE.SphereGeometry(size / 2, 32, 32);
      
      case 'pyramid':
        // Pyramid is a cone with 4 radial segments
        return new THREE.ConeGeometry(size / 2, size, 4);
      
      case 'cylinder':
        return new THREE.CylinderGeometry(size / 2, size / 2, size, 32);
      
      case 'cone':
        return new THREE.ConeGeometry(size / 2, size, 32);
      
      default:
        return new THREE.BoxGeometry(size, size, size);
    }
  }

  private invalidateCache(): void {
    this.cachedObjectsArray = Array.from(this.objects.values());
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener());
  }
}

// Singleton instance
export const referenceObjectSystem = new ReferenceObjectSystem();
export default ReferenceObjectSystem;
