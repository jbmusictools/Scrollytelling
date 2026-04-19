import React from 'react'
import { useEditorStore } from './store/editorStore'
import TopBar from './components/Editor/TopBar'
import LeftPanel from './components/Editor/LeftPanel'
import Canvas from './components/Editor/Canvas'
import RightPanel from './components/Editor/RightPanel'
import PreviewMode from './components/Preview/PreviewMode'
import ExportModal from './components/Export/ExportModal'

export default function App() {
  const { mode, showExportModal } = useEditorStore()

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-editor-bg">
      <TopBar />

      <div className="flex flex-1 overflow-hidden">
        {mode === 'edit' && (
          <>
            <LeftPanel />
            <Canvas />
            <RightPanel />
          </>
        )}
      </div>

      {mode === 'preview' && <PreviewMode />}
      {showExportModal && <ExportModal />}
    </div>
  )
}
