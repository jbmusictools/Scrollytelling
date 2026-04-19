import React from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useEditorStore } from '../../store/editorStore'
import { nanoid } from 'nanoid'

function Field({ label, children }) {
  return (
    <div className="mb-4">
      <label className="block text-[10px] font-semibold uppercase tracking-wider text-editor-muted mb-1.5">
        {label}
      </label>
      {children}
    </div>
  )
}

function Input({ value, onChange, placeholder, multiline }) {
  const base = "w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500 transition-colors"
  if (multiline) {
    return (
      <textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className={`${base} resize-none`}
      />
    )
  }
  return (
    <input
      type="text"
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={base}
    />
  )
}

function Select({ value, onChange, options }) {
  return (
    <select
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500 transition-colors"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  )
}

export default function ContentPanel({ section }) {
  const { updateSectionContent } = useEditorStore()
  const { id, type, content = {} } = section
  const upd = (key, val) => updateSectionContent(id, { [key]: val })

  switch (type) {
    case 'hero':
      return (
        <div className="p-4">
          <Field label="Badge Text">
            <Input value={content.badge} onChange={(v) => upd('badge', v)} placeholder="e.g. New Product" />
          </Field>
          <Field label="Heading">
            <Input value={content.heading} onChange={(v) => upd('heading', v)} multiline />
          </Field>
          <Field label="Subheading">
            <Input value={content.subheading} onChange={(v) => upd('subheading', v)} multiline />
          </Field>
          <Field label="Button Text">
            <Input value={content.ctaText} onChange={(v) => upd('ctaText', v)} placeholder="e.g. Get Started" />
          </Field>
          <Field label="Button Link">
            <Input value={content.ctaLink} onChange={(v) => upd('ctaLink', v)} placeholder="#section" />
          </Field>
        </div>
      )

    case 'text':
      return (
        <div className="p-4">
          <Field label="Heading">
            <Input value={content.heading} onChange={(v) => upd('heading', v)} />
          </Field>
          <Field label="Body Text">
            <Input value={content.body} onChange={(v) => upd('body', v)} multiline />
          </Field>
          <Field label="Layout">
            <Select value={content.layout} onChange={(v) => upd('layout', v)} options={[
              { value: 'centered', label: 'Centered' },
              { value: 'left', label: 'Left Aligned' },
              { value: 'two-column', label: 'Two Column' },
            ]} />
          </Field>
        </div>
      )

    case 'image':
      return (
        <div className="p-4">
          <Field label="Image URL">
            <Input value={content.src} onChange={(v) => upd('src', v)} placeholder="https://..." />
          </Field>
          <Field label="Alt Text">
            <Input value={content.alt} onChange={(v) => upd('alt', v)} placeholder="Describe the image" />
          </Field>
          <Field label="Caption">
            <Input value={content.caption} onChange={(v) => upd('caption', v)} placeholder="Optional caption" />
          </Field>
          <Field label="Layout">
            <Select value={content.layout} onChange={(v) => upd('layout', v)} options={[
              { value: 'full', label: 'Full Width' },
              { value: 'contained', label: 'Contained' },
              { value: 'split-left', label: 'Image Left + Text' },
              { value: 'split-right', label: 'Text + Image Right' },
            ]} />
          </Field>
          {(content.layout === 'split-left' || content.layout === 'split-right') && (
            <>
              <Field label="Split Heading">
                <Input value={content.splitHeading} onChange={(v) => upd('splitHeading', v)} />
              </Field>
              <Field label="Split Body">
                <Input value={content.splitBody} onChange={(v) => upd('splitBody', v)} multiline />
              </Field>
            </>
          )}
        </div>
      )

    case 'parallax':
      return (
        <div className="p-4">
          <Field label="Background Image URL">
            <Input value={content.src} onChange={(v) => upd('src', v)} placeholder="https://..." />
          </Field>
          <Field label="Heading">
            <Input value={content.heading} onChange={(v) => upd('heading', v)} />
          </Field>
          <Field label="Body Text">
            <Input value={content.body} onChange={(v) => upd('body', v)} multiline />
          </Field>
          <Field label="Parallax Speed">
            <div className="flex items-center gap-2">
              <input
                type="range" min={0.1} max={1} step={0.05}
                value={content.parallaxSpeed || 0.4}
                onChange={(e) => upd('parallaxSpeed', parseFloat(e.target.value))}
                className="flex-1"
              />
              <span className="text-xs text-editor-muted w-8 text-right">
                {content.parallaxSpeed || 0.4}
              </span>
            </div>
          </Field>
        </div>
      )

    case 'pin':
      return (
        <div className="p-4">
          <Field label="Heading">
            <Input value={content.heading} onChange={(v) => upd('heading', v)} />
          </Field>
          <Field label="Subheading">
            <Input value={content.subheading} onChange={(v) => upd('subheading', v)} />
          </Field>
          <div className="mb-2">
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-editor-muted">Steps</label>
              <button
                onClick={() => upd('steps', [...(content.steps || []), { number: String((content.steps?.length || 0) + 1).padStart(2, '0'), title: 'New Step', body: 'Step description' }])}
                className="flex items-center gap-1 text-[10px] text-indigo-400 hover:text-indigo-300"
              >
                <Plus size={10} /> Add
              </button>
            </div>
            <div className="space-y-3">
              {(content.steps || []).map((step, i) => (
                <div key={i} className="bg-editor-bg rounded-lg p-2.5 border border-editor-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-indigo-400">Step {i + 1}</span>
                    <button
                      onClick={() => upd('steps', content.steps.filter((_, j) => j !== i))}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 size={10} />
                    </button>
                  </div>
                  <input
                    type="text" value={step.title}
                    onChange={(e) => {
                      const steps = [...content.steps]; steps[i] = { ...step, title: e.target.value }
                      upd('steps', steps)
                    }}
                    placeholder="Step title"
                    className="w-full bg-editor-panel border border-editor-border rounded px-2 py-1 text-xs text-editor-text focus:outline-none focus:border-indigo-500 mb-1.5"
                  />
                  <textarea
                    value={step.body}
                    onChange={(e) => {
                      const steps = [...content.steps]; steps[i] = { ...step, body: e.target.value }
                      upd('steps', steps)
                    }}
                    placeholder="Step description"
                    rows={2}
                    className="w-full bg-editor-panel border border-editor-border rounded px-2 py-1 text-xs text-editor-text focus:outline-none focus:border-indigo-500 resize-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )

    case 'stats':
      return (
        <div className="p-4">
          <Field label="Heading">
            <Input value={content.heading} onChange={(v) => upd('heading', v)} />
          </Field>
          <Field label="Subheading">
            <Input value={content.subheading} onChange={(v) => upd('subheading', v)} />
          </Field>
          <div className="mb-2">
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-editor-muted">Stats</label>
              <button
                onClick={() => upd('items', [...(content.items || []), { value: '0', label: 'New Stat', suffix: '' }])}
                className="flex items-center gap-1 text-[10px] text-indigo-400 hover:text-indigo-300"
              >
                <Plus size={10} /> Add
              </button>
            </div>
            <div className="space-y-2">
              {(content.items || []).map((item, i) => (
                <div key={i} className="bg-editor-bg rounded-lg p-2.5 border border-editor-border">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] text-indigo-400">Stat {i + 1}</span>
                    <button onClick={() => upd('items', content.items.filter((_, j) => j !== i))} className="text-red-400 hover:text-red-300"><Trash2 size={10} /></button>
                  </div>
                  <div className="flex gap-1.5">
                    <input type="text" value={item.value} onChange={(e) => { const items = [...content.items]; items[i] = { ...item, value: e.target.value }; upd('items', items) }} placeholder="10M+" className="flex-1 bg-editor-panel border border-editor-border rounded px-2 py-1 text-xs text-editor-text focus:outline-none focus:border-indigo-500" />
                    <input type="text" value={item.suffix} onChange={(e) => { const items = [...content.items]; items[i] = { ...item, suffix: e.target.value }; upd('items', items) }} placeholder="+" className="w-10 bg-editor-panel border border-editor-border rounded px-2 py-1 text-xs text-editor-text focus:outline-none focus:border-indigo-500" />
                  </div>
                  <input type="text" value={item.label} onChange={(e) => { const items = [...content.items]; items[i] = { ...item, label: e.target.value }; upd('items', items) }} placeholder="Label" className="w-full mt-1 bg-editor-panel border border-editor-border rounded px-2 py-1 text-xs text-editor-text focus:outline-none focus:border-indigo-500" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )

    case 'quote':
      return (
        <div className="p-4">
          <Field label="Quote Text">
            <Input value={content.quote} onChange={(v) => upd('quote', v)} multiline />
          </Field>
          <Field label="Author">
            <Input value={content.author} onChange={(v) => upd('author', v)} />
          </Field>
          <Field label="Role / Title">
            <Input value={content.role} onChange={(v) => upd('role', v)} placeholder="e.g. CEO, Company" />
          </Field>
        </div>
      )

    case 'timeline':
      return (
        <div className="p-4">
          <Field label="Heading">
            <Input value={content.heading} onChange={(v) => upd('heading', v)} />
          </Field>
          <div className="mb-2">
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-editor-muted">Events</label>
              <button onClick={() => upd('events', [...(content.events || []), { year: '2025', title: 'New Event', body: 'Event description' }])} className="flex items-center gap-1 text-[10px] text-indigo-400 hover:text-indigo-300">
                <Plus size={10} /> Add
              </button>
            </div>
            <div className="space-y-2">
              {(content.events || []).map((ev, i) => (
                <div key={i} className="bg-editor-bg rounded-lg p-2.5 border border-editor-border">
                  <div className="flex justify-between mb-1.5">
                    <span className="text-[10px] text-indigo-400">Event {i + 1}</span>
                    <button onClick={() => upd('events', content.events.filter((_, j) => j !== i))} className="text-red-400 hover:text-red-300"><Trash2 size={10} /></button>
                  </div>
                  <div className="space-y-1">
                    <input type="text" value={ev.year} onChange={(e) => { const ev2 = [...content.events]; ev2[i] = { ...ev, year: e.target.value }; upd('events', ev2) }} placeholder="Year" className="w-full bg-editor-panel border border-editor-border rounded px-2 py-1 text-xs text-editor-text focus:outline-none focus:border-indigo-500" />
                    <input type="text" value={ev.title} onChange={(e) => { const ev2 = [...content.events]; ev2[i] = { ...ev, title: e.target.value }; upd('events', ev2) }} placeholder="Title" className="w-full bg-editor-panel border border-editor-border rounded px-2 py-1 text-xs text-editor-text focus:outline-none focus:border-indigo-500" />
                    <textarea value={ev.body} onChange={(e) => { const ev2 = [...content.events]; ev2[i] = { ...ev, body: e.target.value }; upd('events', ev2) }} placeholder="Description" rows={2} className="w-full bg-editor-panel border border-editor-border rounded px-2 py-1 text-xs text-editor-text focus:outline-none focus:border-indigo-500 resize-none" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )

    case 'gallery':
      return (
        <div className="p-4">
          <Field label="Heading">
            <Input value={content.heading} onChange={(v) => upd('heading', v)} />
          </Field>
          <Field label="Columns">
            <Select value={String(content.columns || 3)} onChange={(v) => upd('columns', Number(v))} options={[
              { value: '2', label: '2 Columns' },
              { value: '3', label: '3 Columns' },
              { value: '4', label: '4 Columns' },
            ]} />
          </Field>
          <div className="mb-2">
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-editor-muted">Images</label>
              <button onClick={() => upd('images', [...(content.images || []), { src: '', alt: '', caption: '' }])} className="flex items-center gap-1 text-[10px] text-indigo-400 hover:text-indigo-300"><Plus size={10} /> Add</button>
            </div>
            <div className="space-y-2">
              {(content.images || []).map((img, i) => (
                <div key={i} className="bg-editor-bg rounded-lg p-2.5 border border-editor-border">
                  <div className="flex justify-between mb-1.5">
                    <span className="text-[10px] text-indigo-400">Image {i + 1}</span>
                    <button onClick={() => upd('images', content.images.filter((_, j) => j !== i))} className="text-red-400 hover:text-red-300"><Trash2 size={10} /></button>
                  </div>
                  <input type="text" value={img.src} onChange={(e) => { const imgs = [...content.images]; imgs[i] = { ...img, src: e.target.value }; upd('images', imgs) }} placeholder="Image URL" className="w-full bg-editor-panel border border-editor-border rounded px-2 py-1 text-xs text-editor-text focus:outline-none focus:border-indigo-500 mb-1" />
                  <input type="text" value={img.caption} onChange={(e) => { const imgs = [...content.images]; imgs[i] = { ...img, caption: e.target.value }; upd('images', imgs) }} placeholder="Caption" className="w-full bg-editor-panel border border-editor-border rounded px-2 py-1 text-xs text-editor-text focus:outline-none focus:border-indigo-500" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )

    case 'horizontal':
      return (
        <div className="p-4">
          <Field label="Section Heading">
            <Input value={content.heading} onChange={(v) => upd('heading', v)} />
          </Field>
          <div className="mb-2">
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-editor-muted">Panels</label>
              <button onClick={() => upd('panels', [...(content.panels || []), { title: 'New Panel', body: 'Panel content', backgroundColor: '#1e1b4b', textColor: '#ffffff' }])} className="flex items-center gap-1 text-[10px] text-indigo-400 hover:text-indigo-300"><Plus size={10} /> Add</button>
            </div>
            <div className="space-y-2">
              {(content.panels || []).map((panel, i) => (
                <div key={i} className="bg-editor-bg rounded-lg p-2.5 border border-editor-border">
                  <div className="flex justify-between mb-1.5">
                    <span className="text-[10px] text-indigo-400">Panel {i + 1}</span>
                    <button onClick={() => upd('panels', content.panels.filter((_, j) => j !== i))} className="text-red-400 hover:text-red-300"><Trash2 size={10} /></button>
                  </div>
                  <input type="text" value={panel.title} onChange={(e) => { const p = [...content.panels]; p[i] = { ...panel, title: e.target.value }; upd('panels', p) }} placeholder="Title" className="w-full bg-editor-panel border border-editor-border rounded px-2 py-1 text-xs text-editor-text focus:outline-none focus:border-indigo-500 mb-1" />
                  <textarea value={panel.body} onChange={(e) => { const p = [...content.panels]; p[i] = { ...panel, body: e.target.value }; upd('panels', p) }} rows={2} placeholder="Body" className="w-full bg-editor-panel border border-editor-border rounded px-2 py-1 text-xs text-editor-text focus:outline-none focus:border-indigo-500 resize-none mb-1" />
                  <div className="flex gap-1.5">
                    <div className="flex-1">
                      <label className="text-[9px] text-editor-muted">Background</label>
                      <input type="color" value={panel.backgroundColor || '#1e1b4b'} onChange={(e) => { const p = [...content.panels]; p[i] = { ...panel, backgroundColor: e.target.value }; upd('panels', p) }} className="w-full h-7 rounded cursor-pointer bg-editor-panel border border-editor-border" />
                    </div>
                    <div className="flex-1">
                      <label className="text-[9px] text-editor-muted">Text Color</label>
                      <input type="color" value={panel.textColor || '#ffffff'} onChange={(e) => { const p = [...content.panels]; p[i] = { ...panel, textColor: e.target.value }; upd('panels', p) }} className="w-full h-7 rounded cursor-pointer bg-editor-panel border border-editor-border" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )

    default:
      return (
        <div className="p-4 text-editor-muted text-xs">
          No content options for this section type.
        </div>
      )
  }
}
