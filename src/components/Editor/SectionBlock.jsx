import React, { useRef } from 'react'
import {
  Trash2, Copy, ChevronUp, ChevronDown, Plus,
  Settings, GripVertical,
} from 'lucide-react'
import { useEditorStore } from '../../store/editorStore'
import HeroSection from '../../sections/HeroSection'
import TextSection from '../../sections/TextSection'
import ImageSection from '../../sections/ImageSection'
import ParallaxSection from '../../sections/ParallaxSection'
import PinSection from '../../sections/PinSection'
import StatsSection from '../../sections/StatsSection'
import QuoteSection from '../../sections/QuoteSection'
import TimelineSection from '../../sections/TimelineSection'
import GallerySection from '../../sections/GallerySection'
import HorizontalSection from '../../sections/HorizontalSection'
import { SECTION_TYPES } from '../../utils/sectionDefaults'

const SECTION_COMPONENTS = {
  hero: HeroSection,
  text: TextSection,
  image: ImageSection,
  parallax: ParallaxSection,
  pin: PinSection,
  stats: StatsSection,
  quote: QuoteSection,
  timeline: TimelineSection,
  gallery: GallerySection,
  horizontal: HorizontalSection,
}

export default function SectionBlock({ section, index, total }) {
  const {
    selectedSectionId, selectSection, clearSelection,
    removeSection, duplicateSection, moveSection,
    addSection, setActiveTab,
  } = useEditorStore()

  const isSelected = selectedSectionId === section.id
  const SectionComponent = SECTION_COMPONENTS[section.type]

  function handleClick(e) {
    e.stopPropagation()
    if (isSelected) {
      setActiveTab('content')
    } else {
      selectSection(section.id)
      setActiveTab('content')
    }
  }

  if (!SectionComponent) {
    return (
      <div className="p-8 text-center text-editor-muted border-2 border-dashed border-editor-border rounded-lg m-4">
        Unknown section type: {section.type}
      </div>
    )
  }

  return (
    <div className="relative group" onClick={handleClick}>
      {/* Selection border overlay */}
      {isSelected && (
        <div className="absolute inset-0 ring-2 ring-indigo-500 pointer-events-none z-10" />
      )}

      {/* Hover overlay with label */}
      {!isSelected && (
        <div className="absolute inset-0 ring-2 ring-transparent group-hover:ring-indigo-500/30 pointer-events-none z-10 transition-all" />
      )}

      {/* Top toolbar (shown on select) */}
      {isSelected && (
        <SectionToolbar
          section={section}
          index={index}
          total={total}
          onDelete={() => removeSection(section.id)}
          onDuplicate={() => duplicateSection(section.id)}
          onMoveUp={() => moveSection(section.id, 'up')}
          onMoveDown={() => moveSection(section.id, 'down')}
          onAddBelow={() => addSection('text', section.id)}
        />
      )}

      {/* Section type badge */}
      <div className={`absolute top-2 left-2 z-20 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium transition-all ${
        isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
      }`} style={{
        backgroundColor: (SECTION_TYPES[section.type]?.color || '#6366f1') + '22',
        color: SECTION_TYPES[section.type]?.color || '#818cf8',
        border: `1px solid ${(SECTION_TYPES[section.type]?.color || '#6366f1')}44`,
      }}>
        {SECTION_TYPES[section.type]?.label || section.type}
      </div>

      {/* Section content */}
      <div className="pointer-events-none select-none">
        <SectionComponent section={section} isEditing />
      </div>

      {/* Add section below button */}
      <AddSectionButton onAdd={(type) => addSection(type, section.id)} />
    </div>
  )
}

function SectionToolbar({ section, index, total, onDelete, onDuplicate, onMoveUp, onMoveDown, onAddBelow }) {
  return (
    <div
      className="absolute -top-10 left-1/2 -translate-x-1/2 z-30 flex items-center gap-0.5 bg-editor-panel border border-editor-border rounded-lg px-1 py-1 shadow-xl"
      onClick={(e) => e.stopPropagation()}
    >
      <ToolbarBtn
        onClick={onMoveUp}
        disabled={index === 0}
        title="Move up"
      >
        <ChevronUp size={13} />
      </ToolbarBtn>
      <ToolbarBtn
        onClick={onMoveDown}
        disabled={index === total - 1}
        title="Move down"
      >
        <ChevronDown size={13} />
      </ToolbarBtn>
      <div className="w-px h-4 bg-editor-border mx-0.5" />
      <ToolbarBtn onClick={onDuplicate} title="Duplicate">
        <Copy size={13} />
      </ToolbarBtn>
      <div className="w-px h-4 bg-editor-border mx-0.5" />
      <ToolbarBtn onClick={onDelete} title="Delete" danger>
        <Trash2 size={13} />
      </ToolbarBtn>
    </div>
  )
}

function ToolbarBtn({ children, onClick, disabled, title, danger }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`p-1.5 rounded-md transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${
        danger
          ? 'text-red-400 hover:bg-red-500/20 hover:text-red-300'
          : 'text-editor-muted hover:text-white hover:bg-editor-hover'
      }`}
    >
      {children}
    </button>
  )
}

function AddSectionButton({ onAdd }) {
  const [open, setOpen] = React.useState(false)
  const QUICK_TYPES = ['text', 'image', 'parallax', 'stats', 'quote']

  return (
    <div
      className="relative flex justify-center items-center h-6 group/add opacity-0 hover:opacity-100 transition-opacity -my-3 z-20"
      onClick={(e) => e.stopPropagation()}
      onMouseEnter={() => {}}
    >
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-indigo-500/0 group-hover/add:bg-indigo-500/40 transition-colors" />
      <button
        onClick={() => setOpen(!open)}
        className="relative flex items-center justify-center w-6 h-6 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full shadow-lg transition-all hover:scale-110"
      >
        <Plus size={12} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute top-8 left-1/2 -translate-x-1/2 z-50 bg-editor-panel border border-editor-border rounded-xl shadow-2xl p-2 flex gap-1">
            {QUICK_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => { onAdd(type); setOpen(false) }}
                className="px-2.5 py-1.5 text-xs text-editor-text hover:text-white hover:bg-editor-hover rounded-lg capitalize transition-colors whitespace-nowrap"
              >
                {SECTION_TYPES[type]?.label || type}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
