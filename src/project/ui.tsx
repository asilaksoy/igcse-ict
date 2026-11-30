import type { ReactNode } from 'react'
import type { Bi } from '../data/types'
import { Icon } from '../components/Icon'
import { MIN_TEXT } from './data'

/** Labelled text area that saves as the students type. */
export function TextField({
  label,
  tr,
  prompt,
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  label: string
  tr?: string
  prompt?: Bi
  value: string
  onChange: (v: string) => void
  rows?: number
  placeholder?: string
}) {
  const ok = value.trim().length >= MIN_TEXT
  return (
    <label className="block">
      <span className="mb-1 flex items-center gap-2 font-semibold">
        <Icon name={ok ? 'check' : 'pen'} className={`size-4 ${ok ? 'text-ok' : 'text-ink-400'}`} strokeWidth={ok ? 3 : 1.8} />
        {label}
        {tr && <span className="font-normal text-tr">· {tr}</span>}
      </span>
      {prompt && (
        <span className="mb-2 block text-sm text-ink-300">
          {prompt.en} <span className="text-tr/90">{prompt.tr}</span>
        </span>
      )}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-ink-950 p-3 text-base placeholder:text-ink-400 focus:border-cyan-glow focus:outline-none"
      />
    </label>
  )
}

export function Panel({ title, tr, children, right }: { title: string; tr?: string; children: ReactNode; right?: ReactNode }) {
  return (
    <section className="card p-5 md:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold">
          {title} {tr && <span className="font-medium text-tr">· {tr}</span>}
        </h2>
        {right}
      </div>
      {children}
    </section>
  )
}

export function Counter({ value, min, label }: { value: number; min: number; label: string }) {
  const ok = value >= min
  return (
    <span className={`rounded-lg px-3 py-1 text-sm font-semibold ${ok ? 'bg-ok/15 text-ok' : 'bg-tr/15 text-tr'}`}>
      {value}/{min} {label}
    </span>
  )
}
