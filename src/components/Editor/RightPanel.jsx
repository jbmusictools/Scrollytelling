import React from 'react'
import { Sliders, Type, Palette, Zap, ChevronRight } from 'lucide-react'
import { useEditorStore } from '../../store/editorStore'
import ContentPanel from '../Panels/ContentPanel'
import StylePanel from '../Panels/StylePanel'
import AnimationPanel from '../Panels/AnimationPanel'
import { SECTION_TYPES } from '../../utils/sectionDefaults'

const TABS = [
  { id: 'content', label: 'Content', Icon: Type },
  { id: 'style', label: 'Style', Icon: Palette },
  { id: 'animation', label: 'Animate', Icon: Zap },
]

export default function RightPanel() {
  const { selectedSectionId, activeTab, setActiveTab, getSelectedSection } = useEditorStore()
  const section = getSelectedSection()

  if (!section) {
    return (
      <aside className="w-72 flex-shrink-0 border-l border-editor-border bg-editor-panel flex flex-col items-center justify-center text-center p-6">
        <div className="w-12 h-12 rounded-xl bg-editor-hover flex items-center justify-center mb-3">
          <Sliders size={20} className="text-editor-muted" />
        </div>
        <p className="text-editor-muted text-sm">
          Click a section to edit its properties
        </p>
        <p className="text-editor-muted text-xs mt-1 opacity-60">
          Content · Style · Animation
        </p>
      </aside>
    )
  }

  const typeInfo = SECTION_TYPES[section.type] || {}

  return (
    <aside className="w-72 flex-shrink-0 border-l border-editor-border bg-editor-panel flex flex-col overflow-hidden">
      {/* Section header */}
      <div className="px-4 py-3 border-b border-editor-border flex items-center gap-2">
        <div
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{ backgroundColor: typeInfo.color || '#6366f1' }}
        />
        <span className="text-xs font-semibold text-white truncate">{typeInfo.label || section.type}</span>
        <span className="ml-auto text-[10px] text-editor-muted font-mono">{section.id.slice(-4)}</span>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-editor-border">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2 text-[10px] font-medium transition-colors ${
              activeTab === id
                ? 'text-indigo-400 border-b-2 border-indigo-500'
                : 'text-editor-muted hover:text-white'
            }`}
          >
            <Icon size={13} />
            {label}
          </button>
        ))}
      </div>

      {/* Panel content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'content' && <ContentPanel section={section} />}
        {activeTab === 'style' && <StylePanel section={section} />}
        {activeTab === 'animation' && <AnimationPanel section={section} />}
      </div>
    </aside>
  )
}
