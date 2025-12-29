// ObjectLibrarySidebar.tsx - Left sidebar for spawning and managing reference objects
import { memo, useSyncExternalStore, useCallback } from 'react';
import { referenceObjectSystem, OBJECT_LIBRARY, type ReferenceObjectType } from '../systems/ReferenceObjectSystem';

export interface ObjectLibrarySidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const ObjectLibrarySidebar = memo<ObjectLibrarySidebarProps>(({ isOpen, onToggle }) => {
  // Subscribe to reference object system for spawned objects
  const spawnedObjects = useSyncExternalStore(
    (callback) => referenceObjectSystem.subscribe(callback),
    () => referenceObjectSystem.getObjects()
  );

  const handleSpawnObject = useCallback((type: ReferenceObjectType) => {
    referenceObjectSystem.spawnObject(type);
  }, []);

  const handleRemoveObject = useCallback((id: string) => {
    referenceObjectSystem.removeObject(id);
  }, []);

  const handleClearAll = useCallback(() => {
    referenceObjectSystem.clearAllObjects();
  }, []);

  return (
    <aside className={`object-library-sidebar ${isOpen ? '' : 'collapsed'}`}>
      {/* Toggle Button */}
      <button className="object-sidebar-toggle" onClick={onToggle} title={isOpen ? 'Hide Library' : 'Show Library'}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="9,18 15,12 9,6" />
        </svg>
      </button>

      {/* Header */}
      <header className="object-sidebar-header">
        <h2 className="object-sidebar-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
            <polyline points="3.27,6.96 12,12.01 20.73,6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
          Object Library
        </h2>
        {spawnedObjects.length > 0 && (
          <span className="object-sidebar-count">{spawnedObjects.length}</span>
        )}
      </header>

      {/* Library Grid */}
      <section className="object-sidebar-section">
        <h3 className="object-section-title">Add Objects</h3>
        <div className="object-library-grid">
          {OBJECT_LIBRARY.map((obj) => (
            <button
              key={obj.type}
              className="object-library-item"
              onClick={() => handleSpawnObject(obj.type)}
              title={`Add ${obj.name}`}
              style={{ '--obj-color': `#${obj.color.toString(16).padStart(6, '0')}` } as React.CSSProperties}
            >
              <span className="object-icon">{obj.icon}</span>
              <span className="object-name">{obj.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Spawned Objects List */}
      <section className="object-sidebar-section">
        <div className="object-section-header">
          <h3 className="object-section-title">Spawned Objects</h3>
          {spawnedObjects.length > 0 && (
            <button className="object-clear-all-btn" onClick={handleClearAll} title="Remove All Objects">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3,6 5,6 21,6" />
                <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
              </svg>
            </button>
          )}
        </div>

        {spawnedObjects.length === 0 ? (
          <div className="object-empty-state">
            <p>No objects spawned</p>
            <p className="hint">Click a shape above to add it to the scene</p>
          </div>
        ) : (
          <ul className="spawned-objects-list">
            {spawnedObjects.map((obj) => {
              const definition = OBJECT_LIBRARY.find(d => d.type === obj.type);
              return (
                <li key={obj.id} className="spawned-object-item">
                  <span 
                    className="spawned-object-icon"
                    style={{ color: `#${definition?.color.toString(16).padStart(6, '0') ?? '888888'}` }}
                  >
                    {definition?.icon ?? '◼'}
                  </span>
                  <span className="spawned-object-name">{obj.name}</span>
                  <button
                    className="spawned-object-delete"
                    onClick={() => handleRemoveObject(obj.id)}
                    title="Remove Object"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </aside>
  );
});

ObjectLibrarySidebar.displayName = 'ObjectLibrarySidebar';

export default ObjectLibrarySidebar;
