import React from 'react'
import { Zap, ZapOff } from 'lucide-react'
import { useEditorStore } from '../../store/editorStore'
import { ANIMATION_TYPES, EASE_OPTIONS } from '../../utils/sectionDefaults'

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

function Divider({ label }) {
  return (
    <div className="flex items-center gap-2 my-4">
      <div className="flex-1 h-px bg-editor-border" />
      <span className="text-[10px] text-editor-muted uppercase tracking-wider">{label}</span>
      <div className="flex-1 h-px bg-editor-border" />
    </div>
  )
}

function Toggle({ checked, onChange, label }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative inline-flex items-center gap-2 w-full px-3 py-2 rounded-lg border transition-all ${
        checked
          ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-300'
          : 'bg-editor-bg border-editor-border text-editor-muted'
      }`}
    >
      <div className={`w-8 h-4 rounded-full relative flex-shrink-0 transition-colors ${checked ? 'bg-indigo-600' : 'bg-editor-border'}`}>
        <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform ${checked ? 'translate-x-4' : 'translate-x-0.5'}`} />
      </div>
      <span className="text-xs font-medium">{label}</span>
      {checked ? <Zap size={12} className="ml-auto" /> : <ZapOff size={12} className="ml-auto" />}
    </button>
  )
}

function SliderField({ label, value, onChange, min, max, step = 0.1, format }) {
  return (
    <Field label={`${label}: ${format ? format(value) : value}`}>
      <input
        type="range" min={min} max={max} step={step}
        value={value ?? 0}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full"
      />
    </Field>
  )
}

const TRIGGER_START_OPTIONS = [
  'top 100%', 'top 90%', 'top 80%', 'top 70%', 'top 60%',
  'top 50%', 'top 40%', 'top 30%', 'top top',
  'center bottom', 'center center',
]

const TRIGGER_END_OPTIONS = [
  'bottom top', 'bottom 10%', 'bottom 20%', 'bottom 30%',
  'bottom center', 'bottom bottom',
  'top bottom', 'top center',
]

const TOGGLE_ACTION_OPTIONS = [
  { value: 'play none none none', label: 'Play Once' },
  { value: 'play none none reverse', label: 'Play / Reverse' },
  { value: 'play pause resume reset', label: 'Play / Pause / Resume / Reset' },
  { value: 'restart none none none', label: 'Restart on Enter' },
  { value: 'none none none none', label: 'None' },
]

export default function AnimationPanel({ section }) {
  const { updateSectionAnimation, updateSectionAnimationTrigger } = useEditorStore()
  const { id, animation = {}, type } = section
  const updAnim = (key, val) => updateSectionAnimation(id, { [key]: val })
  const updTrig = (key, val) => updateSectionAnimationTrigger(id, { [key]: val })

  const isHorizontal = type === 'horizontal'
  const isParallax = type === 'parallax'

  return (
    <div className="p-4">
      {/* Enable toggle */}
      <div className="mb-4">
        <Toggle
          checked={animation.enabled || false}
          onChange={(v) => updAnim('enabled', v)}
          label={animation.enabled ? 'Animation Enabled' : 'Animation Disabled'}
        />
      </div>

      {(isHorizontal || isParallax) && (
        <div className="text-[10px] text-editor-muted bg-editor-bg border border-editor-border rounded-lg p-3 mb-4">
          {isHorizontal && '→ This section uses a built-in horizontal scroll pin animation in preview mode.'}
          {isParallax && '→ Parallax background movement is automatically applied in preview mode.'}
        </div>
      )}

      {animation.enabled && !isHorizontal && (
        <>
          {/* Animation type */}
          <Divider label="Animation" />
          <Field label="Type">
            <select
              value={animation.type || 'fadeUp'}
              onChange={(e) => updAnim('type', e.target.value)}
              className="w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500"
            >
              {ANIMATION_TYPES.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </Field>

          <Field label="Easing">
            <select
              value={animation.ease || 'power2.out'}
              onChange={(e) => updAnim('ease', e.target.value)}
              className="w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500"
            >
              {EASE_OPTIONS.map((e) => <option key={e} value={e}>{e}</option>)}
            </select>
          </Field>

          <SliderField
            label="Duration"
            value={animation.duration ?? 1}
            onChange={(v) => updAnim('duration', v)}
            min={0.1} max={4} step={0.1}
            format={(v) => v.toFixed(1) + 's'}
          />

          <SliderField
            label="Delay"
            value={animation.delay ?? 0}
            onChange={(v) => updAnim('delay', v)}
            min={0} max={2} step={0.05}
            format={(v) => v.toFixed(2) + 's'}
          />

          {(animation.type === 'stagger') && (
            <SliderField
              label="Stagger"
              value={animation.stagger ?? 0.15}
              onChange={(v) => updAnim('stagger', v)}
              min={0.05} max={0.8} step={0.05}
              format={(v) => v.toFixed(2) + 's'}
            />
          )}

          {/* Trigger */}
          <Divider label="Scroll Trigger" />

          <Field label="Start">
            <select
              value={animation.trigger?.start || 'top 80%'}
              onChange={(e) => updTrig('start', e.target.value)}
              className="w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500"
            >
              {TRIGGER_START_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>

          <Field label="End">
            <select
              value={animation.trigger?.end || 'bottom 20%'}
              onChange={(e) => updTrig('end', e.target.value)}
              className="w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500"
            >
              {TRIGGER_END_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>

          <Field label="Toggle Actions">
            <select
              value={animation.trigger?.toggleActions || 'play none none reverse'}
              onChange={(e) => updTrig('toggleActions', e.target.value)}
              className="w-full bg-editor-bg border border-editor-border rounded-lg px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-indigo-500"
            >
              {TOGGLE_ACTION_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </Field>

          {/* Scrub */}
          <Field label="Scrub (Scroll-linked)">
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={`scrub-${id}`}
                  checked={!animation.trigger?.scrub}
                  onChange={() => updTrig('scrub', false)}
                  className="accent-indigo-500"
                />
                <span className="text-xs text-editor-text">Triggered (plays once)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={`scrub-${id}`}
                  checked={animation.trigger?.scrub === true}
                  onChange={() => updTrig('scrub', true)}
                  className="accent-indigo-500"
                />
                <span className="text-xs text-editor-text">Scrub (linked to scroll)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={`scrub-${id}`}
                  checked={typeof animation.trigger?.scrub === 'number'}
                  onChange={() => updTrig('scrub', 1)}
                  className="accent-indigo-500"
                />
                <span className="text-xs text-editor-text">Smooth scrub</span>
              </label>
            </div>
          </Field>

          {typeof animation.trigger?.scrub === 'number' && (
            <SliderField
              label="Scrub Smoothing"
              value={animation.trigger.scrub}
              onChange={(v) => updTrig('scrub', v)}
              min={0.1} max={5} step={0.1}
              format={(v) => v.toFixed(1)}
            />
          )}

          {/* Preview hint */}
          <div className="mt-4 text-[10px] text-editor-muted bg-editor-bg border border-editor-border rounded-lg p-3">
            Switch to <strong className="text-indigo-400">Preview mode</strong> to see your animations in action.
          </div>
        </>
      )}
    </div>
  )
}
