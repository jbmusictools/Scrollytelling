import { create } from 'zustand'
import { nanoid } from 'nanoid'
import { createSection } from '../utils/sectionDefaults'

const defaultProject = {
  id: nanoid(),
  title: 'My Scrollytelling',
  sections: [
    createSection('hero'),
    createSection('text'),
    createSection('parallax'),
    createSection('pin'),
    createSection('stats'),
    createSection('quote'),
  ],
}

function deepMerge(target, source) {
  const result = { ...target }
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(target[key] || {}, source[key])
    } else {
      result[key] = source[key]
    }
  }
  return result
}

const MAX_HISTORY = 50

export const useEditorStore = create((set, get) => ({
  project: defaultProject,
  selectedSectionId: null,
  mode: 'edit',
  activeTab: 'content',
  showExportModal: false,
  showAddPanel: false,
  leftPanelTab: 'sections',
  history: [defaultProject],
  historyIndex: 0,

  // Selection
  selectSection: (id) => set({ selectedSectionId: id }),
  clearSelection: () => set({ selectedSectionId: null }),

  // Mode
  setMode: (mode) => set({ mode }),

  // UI
  setActiveTab: (tab) => set({ activeTab: tab }),
  setLeftPanelTab: (tab) => set({ leftPanelTab: tab }),
  setShowExportModal: (show) => set({ showExportModal: show }),
  setShowAddPanel: (show) => set({ showAddPanel: show }),

  // Project title
  updateTitle: (title) => {
    set((state) => ({
      project: { ...state.project, title },
    }))
  },

  // Save snapshot for undo
  _snapshot: () => {
    const state = get()
    const history = state.history.slice(0, state.historyIndex + 1)
    const newHistory = [...history, state.project].slice(-MAX_HISTORY)
    set({ history: newHistory, historyIndex: newHistory.length - 1 })
  },

  undo: () => {
    const { historyIndex, history } = get()
    if (historyIndex <= 0) return
    const newIndex = historyIndex - 1
    set({ project: history[newIndex], historyIndex: newIndex })
  },

  redo: () => {
    const { historyIndex, history } = get()
    if (historyIndex >= history.length - 1) return
    const newIndex = historyIndex + 1
    set({ project: history[newIndex], historyIndex: newIndex })
  },

  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,

  // Section CRUD
  addSection: (type, insertAfterId = null) => {
    get()._snapshot()
    const newSection = createSection(type)
    set((state) => {
      const sections = [...state.project.sections]
      if (insertAfterId) {
        const idx = sections.findIndex((s) => s.id === insertAfterId)
        sections.splice(idx + 1, 0, newSection)
      } else {
        sections.push(newSection)
      }
      return {
        project: { ...state.project, sections },
        selectedSectionId: newSection.id,
        activeTab: 'content',
      }
    })
  },

  duplicateSection: (id) => {
    get()._snapshot()
    set((state) => {
      const sections = [...state.project.sections]
      const idx = sections.findIndex((s) => s.id === id)
      if (idx === -1) return {}
      const clone = { ...sections[idx], id: nanoid() }
      sections.splice(idx + 1, 0, clone)
      return {
        project: { ...state.project, sections },
        selectedSectionId: clone.id,
      }
    })
  },

  removeSection: (id) => {
    get()._snapshot()
    set((state) => {
      const sections = state.project.sections.filter((s) => s.id !== id)
      const wasSelected = state.selectedSectionId === id
      return {
        project: { ...state.project, sections },
        selectedSectionId: wasSelected ? null : state.selectedSectionId,
      }
    })
  },

  moveSection: (id, direction) => {
    get()._snapshot()
    set((state) => {
      const sections = [...state.project.sections]
      const idx = sections.findIndex((s) => s.id === id)
      if (direction === 'up' && idx > 0) {
        [sections[idx - 1], sections[idx]] = [sections[idx], sections[idx - 1]]
      } else if (direction === 'down' && idx < sections.length - 1) {
        [sections[idx], sections[idx + 1]] = [sections[idx + 1], sections[idx]]
      }
      return { project: { ...state.project, sections } }
    })
  },

  reorderSections: (orderedIds) => {
    set((state) => {
      const sectionMap = Object.fromEntries(state.project.sections.map((s) => [s.id, s]))
      const sections = orderedIds.map((id) => sectionMap[id]).filter(Boolean)
      return { project: { ...state.project, sections } }
    })
  },

  // Section updates
  updateSectionContent: (id, content) => {
    set((state) => ({
      project: {
        ...state.project,
        sections: state.project.sections.map((s) =>
          s.id === id ? { ...s, content: { ...s.content, ...content } } : s
        ),
      },
    }))
  },

  updateSectionStyle: (id, style) => {
    set((state) => ({
      project: {
        ...state.project,
        sections: state.project.sections.map((s) =>
          s.id === id ? { ...s, style: { ...s.style, ...style } } : s
        ),
      },
    }))
  },

  updateSectionAnimation: (id, animation) => {
    set((state) => ({
      project: {
        ...state.project,
        sections: state.project.sections.map((s) =>
          s.id === id ? { ...s, animation: deepMerge(s.animation, animation) } : s
        ),
      },
    }))
  },

  updateSectionAnimationTrigger: (id, trigger) => {
    set((state) => ({
      project: {
        ...state.project,
        sections: state.project.sections.map((s) =>
          s.id === id
            ? { ...s, animation: { ...s.animation, trigger: { ...s.animation.trigger, ...trigger } } }
            : s
        ),
      },
    }))
  },

  getSelectedSection: () => {
    const { project, selectedSectionId } = get()
    return project.sections.find((s) => s.id === selectedSectionId) || null
  },
}))
