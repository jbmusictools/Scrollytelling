import React, { useEffect } from 'react'
import { useEditorStore } from '../../store/editorStore'
import SectionBlock from './SectionBlock'
import { Plus, Layers } from 'lucide-react'

export default function Canvas() {
  const { project, selectedSectionId, clearSelection, addSection, mode } = useEditorStore()
  const { sections } = project

  // Keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') clearSelection()
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault()
        if (e.shiftKey) {
          useEditorStore.getState().redo()
        } else {
          useEditorStore.getState().undo()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [clearSelection])

  if (mode === 'preview') return null

  return (
    <main
      className="flex-1 overflow-y-auto bg-editor-bg"
      onClick={() => clearSelection()}
    >
      {sections.length === 0 ? (
        <EmptyState onAdd={addSection} />
      ) : (
        <div className="min-h-full">
          {/* Scale wrapper to simulate page viewport */}
          <div className="max-w-4xl mx-auto my-6 shadow-2xl">
            {sections.map((section, idx) => (
              <SectionBlock
                key={section.id}
                section={section}
                index={idx}
                total={sections.length}
              />
            ))}
          </div>

          {/* Bottom add button */}
          <div className="flex justify-center py-6">
            <button
              onClick={() => addSection('text')}
              className="flex items-center gap-2 px-4 py-2 border border-dashed border-editor-border hover:border-indigo-500 text-editor-muted hover:text-indigo-400 rounded-lg text-sm transition-colors"
            >
              <Plus size={14} />
              Add Section
            </button>
          </div>
        </div>
      )}
    </main>
  )
}

function EmptyState({ onAdd }) {
  const STARTER_TYPES = ['hero', 'text', 'parallax', 'pin']
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[80vh] p-8 text-center">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-6">
        <Layers size={28} className="text-white" />
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">Start Your Story</h2>
      <p className="text-editor-muted mb-8 max-w-md text-sm">
        Add your first section to begin building your scrollytelling experience.
      </p>
      <div className="grid grid-cols-2 gap-3 max-w-sm w-full">
        {STARTER_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => onAdd(type)}
            className="px-4 py-3 bg-editor-panel border border-editor-border hover:border-indigo-500 hover:bg-editor-hover text-editor-text hover:text-white rounded-xl text-sm font-medium transition-all capitalize"
          >
            + {type.charAt(0).toUpperCase() + type.slice(1)} Section
          </button>
        ))}
      </div>
    </div>
  )
}
