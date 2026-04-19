import React, { useState, useRef } from 'react'
import {
  Eye, Edit3, Download, Undo2, Redo2, Play, ChevronDown,
  Layers, Settings, Share2,
} from 'lucide-react'
import { useEditorStore } from '../../store/editorStore'

export default function TopBar() {
  const {
    project, mode, setMode, updateTitle,
    undo, redo, canUndo, canRedo,
    setShowExportModal,
  } = useEditorStore()

  const [editingTitle, setEditingTitle] = useState(false)
  const titleRef = useRef(null)

  function handleTitleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      titleRef.current?.blur()
    }
  }

  function handleTitleBlur() {
    setEditingTitle(false)
    updateTitle(titleRef.current?.textContent || project.title)
  }

  return (
    <header className="flex items-center justify-between px-4 h-14 border-b border-editor-border bg-editor-panel select-none flex-shrink-0 z-50">
      {/* Left: Logo + Title */}
      <div className="flex items-center gap-4 min-w-0">
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-7 h-7 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Layers size={14} className="text-white" />
          </div>
          <span className="text-sm font-bold text-white hidden sm:block">Scrollytelling</span>
        </div>

        <div className="w-px h-5 bg-editor-border flex-shrink-0" />

        <div
          ref={titleRef}
          contentEditable
          suppressContentEditableWarning
          onFocus={() => setEditingTitle(true)}
          onBlur={handleTitleBlur}
          onKeyDown={handleTitleKeyDown}
          className={`text-sm font-medium outline-none max-w-[200px] truncate cursor-text rounded px-1.5 py-0.5 transition-colors ${
            editingTitle ? 'bg-editor-hover text-white' : 'text-editor-muted hover:text-white hover:bg-editor-hover'
          }`}
        >
          {project.title}
        </div>
      </div>

      {/* Center: Mode toggle */}
      <div className="flex items-center bg-editor-bg rounded-lg p-0.5 border border-editor-border">
        <button
          onClick={() => setMode('edit')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
            mode === 'edit'
              ? 'bg-editor-accent text-white shadow-sm'
              : 'text-editor-muted hover:text-white'
          }`}
        >
          <Edit3 size={12} />
          Edit
        </button>
        <button
          onClick={() => setMode('preview')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
            mode === 'preview'
              ? 'bg-editor-accent text-white shadow-sm'
              : 'text-editor-muted hover:text-white'
          }`}
        >
          <Play size={12} />
          Preview
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1">
        <button
          onClick={undo}
          disabled={!canUndo()}
          title="Undo (Ctrl+Z)"
          className="p-2 rounded-md text-editor-muted hover:text-white hover:bg-editor-hover transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Undo2 size={15} />
        </button>
        <button
          onClick={redo}
          disabled={!canRedo()}
          title="Redo (Ctrl+Shift+Z)"
          className="p-2 rounded-md text-editor-muted hover:text-white hover:bg-editor-hover transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Redo2 size={15} />
        </button>

        <div className="w-px h-5 bg-editor-border mx-1" />

        <button
          onClick={() => setShowExportModal(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-md transition-colors"
        >
          <Download size={13} />
          Export
        </button>
      </div>
    </header>
  )
}
