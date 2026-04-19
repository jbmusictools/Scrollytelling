import React from 'react'
import { useEditorStore } from '../../store/editorStore'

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

function ColorField({ label, value, onChange }) {
  return (
    <Field label={label}>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value || '#ffffff'}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded-md cursor-pointer bg-editor-bg border border-editor-border flex-shrink-0"
        />
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500 font-mono"
        />
      </div>
    </Field>
  )
}

function SliderField({ label, value, onChange, min = 0, max = 1, step = 0.05, format }) {
  const formatted = format ? format(value) : value
  return (
    <Field label={`${label}: ${formatted}`}>
      <input
        type="range"
        min={min} max={max} step={step}
        value={value ?? 0}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full"
      />
    </Field>
  )
}

function Select({ label, value, onChange, options }) {
  return (
    <Field label={label}>
      <select
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500"
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Field>
  )
}

function TextInput({ label, value, onChange, placeholder }) {
  return (
    <Field label={label}>
      <input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500"
      />
    </Field>
  )
}

function Divider({ label }) {
  return (
    <div className="flex items-center gap-2 my-4">
      <div className="flex-1 h-px bg-editor-border" />
      <span className="text-[10px] text-editor-muted uppercase tracking-wider">{label}</span>
      <div className="flex-1 h-px bg-editor-border" />
    </div>
  )
}

export default function StylePanel({ section }) {
  const { updateSectionStyle } = useEditorStore()
  const { id, type, style = {} } = section
  const upd = (key, val) => updateSectionStyle(id, { [key]: val })

  const HEIGHT_OPTIONS = [
    { value: '50vh', label: '50% Viewport' },
    { value: '60vh', label: '60% Viewport' },
    { value: '70vh', label: '70% Viewport' },
    { value: '80vh', label: '80% Viewport' },
    { value: '90vh', label: '90% Viewport' },
    { value: '100vh', label: 'Full Screen' },
  ]

  const TEXT_ALIGN_OPTIONS = [
    { value: 'left', label: 'Left' },
    { value: 'center', label: 'Center' },
    { value: 'right', label: 'Right' },
  ]

  const PADDING_OPTIONS = [
    { value: '3rem', label: 'Small (3rem)' },
    { value: '5rem', label: 'Medium (5rem)' },
    { value: '7rem', label: 'Large (7rem)' },
    { value: '10rem', label: 'Extra Large (10rem)' },
  ]

  return (
    <div className="p-4">
      {/* Background */}
      <Divider label="Background" />
      <ColorField label="Background Color" value={style.backgroundColor} onChange={(v) => upd('backgroundColor', v)} />
      {(type === 'hero') && (
        <Field label="Gradient (CSS)">
          <input
            type="text"
            value={style.backgroundGradient || ''}
            onChange={(e) => upd('backgroundGradient', e.target.value)}
            placeholder="linear-gradient(135deg, ...)"
            className="w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500"
          />
        </Field>
      )}
      {(type === 'image' || type === 'parallax') && (
        <SliderField
          label="Overlay Opacity"
          value={style.overlayOpacity ?? 0}
          onChange={(v) => upd('overlayOpacity', v)}
          format={(v) => Math.round(v * 100) + '%'}
        />
      )}

      {/* Colors */}
      <Divider label="Colors" />
      <ColorField label="Text Color" value={style.textColor} onChange={(v) => upd('textColor', v)} />
      {type === 'text' && (
        <ColorField label="Heading Color" value={style.headingColor} onChange={(v) => upd('headingColor', v)} />
      )}
      {['hero', 'parallax', 'pin', 'stats', 'timeline'].includes(type) && (
        <ColorField label="Accent Color" value={style.accentColor} onChange={(v) => upd('accentColor', v)} />
      )}
      {type === 'quote' && (
        <ColorField label="Accent Color" value={style.accentColor} onChange={(v) => upd('accentColor', v)} />
      )}

      {/* Layout */}
      <Divider label="Layout" />
      {['hero', 'image', 'parallax'].includes(type) && (
        <Select label="Height" value={style.height} onChange={(v) => upd('height', v)} options={HEIGHT_OPTIONS} />
      )}
      {type === 'hero' && (
        <Select label="Text Alignment" value={style.textAlign} onChange={(v) => upd('textAlign', v)} options={TEXT_ALIGN_OPTIONS} />
      )}
      {['text', 'stats', 'quote'].includes(type) && (
        <Select label="Vertical Padding" value={style.padding} onChange={(v) => upd('padding', v)} options={PADDING_OPTIONS} />
      )}
      {type === 'text' && (
        <Field label="Max Width">
          <select
            value={style.maxWidth || '720px'}
            onChange={(e) => upd('maxWidth', e.target.value)}
            className="w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500"
          >
            {['560px', '640px', '720px', '840px', '960px', '1100px'].map((w) => (
              <option key={w} value={w}>{w}</option>
            ))}
          </select>
        </Field>
      )}
      {type === 'text' && (
        <Field label="Font Size">
          <select
            value={style.fontSize || '1.125rem'}
            onChange={(e) => upd('fontSize', e.target.value)}
            className="w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500"
          >
            {['1rem', '1.0625rem', '1.125rem', '1.25rem', '1.375rem', '1.5rem'].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </Field>
      )}
      {type === 'image' && (
        <Field label="Object Fit">
          <select
            value={style.objectFit || 'cover'}
            onChange={(e) => upd('objectFit', e.target.value)}
            className="w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500"
          >
            <option value="cover">Cover</option>
            <option value="contain">Contain</option>
            <option value="fill">Fill</option>
          </select>
        </Field>
      )}
      {type === 'gallery' && (
        <>
          <Field label="Gap">
            <select value={style.gap || '1rem'} onChange={(e) => upd('gap', e.target.value)} className="w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500">
              {['0.25rem', '0.5rem', '0.75rem', '1rem', '1.5rem', '2rem'].map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </Field>
          <Select label="Padding" value={style.padding} onChange={(v) => upd('padding', v)} options={PADDING_OPTIONS} />
        </>
      )}
    </div>
  )
}
