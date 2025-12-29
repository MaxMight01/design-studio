// ThreeCanvas.tsx - Three.js Canvas with Measurement Tool Integration
import { useRef, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { MeasurementSystem } from '../systems/MeasurementSystem';
import type { Measurement } from '../systems/MeasurementSystem';
import { EVENT_TYPES } from '../Events';

export interface ThreeCanvasHandle {
  measurementSystem: MeasurementSystem | null;
  scene: THREE.Scene | null;
  camera: THREE.Camera | null;
}

interface ThreeCanvasProps {
  isMeasurementActive: boolean;
  onMeasurementComplete?: (measurement: Measurement) => void;
  onMeasurementCancel?: () => void;
  onMeasurementsChange?: (measurements: Measurement[]) => void;
}

const ThreeCanvas = forwardRef<ThreeCanvasHandle, ThreeCanvasProps>(
  ({ isMeasurementActive, onMeasurementComplete, onMeasurementCancel, onMeasurementsChange }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const controlsRef = useRef<OrbitControls | null>(null);
    const measurementSystemRef = useRef<MeasurementSystem | null>(null);
    const raycasterRef = useRef<THREE.Raycaster>(new THREE.Raycaster());
    const groundPlaneRef = useRef<THREE.Mesh | null>(null);
    const animationFrameRef = useRef<number>(0);

    // Expose refs to parent
    useImperativeHandle(ref, () => ({
      measurementSystem: measurementSystemRef.current,
      scene: sceneRef.current,
      camera: cameraRef.current,
    }));

    // Initialize Three.js scene
    useEffect(() => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const width = container.clientWidth;
      const height = container.clientHeight;

      // Scene setup
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xf0f4f8);
      sceneRef.current = scene;

      // Camera setup - orthographic-like perspective for engineering view
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.set(0, 0, 10);
      camera.lookAt(0, 0, 0);
      cameraRef.current = camera;

      // Renderer setup
      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;

      // Orbit controls for camera manipulation
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.screenSpacePanning = true;
      controls.enableRotate = true;
      controls.minDistance = 2;
      controls.maxDistance = 50;
      controlsRef.current = controls;

      // Grid helper for visual reference
      const gridHelper = new THREE.GridHelper(20, 20, 0xcccccc, 0xe0e0e0);
      gridHelper.rotation.x = Math.PI / 2; // Rotate to XY plane
      scene.add(gridHelper);

      // Invisible ground plane for raycasting
      const groundGeometry = new THREE.PlaneGeometry(100, 100);
      const groundMaterial = new THREE.MeshBasicMaterial({
        visible: false,
        side: THREE.DoubleSide,
      });
      const groundPlane = new THREE.Mesh(groundGeometry, groundMaterial);
      groundPlane.name = 'ground';
      scene.add(groundPlane);
      groundPlaneRef.current = groundPlane;

      // Add some example objects for measurement context
    //   createExampleObjects(scene);

      // Axes helper
      const axesHelper = new THREE.AxesHelper(2);
      scene.add(axesHelper);

      // Ambient light
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
      scene.add(ambientLight);

      // Directional light
      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
      directionalLight.position.set(5, 10, 5);
      scene.add(directionalLight);

      // Initialize Measurement System
      const measurementSystem = MeasurementSystem.createReference() as MeasurementSystem;
      measurementSystem.init({ scene, camera });
      measurementSystemRef.current = measurementSystem;

      // Animation loop
      const animate = () => {
        animationFrameRef.current = requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
      };
      animate();

      // Handle resize
      const handleResize = () => {
        if (!container || !camera || !renderer) return;
        const newWidth = container.clientWidth;
        const newHeight = container.clientHeight;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
      };
      window.addEventListener('resize', handleResize);

      // Cleanup
      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameRef.current);
        
        if (measurementSystemRef.current) {
          measurementSystemRef.current.dispose();
        }
        
        controls.dispose();
        renderer.dispose();
        
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        
        // Dispose scene objects
        scene.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.geometry?.dispose();
            if (object.material instanceof THREE.Material) {
              object.material.dispose();
            }
          }
        });
      };
    }, []);

    // Set up callbacks when they change
    useEffect(() => {
      if (measurementSystemRef.current) {
        if (onMeasurementComplete) {
          measurementSystemRef.current.setOnMeasurementComplete(onMeasurementComplete);
        }
        if (onMeasurementCancel) {
          measurementSystemRef.current.setOnMeasurementCancel(onMeasurementCancel);
        }
        if (onMeasurementsChange) {
          measurementSystemRef.current.setOnMeasurementsChange(onMeasurementsChange);
        }
      }
    }, [onMeasurementComplete, onMeasurementCancel, onMeasurementsChange]);

    // Handle measurement mode activation
    useEffect(() => {
      if (measurementSystemRef.current) {
        if (isMeasurementActive) {
          measurementSystemRef.current.activate();
          // Disable orbit controls rotation during measurement
          if (controlsRef.current) {
            controlsRef.current.enableRotate = false;
          }
        } else {
          measurementSystemRef.current.deactivate();
          // Re-enable orbit controls
          if (controlsRef.current) {
            controlsRef.current.enableRotate = true;
          }
        }
      }
    }, [isMeasurementActive]);

    // Raycast to get world position
    const getWorldPosition = useCallback((clientX: number, clientY: number): THREE.Vector3 | null => {
      if (!containerRef.current || !cameraRef.current || !groundPlaneRef.current) return null;

      const rect = containerRef.current.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((clientY - rect.top) / rect.height) * 2 + 1;

      const mouse = new THREE.Vector2(x, y);
      raycasterRef.current.setFromCamera(mouse, cameraRef.current);

      const intersects = raycasterRef.current.intersectObject(groundPlaneRef.current);
      if (intersects.length > 0) {
        return intersects[0].point.clone();
      }

      return null;
    }, []);

    // Mouse event handlers
    const handleMouseClick = useCallback((event: React.MouseEvent) => {
      if (!measurementSystemRef.current || !isMeasurementActive) return;

      const worldPosition = getWorldPosition(event.clientX, event.clientY);
      if (!worldPosition) return;

      measurementSystemRef.current.handleEvent(EVENT_TYPES.MOUSE.CATEGORY, {
        type: EVENT_TYPES.MOUSE.CLICK,
        position: { x: event.clientX, y: event.clientY },
        worldPosition,
        button: event.button as 0 | 1 | 2,
        shiftKey: event.shiftKey,
        ctrlKey: event.ctrlKey,
      });
    }, [isMeasurementActive, getWorldPosition]);

    const handleMouseMove = useCallback((event: React.MouseEvent) => {
      if (!measurementSystemRef.current || !isMeasurementActive) return;

      const worldPosition = getWorldPosition(event.clientX, event.clientY);
      if (!worldPosition) return;

      measurementSystemRef.current.handleEvent(EVENT_TYPES.MOUSE.CATEGORY, {
        type: EVENT_TYPES.MOUSE.MOVE,
        position: { x: event.clientX, y: event.clientY },
        worldPosition,
        shiftKey: event.shiftKey,
        ctrlKey: event.ctrlKey,
      });
    }, [isMeasurementActive, getWorldPosition]);

    // Keyboard event handler
    useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (!measurementSystemRef.current) return;

        measurementSystemRef.current.handleEvent(EVENT_TYPES.KEYBOARD.CATEGORY, {
          type: EVENT_TYPES.KEYBOARD.KEY_DOWN,
          key: event.key,
          code: event.code,
        });
      };

      const handleKeyUp = (event: KeyboardEvent) => {
        if (!measurementSystemRef.current) return;

        measurementSystemRef.current.handleEvent(EVENT_TYPES.KEYBOARD.CATEGORY, {
          type: EVENT_TYPES.KEYBOARD.KEY_UP,
          key: event.key,
          code: event.code,
        });
      };

      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('keyup', handleKeyUp);

      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
      };
    }, []);

    return (
      <div
        ref={containerRef}
        className={`three-canvas-container ${isMeasurementActive ? 'measurement-active' : ''}`}
        onClick={handleMouseClick}
        onMouseMove={handleMouseMove}
      />
    );
  }
);

// Create example objects for demonstration
function createExampleObjects(scene: THREE.Scene) {
  // Solar panel placeholder - a simple rectangle
  const panelGeometry = new THREE.PlaneGeometry(3, 2);
  const panelMaterial = new THREE.MeshStandardMaterial({
    color: 0x1e3a5f,
    metalness: 0.5,
    roughness: 0.3,
    side: THREE.DoubleSide,
  });
  const panel1 = new THREE.Mesh(panelGeometry, panelMaterial);
  panel1.position.set(-2, 0, 0.01);
  scene.add(panel1);

  const panel2 = new THREE.Mesh(panelGeometry, panelMaterial);
  panel2.position.set(2, 0, 0.01);
  scene.add(panel2);

  // Add some reference points
  const pointGeometry = new THREE.CircleGeometry(0.05, 16);
  const pointMaterial = new THREE.MeshBasicMaterial({ color: 0x10b981 });

  const points = [
    [-3.5, 1, 0.02],
    [-0.5, 1, 0.02],
    [0.5, 1, 0.02],
    [3.5, 1, 0.02],
    [-3.5, -1, 0.02],
    [-0.5, -1, 0.02],
    [0.5, -1, 0.02],
    [3.5, -1, 0.02],
  ];

  points.forEach((pos) => {
    const point = new THREE.Mesh(pointGeometry, pointMaterial);
    point.position.set(pos[0], pos[1], pos[2]);
    scene.add(point);
  });

  // Building outline
  const buildingGeometry = new THREE.EdgesGeometry(new THREE.PlaneGeometry(8, 5));
  const buildingMaterial = new THREE.LineBasicMaterial({ color: 0x6b7280 });
  const building = new THREE.LineSegments(buildingGeometry, buildingMaterial);
  building.position.set(0, -0.5, 0.005);
  scene.add(building);
}

ThreeCanvas.displayName = 'ThreeCanvas';

export default ThreeCanvas;
