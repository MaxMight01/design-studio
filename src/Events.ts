import * as THREE from 'three';

export const EVENT_TYPES = {
  MOUSE: {
    CATEGORY: 'MOUSE',
    CLICK: 'MOUSE_CLICK',
    MOVE: 'MOUSE_MOVE',
    DOWN: 'MOUSE_DOWN',
    UP: 'MOUSE_UP',
  },
  KEYBOARD: {
    CATEGORY: 'KEY',
    KEY_DOWN: 'KEY_DOWN',
    KEY_UP: 'KEY_UP',
  },
  UI: {
    CATEGORY: 'UI',
    MEASUREMENT: {
      START: 'UI_MEASUREMENT_START',
      COMPLETE: 'UI_MEASUREMENT_COMPLETE',
      CANCEL: 'UI_MEASUREMENT_CANCEL',
      HISTORY_UPDATE: 'UI_MEASUREMENT_HISTORY_UPDATE',
    },
  },
} as const;

// Mouse click event data
export interface MouseClickEventData {
  type: 'MOUSE_CLICK';
  position: { x: number; y: number };        // Screen coordinates
  worldPosition: THREE.Vector3;              // 3D world position (raycasted)
  button: 0 | 1 | 2;                         // Left, Middle, Right
  shiftKey: boolean;
  ctrlKey: boolean;
}

// Mouse move event data
export interface MouseMoveEventData {
  type: 'MOUSE_MOVE';
  position: { x: number; y: number };        // Screen coordinates
  worldPosition: THREE.Vector3;              // 3D world position (raycasted)
  shiftKey: boolean;
  ctrlKey: boolean;
}

// Keyboard event data
export interface KeyboardEventData {
  type: 'KEY_DOWN' | 'KEY_UP';
  key: string;                               // e.g., 'Escape', 'Enter', 'Shift'
  code: string;                              // e.g., 'Escape', 'Enter', 'ShiftLeft'
}

// Union type for all event data
export type EventData = MouseClickEventData | MouseMoveEventData | KeyboardEventData;
