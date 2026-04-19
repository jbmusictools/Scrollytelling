import React from 'react'
import {
  Layers, List, Plus, GripVertical, Eye, EyeOff,
  Type, Image, Film, BarChart2, MessageSquare,
  GitBranch, Grid, ArrowRight, Pin, Zap,
} from 'lucide-react'
import { useEditorStore } from '../../store/editorStore'
import { SECTION_TYPES } from '../../utils/sectionDefaults'

const ICON_MAP = {
  hero: Layers,
  text: Type,
  image: Image,
  parallax: Film,
  pin: Pin,
  stats: BarChart2,
  quote: MessageSquare,
  timeline: GitBranch,
  gallery: Grid,
  horizontal: ArrowRight,
}

const TYPE_GROUPS = [
  {
    label: 'Layout',
    types: ['hero', 'text', 'image'],
  },
  {
    label: 'Scroll Effects',
    types: ['parallax', 'pin', 'horizontal'],
  },
  {
    label: 'Content',
    types: ['stats', 'quote', 'timeline', 'gallery'],
  },
]

export default function LeftPanel() {
  const {
    project, selectedSectionId, selectSection,
    addSection, moveSection, leftPanelTab, setLeftPanelTab,
  } = useEditorStore()

  return (
    <aside className="w-64 flex-shrink-0 flex flex-col border-r border-editor-border bg-editor-panel overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-editor-border">
        <button
          onClick={() => setLeftPanelTab('sections')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors ${
            leftPanelTab === 'sections'
              ? 'text-white border-b-2 border-indigo-500'
              : 'text-editor-muted hover:text-white'
          }`}
        >
          <Plus size={12} />
          Add Section
        </button>
        <button
          onClick={() => setLeftPanelTab('layers')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors ${
            leftPanelTab === 'layers'
              ? 'text-white border-b-2 border-indigo-500'
              : 'text-editor-muted hover:text-white'
          }`}
        >
          <List size={12} />
          Layers
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {leftPanelTab === 'sections' ? (
          <SectionLibrary onAdd={(type) => addSection(type)} />
        ) : (
          <LayersView
            sections={project.sections}
            selectedId={selectedSectionId}
            onSelect={selectSection}
            onMove={moveSection}
          />
        )}
      </div>
    </aside>
  )
}

function SectionLibrary({ onAdd }) {
  return (
    <div className="p-3 space-y-4">
      {TYPE_GROUPS.map((group) => (
        <div key={group.label}>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-editor-muted mb-2 px-1">
            {group.label}
          </p>
          <div className="space-y-1">
            {group.types.map((type) => {
              const info = SECTION_TYPES[type]
              const Icon = ICON_MAP[type] || Layers
              return (
                <button
                  key={type}
                  onClick={() => onAdd(type)}
                  className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-editor-hover text-left transition-colors group"
                >
                  <div
                    className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: (info.color || '#6366f1') + '22' }}
                  >
                    <Icon size={15} style={{ color: info.color || '#6366f1' }} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-editor-text group-hover:text-white">
                      {info.label}
                    </div>
                    <div className="text-[10px] text-editor-muted truncate">
                      {info.description}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

function LayersView({ sections, selectedId, onSelect, onMove }) {
  return (
    <div className="p-2 space-y-0.5">
      {sections.length === 0 && (
        <p className="text-editor-muted text-xs text-center py-8">No sections yet</p>
      )}
      {sections.map((section, idx) => {
        const info = SECTION_TYPES[section.type] || {}
        const Icon = ICON_MAP[section.type] || Layers
        const isSelected = section.id === selectedId
        return (
          <div
            key={section.id}
            onClick={() => onSelect(section.id)}
            className={`flex items-center gap-2 px-2 py-2 rounded-lg cursor-pointer transition-colors group ${
              isSelected ? 'bg-indigo-600/20 text-white' : 'hover:bg-editor-hover text-editor-text'
            }`}
          >
            <GripVertical
              size={12}
              className="text-editor-muted flex-shrink-0 cursor-grab opacity-0 group-hover:opacity-100"
            />
            <Icon size={13} style={{ color: isSelected ? '#818cf8' : info.color || '#64748b', flexShrink: 0 }} />
            <span className="flex-1 text-xs truncate">{info.label || section.type}</span>
            <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100">
              <button
                onClick={(e) => { e.stopPropagation(); onMove(section.id, 'up') }}
                disabled={idx === 0}
                className="p-0.5 rounded hover:bg-editor-border disabled:opacity-30"
                title="Move up"
              >
                ↑
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); onMove(section.id, 'down') }}
                disabled={idx === sections.length - 1}
                className="p-0.5 rounded hover:bg-editor-border disabled:opacity-30"
                title="Move down"
              >
                ↓
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
