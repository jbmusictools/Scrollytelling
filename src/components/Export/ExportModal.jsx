import React, { useState } from 'react'
import { X, Download, Copy, Check, Code, Globe, FileText } from 'lucide-react'
import { useEditorStore } from '../../store/editorStore'
import { generateHTML } from '../../utils/exportUtils'

export default function ExportModal() {
  const { project, setShowExportModal } = useEditorStore()
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState('download')

  const html = generateHTML(project)

  function handleDownload() {
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${project.title.replace(/[^a-z0-9]/gi, '-').toLowerCase()}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(html)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const stats = {
    sections: project.sections.length,
    animated: project.sections.filter((s) => s.animation?.enabled).length,
    size: Math.round(new Blob([html]).size / 1024),
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => setShowExportModal(false)}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-editor-panel border border-editor-border rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-editor-border">
          <div>
            <h2 className="text-base font-bold text-white">Export Project</h2>
            <p className="text-xs text-editor-muted mt-0.5">{project.title}</p>
          </div>
          <button
            onClick={() => setShowExportModal(false)}
            className="p-2 rounded-lg hover:bg-editor-hover text-editor-muted hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Stats bar */}
        <div className="flex items-center gap-0 border-b border-editor-border">
          {[
            { label: 'Sections', value: stats.sections },
            { label: 'Animated', value: stats.animated },
            { label: 'File Size', value: `~${stats.size}KB` },
          ].map((stat, i) => (
            <React.Fragment key={stat.label}>
              {i > 0 && <div className="w-px h-8 bg-editor-border" />}
              <div className="flex-1 text-center py-3">
                <div className="text-sm font-bold text-white">{stat.value}</div>
                <div className="text-[10px] text-editor-muted">{stat.label}</div>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-editor-border">
          {[
            { id: 'download', label: 'Download', Icon: Download },
            { id: 'code', label: 'View Code', Icon: Code },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors ${
                activeTab === id
                  ? 'text-indigo-400 border-b-2 border-indigo-500'
                  : 'text-editor-muted hover:text-white'
              }`}
            >
              <Icon size={12} />
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'download' && (
            <div className="space-y-4">
              {/* What's included */}
              <div className="bg-editor-bg rounded-xl border border-editor-border p-4">
                <h3 className="text-xs font-semibold text-white mb-3 flex items-center gap-2">
                  <FileText size={12} className="text-indigo-400" />
                  What's included
                </h3>
                <ul className="space-y-2">
                  {[
                    'Single self-contained HTML file',
                    'GSAP & ScrollTrigger (loaded from CDN)',
                    'All animations pre-configured',
                    'Responsive layout',
                    'No build tools required — just open in browser',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-editor-muted">
                      <Check size={10} className="text-green-400 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hosting note */}
              <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-xl p-4">
                <h3 className="text-xs font-semibold text-indigo-300 mb-2 flex items-center gap-2">
                  <Globe size={12} />
                  Hosting Options
                </h3>
                <p className="text-xs text-indigo-300/70 leading-relaxed">
                  Upload the HTML file to any static host: Netlify Drop, GitHub Pages,
                  Vercel, Cloudflare Pages, or your own web server. No server-side
                  processing needed.
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={handleDownload}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  <Download size={15} />
                  Download HTML
                </button>
                <button
                  onClick={handleCopy}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-editor-hover border border-editor-border hover:border-indigo-500 text-editor-text hover:text-white text-sm font-medium rounded-xl transition-colors"
                >
                  {copied ? <Check size={15} className="text-green-400" /> : <Copy size={15} />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'code' && (
            <div>
              <div className="relative">
                <pre className="bg-editor-bg border border-editor-border rounded-xl p-4 text-[10px] text-editor-muted overflow-auto max-h-64 font-mono leading-relaxed">
                  {html}
                </pre>
                <button
                  onClick={handleCopy}
                  className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-editor-panel border border-editor-border text-[10px] text-editor-muted hover:text-white rounded-md transition-colors"
                >
                  {copied ? <Check size={10} className="text-green-400" /> : <Copy size={10} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <button
                onClick={handleDownload}
                className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                <Download size={14} />
                Download HTML File
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
