// FloatingToolbar.tsx - Floating island-style toolbar with tool plugin system
import { memo, useCallback, useEffect, useSyncExternalStore } from 'react';
import { toolRegistry } from '../systems/ToolRegistry';
import type { Tool } from '../systems/ToolRegistry';

export interface FloatingToolbarProps {
  className?: string;
  onToolActivate?: (toolId: string) => void;
  onToolDeactivate?: (toolId: string) => void;
  onClearAll?: () => void;
  measurementCount?: number;
}

// Tool button component
const ToolButton = memo<{ tool: Tool; onClick: (id: string) => void }>(({ tool, onClick }) => {
  return (
    <button
      className={`toolbar-tool-btn ${tool.isActive ? 'active' : ''}`}
      onClick={() => onClick(tool.id)}
      title={tool.tooltip || tool.name}
      aria-label={tool.name}
      aria-pressed={tool.isActive}
    >
      <span className="tool-icon">{tool.icon}</span>
      {tool.shortcut && <span className="tool-shortcut">{tool.shortcut}</span>}
    </button>
  );
});

ToolButton.displayName = 'ToolButton';

const FloatingToolbar = memo<FloatingToolbarProps>(({ 
  className = '',
  onToolActivate,
  onToolDeactivate,
  onClearAll,
  measurementCount = 0,
}) => {
  // Subscribe to tool registry changes
  const tools = useSyncExternalStore(
    (callback) => toolRegistry.subscribe(callback),
    () => toolRegistry.getAllTools()
  );

  const activeToolId = useSyncExternalStore(
    (callback) => toolRegistry.subscribe(callback),
    () => toolRegistry.getActiveToolId()
  );

  // Notify parent of tool activation changes
  useEffect(() => {
    if (activeToolId) {
      onToolActivate?.(activeToolId);
    }
  }, [activeToolId, onToolActivate]);

  const handleToolClick = useCallback((id: string) => {
    const wasActive = toolRegistry.getTool(id)?.isActive;
    toolRegistry.toggle(id);
    if (wasActive) {
      onToolDeactivate?.(id);
    }
  }, [onToolDeactivate]);

  const handleClearAll = useCallback(() => {
    onClearAll?.();
  }, [onClearAll]);

  return (
    <div className={`floating-toolbar ${className}`}>
      {/* Tool Buttons */}
      {tools.map((tool) => (
        <ToolButton key={tool.id} tool={tool} onClick={handleToolClick} />
      ))}

      {/* Divider */}
      <div className="toolbar-divider" />

      {/* Measurement Count Badge */}
      {measurementCount > 0 && (
        <span className="toolbar-badge">{measurementCount}</span>
      )}

      {/* Clear All Button */}
      <button
        className="toolbar-action-btn"
        onClick={handleClearAll}
        disabled={measurementCount === 0}
        title="Clear all measurements"
        aria-label="Clear all measurements"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14" />
          <line x1="10" y1="11" x2="10" y2="17" />
          <line x1="14" y1="11" x2="14" y2="17" />
        </svg>
      </button>
    </div>
  );
});

FloatingToolbar.displayName = 'FloatingToolbar';

export default FloatingToolbar;
