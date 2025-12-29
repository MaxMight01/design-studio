// ThreeCanvas.tsx - Three.js Canvas with improved camera and measurement integration
import { useRef, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import * as THREE from 'three';
import { CameraSystem } from '../systems/CameraSystem';
import { MeasurementSystem } from '../systems/MeasurementSystem';
import type { Measurement } from '../systems/MeasurementSystem';
import { EVENT_TYPES } from '../Events';

export interface ThreeCanvasHandle {
  measurementSystem: MeasurementSystem | null;
  cameraSystem: CameraSystem | null;
  scene: THREE.Scene | null;
  camera: THREE.Camera | null;
}

interface ThreeCanvasProps {
  isMeasurementActive: boolean;
  hoveredMeasurementId?: string | null;
  onMeasurementComplete?: (measurement: Measurement) => void;
  onMeasurementCancel?: () => void;
  onMeasurementsChange?: (measurements: Measurement[]) => void;
}

const ThreeCanvas = forwardRef<ThreeCanvasHandle, ThreeCanvasProps>(
  ({ isMeasurementActive, hoveredMeasurementId, onMeasurementComplete, onMeasurementCancel, onMeasurementsChange }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const cameraSystemRef = useRef<CameraSystem | null>(null);
    const measurementSystemRef = useRef<MeasurementSystem | null>(null);
    const raycasterRef = useRef<THREE.Raycaster>(new THREE.Raycaster());
    const groundPlaneRef = useRef<THREE.Mesh | null>(null);
    const animationFrameRef = useRef<number>(0);

    // Expose refs to parent
    useImperativeHandle(ref, () => ({
      measurementSystem: measurementSystemRef.current,
      cameraSystem: cameraSystemRef.current,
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

      // Camera setup
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.set(0, -10, 10);
      camera.lookAt(0, 0, 0);
      cameraRef.current = camera;

      // Renderer setup with improved settings
      const renderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: true,
        logarithmicDepthBuffer: true // Helps with z-fighting
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.sortObjects = true;
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;

      // Custom camera controls with focal point rotation
      const cameraSystem = new CameraSystem(camera, renderer.domElement, {
        enableRotate: true,
        enablePan: true,
        enableZoom: true,
        dampingFactor: 0.1,
        minDistance: 2,
        maxDistance: 100,
      });
      cameraSystemRef.current = cameraSystem;

      // Grid helper for visual reference
      const gridHelper = new THREE.GridHelper(40, 40, 0xcccccc, 0xe0e0e0);
      gridHelper.rotation.x = Math.PI / 2;
      gridHelper.position.z = -0.001; // Slight offset to prevent z-fighting
      scene.add(gridHelper);

      // Invisible ground plane for raycasting
      const groundGeometry = new THREE.PlaneGeometry(200, 200);
      const groundMaterial = new THREE.MeshBasicMaterial({
        visible: false,
        side: THREE.DoubleSide,
      });
      const groundPlane = new THREE.Mesh(groundGeometry, groundMaterial);
      groundPlane.name = 'ground';
      scene.add(groundPlane);
      groundPlaneRef.current = groundPlane;

      // Axes helper
      const axesHelper = new THREE.AxesHelper(3);
      axesHelper.position.z = 0.001;
      scene.add(axesHelper);

      // Ambient light
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
      scene.add(ambientLight);

      // Directional light
      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
      directionalLight.position.set(10, 10, 20);
      scene.add(directionalLight);

      // Initialize Measurement System
      const measurementSystem = MeasurementSystem.createReference() as MeasurementSystem;
      measurementSystem.init({ scene, camera });
      measurementSystemRef.current = measurementSystem;

      // Animation loop
      const animate = () => {
        animationFrameRef.current = requestAnimationFrame(animate);
        cameraSystem.update();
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
        
        cameraSystem.dispose();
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
          // Disable camera rotation during measurement (preserve pan/zoom)
          if (cameraSystemRef.current) {
            cameraSystemRef.current.enableRotate = false;
          }
        } else {
          measurementSystemRef.current.deactivate();
          // Re-enable camera rotation
          if (cameraSystemRef.current) {
            cameraSystemRef.current.enableRotate = true;
          }
        }
      }
    }, [isMeasurementActive]);

    // Handle hover highlight from sidebar
    useEffect(() => {
      if (!measurementSystemRef.current) return;
      
      if (hoveredMeasurementId) {
        measurementSystemRef.current.highlightMeasurementById(hoveredMeasurementId, true);
      } else {
        measurementSystemRef.current.clearHighlight();
      }
    }, [hoveredMeasurementId]);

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

ThreeCanvas.displayName = 'ThreeCanvas';

export default ThreeCanvas;
