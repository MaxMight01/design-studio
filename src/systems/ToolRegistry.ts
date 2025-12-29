// ToolRegistry.ts - Plugin-based tool registration system
import type { ReactNode } from 'react';

export interface ToolConfig {
  id: string;
  name: string;
  icon: ReactNode;
  shortcut?: string;
  tooltip?: string;
  cursor?: string;
  onActivate?: () => void;
  onDeactivate?: () => void;
}

export interface Tool extends ToolConfig {
  isActive: boolean;
}

class ToolRegistry {
  private tools: Map<string, Tool> = new Map();
  private activeToolId: string | null = null;
  private listeners: Set<() => void> = new Set();
  
  // Cached snapshots to prevent infinite re-renders with useSyncExternalStore
  private cachedToolsArray: Tool[] = [];
  private snapshotVersion: number = 0;

  register(config: ToolConfig): void {
    const tool: Tool = {
      ...config,
      isActive: false,
    };
    this.tools.set(tool.id, tool);
    this.invalidateCache();
    this.notifyListeners();
  }

  unregister(id: string): void {
    if (this.activeToolId === id) {
      this.deactivate(id);
    }
    this.tools.delete(id);
    this.invalidateCache();
    this.notifyListeners();
  }

  activate(id: string): void {
    const tool = this.tools.get(id);
    if (!tool) return;

    // Deactivate current tool
    if (this.activeToolId && this.activeToolId !== id) {
      this.deactivate(this.activeToolId);
    }

    // Activate new tool
    tool.isActive = true;
    tool.onActivate?.();
    this.activeToolId = id;
    this.invalidateCache();
    this.notifyListeners();
  }

  deactivate(id: string): void {
    const tool = this.tools.get(id);
    if (!tool) return;

    tool.isActive = false;
    tool.onDeactivate?.();
    
    if (this.activeToolId === id) {
      this.activeToolId = null;
    }
    this.invalidateCache();
    this.notifyListeners();
  }

  toggle(id: string): void {
    const tool = this.tools.get(id);
    if (!tool) return;

    if (tool.isActive) {
      this.deactivate(id);
    } else {
      this.activate(id);
    }
  }

  getActiveTool(): Tool | null {
    return this.activeToolId ? this.tools.get(this.activeToolId) || null : null;
  }

  getActiveToolId(): string | null {
    return this.activeToolId;
  }

  /**
   * Returns a stable reference to the tools array.
   * Only creates a new array when the cache has been invalidated.
   * This is critical for useSyncExternalStore to work correctly.
   */
  getAllTools(): Tool[] {
    return this.cachedToolsArray;
  }

  getTool(id: string): Tool | undefined {
    return this.tools.get(id);
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /**
   * Find a tool by its keyboard shortcut.
   * Shortcuts are case-insensitive.
   */
  findToolByShortcut(key: string): Tool | undefined {
    const upperKey = key.toUpperCase();
    for (const tool of this.tools.values()) {
      if (tool.shortcut?.toUpperCase() === upperKey) {
        return tool;
      }
    }
    return undefined;
  }

  /**
   * Handle keyboard shortcut - activates the tool with matching shortcut.
   * Returns true if a tool was toggled.
   */
  handleShortcut(key: string): boolean {
    const tool = this.findToolByShortcut(key);
    if (tool) {
      this.toggle(tool.id);
      return true;
    }
    return false;
  }

  /**
   * Invalidates the cached tools array, creating a new reference.
   * Called whenever the tools state changes.
   */
  private invalidateCache(): void {
    this.cachedToolsArray = Array.from(this.tools.values());
    this.snapshotVersion++;
  }

  private notifyListeners(): void {
    this.listeners.forEach((listener) => listener());
  }
}

// Singleton instance
export const toolRegistry = new ToolRegistry();
export default ToolRegistry;
