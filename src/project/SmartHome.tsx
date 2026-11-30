import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '../components/ui'
import { Icon } from '../components/Icon'
import { DEVICE_FIELDS, DEVICES, HOME_QUESTIONS, MIN_DEVICES, ROOMS, deviceType, markerPositions, roomById, type DeviceId, type RoomId } from './data'
import { deviceComplete, homeStatus, newDevice, useProject, type PlacedDevice } from './store'
import { Counter, Panel, TextField } from './ui'

function DeviceGlyph({ type, size = 28 }: { type: DeviceId; size?: number }) {
  const d = deviceType(type)
  return (
    <span className="grid shrink-0 place-items-center rounded-xl" style={{ width: size + 16, height: size + 16, background: d.color }}>
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="#0B1830" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d.icon} />
      </svg>
    </span>
  )
}

/** Markers for every placed device, numbered in the order of the analysis list. */
export function planMarkers(devices: PlacedDevice[]) {
  const perRoom: Record<string, PlacedDevice[]> = {}
  devices.forEach((d) => (perRoom[d.room] ??= []).push(d))
  const out: { d: PlacedDevice; n: number; x: number; y: number }[] = []
  Object.entries(perRoom).forEach(([room, list]) => {
    const pos = markerPositions(room as RoomId, list.length)
    list.forEach((d, i) => out.push({ d, n: devices.indexOf(d) + 1, ...pos[i] }))
  })
  return out
}

function FloorPlan({ devices, selected, onRoom, onMarker }: { devices: PlacedDevice[]; selected: DeviceId | null; onRoom: (r: RoomId) => void; onMarker: (uid: string) => void }) {
  const sel = selected ? deviceType(selected) : null
  return (
    <svg viewBox="0 0 1000 640" className="h-auto w-full" role="group" aria-label="Floor plan of the smart home">
      <rect x="0" y="0" width="1000" height="640" rx="24" fill="#0B1830" />
      <rect x="30" y="30" width="740" height="580" rx="10" fill="none" stroke="#C9D6EA" strokeWidth="8" />
      {ROOMS.map((r) => {
        const suitable = sel?.rooms.includes(r.id)
        return (
          <g
            key={r.id}
            role="button"
            tabIndex={0}
            aria-label={`${r.name.en} – ${r.name.tr}`}
            onClick={() => onRoom(r.id)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onRoom(r.id)}
            className={sel ? 'cursor-pointer' : ''}
          >
            <rect
              x={r.x + 4}
              y={r.y + 4}
              width={r.w - 8}
              height={r.h - 8}
              rx="8"
              fill={r.outdoor ? '#0F2E25' : '#13294A'}
              stroke={sel ? (suitable ? '#34D399' : '#3B6BB0') : '#2A4670'}
              strokeWidth={sel ? (suitable ? 5 : 2) : 2}
              strokeDasharray={r.outdoor ? '10 8' : undefined}
            />
            {sel && suitable && <motion.rect x={r.x + 4} y={r.y + 4} width={r.w - 8} height={r.h - 8} rx="8" fill="#34D399" animate={{ opacity: [0.05, 0.18, 0.05] }} transition={{ duration: 1.6, repeat: Infinity }} />}
            <text x={r.x + 18} y={r.y + 36} fill="#EAF0F9" fontSize="22" fontWeight="700">
              {r.name.en}
            </text>
            <text x={r.x + 18} y={r.y + 60} fill="#F5B83D" fontSize="17">
              {r.name.tr}
            </text>
          </g>
        )
      })}
      {/* doors */}
      <rect x="120" y="22" width="70" height="16" rx="4" fill="#0B1830" />
      <text x="155" y="18" textAnchor="middle" fill="#7189AD" fontSize="14">
        door
      </text>
      {planMarkers(devices).map(({ d, n, x, y }) => {
        const t = deviceType(d.type)
        return (
          <g key={d.uid} role="button" tabIndex={0} aria-label={`${n}. ${d.name}`} onClick={(e) => (e.stopPropagation(), onMarker(d.uid))} className="cursor-pointer">
            <circle cx={x} cy={y} r="27" fill={t.color} stroke="#0B1830" strokeWidth="3" />
            <g transform={`translate(${x - 13} ${y - 13}) scale(1.08)`}>
              <path d={t.icon} fill="none" stroke="#0B1830" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <circle cx={x + 22} cy={y - 22} r="13" fill="#EAF0F9" />
            <text x={x + 22} y={y - 17} textAnchor="middle" fill="#0B1830" fontSize="15" fontWeight="800">
              {n}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function DeviceEditor({ d, n, open, onToggle }: { d: PlacedDevice; n: number; open: boolean; onToggle: () => void }) {
  const { update } = useProject()
  const [hint, setHint] = useState(false)
  const [confirmDel, setConfirmDel] = useState(false)
  const t = deviceType(d.type)
  const done = deviceComplete(d)
  const set = (patch: Partial<PlacedDevice>) => update((p) => ({ ...p, home: { ...p.home, devices: p.home.devices.map((x) => (x.uid === d.uid ? { ...x, ...patch } : x)) } }))
  const suitable = t.rooms.includes(d.room)

  return (
    <div id={`dev-${d.uid}`} className={`card overflow-hidden ${open ? 'border-cyan-glow/40' : ''}`}>
      <button onClick={onToggle} className="tap flex w-full items-center gap-3 p-4 text-left">
        <span className="w-7 text-center text-lg font-bold text-ink-400">{n}</span>
        <DeviceGlyph type={d.type} size={22} />
        <span className="min-w-0 flex-1">
          <span className="block font-bold">{d.name || t.name}</span>
          <span className="block text-sm text-ink-300">
            {roomById(d.room).name.en} <span className="text-tr/90">· {roomById(d.room).name.tr}</span>
          </span>
        </span>
        <span className={`rounded-lg px-2 py-1 text-xs font-bold ${done ? 'bg-ok/15 text-ok' : 'bg-tr/15 text-tr'}`}>{done ? 'Complete · Tamam' : 'To do · Eksik'}</span>
        <Icon name="arrow" className={`size-5 text-ink-400 transition ${open ? 'rotate-90' : ''}`} />
      </button>
      {open && (
        <div className="space-y-4 border-t border-white/5 p-4 md:p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block font-semibold">
                Device Name <span className="font-normal text-tr">· Cihaz adı</span>
              </span>
              <input value={d.name} onChange={(e) => set({ name: e.target.value })} className="w-full rounded-xl border border-white/10 bg-ink-950 p-3 focus:border-cyan-glow focus:outline-none" />
            </label>
            <label className="block">
              <span className="mb-1 block font-semibold">
                Location <span className="font-normal text-tr">· Konum</span>
              </span>
              <select value={d.room} onChange={(e) => set({ room: e.target.value as RoomId })} className="min-h-12 w-full rounded-xl border border-white/10 bg-ink-950 p-3 focus:border-cyan-glow focus:outline-none">
                {ROOMS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name.en} · {r.name.tr}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {!suitable && (
            <p className="rounded-xl bg-tr/10 p-3 text-sm text-tr">
              Is this a suitable place for this device? If you keep it here, explain why in “Advantages”. · Bu cihaz için uygun bir yer mi? Burada kalacaksa nedenini “Avantajlar” kısmında açıkla.
            </p>
          )}
          <div>
            <button onClick={() => setHint(!hint)} className="tap min-h-10 text-sm font-semibold text-cyan-glow">
              {hint ? 'Hide hint · İpucunu gizle' : 'Need a hint? · İpucu'}
            </button>
            {hint && (
              <p className="mt-1 rounded-xl bg-ink-800 p-3 text-sm">
                {t.hint.en} <span className="block text-tr/90">{t.hint.tr}</span>
              </p>
            )}
          </div>
          {DEVICE_FIELDS.map((f) => (
            <TextField key={f.key} label={f.label} tr={f.tr} value={d[f.key]} onChange={(v) => set({ [f.key]: v } as Partial<PlacedDevice>)} rows={2} placeholder={`${f.placeholder.en} · ${f.placeholder.tr}`} />
          ))}
          <div className="flex justify-end">
            <button
              onClick={() => {
                if (confirmDel) update((p) => ({ ...p, home: { ...p.home, devices: p.home.devices.filter((x) => x.uid !== d.uid) } }))
                else setConfirmDel(true)
              }}
              className={`tap min-h-10 rounded-xl border px-4 text-sm ${confirmDel ? 'border-bad text-bad' : 'border-white/10 text-ink-300'}`}
            >
              {confirmDel ? 'Tap again to remove · Kaldırmak için tekrar dokun' : 'Remove device · Cihazı kaldır'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export function SmartHome({ onNext }: { onNext: () => void }) {
  const { project, update } = useProject()
  const [selected, setSelected] = useState<DeviceId | null>(null)
  const [openUid, setOpenUid] = useState<string | null>(null)
  const devices = project.home.devices
  const st = homeStatus(project)

  const place = (room: RoomId) => {
    if (!selected) return
    const dev = newDevice(selected, room)
    update((p) => ({ ...p, home: { ...p.home, devices: [...p.home.devices, dev] } }))
    setSelected(null)
    setOpenUid(dev.uid)
  }
  const focusDevice = (id: string) => {
    setOpenUid(id)
    setTimeout(() => document.getElementById(`dev-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-bold">
          Smart Home Designer <span className="font-medium text-tr">· Akıllı Ev Tasarımcısı</span>
        </h2>
        <p className="mt-1 text-lg">Design Your Smart Home (2035)</p>
        <p className="mt-2 text-ink-300">
          Choose at least {MIN_DEVICES} different devices and place them in suitable rooms. Then explain how each one works.
          <span className="block text-tr/90">En az {MIN_DEVICES} farklı cihaz seçip evin uygun bölümlerine yerleştirin. Sonra her birinin nasıl çalıştığını açıklayın.</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Counter value={st.types} min={MIN_DEVICES} label="different devices · farklı cihaz" />
          <Counter value={st.completeDevices} min={Math.max(st.placed, MIN_DEVICES)} label="analyses · analiz" />
          <Counter value={st.answered} min={HOME_QUESTIONS.length} label="questions · soru" />
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="card p-3">
          <div className="mb-2 px-1 text-sm font-semibold text-ink-300">Device library · Cihaz kütüphanesi</div>
          <div className="grid max-h-[640px] grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2 lg:grid-cols-1">
            {DEVICES.map((d) => {
              const used = devices.some((x) => x.type === d.id)
              const isSel = selected === d.id
              return (
                <button key={d.id} onClick={() => setSelected(isSel ? null : d.id)} className={`tap flex items-center gap-3 rounded-xl border p-2 text-left ${isSel ? 'border-cyan-glow bg-cyan-glow/10' : 'border-white/10 bg-ink-800'}`}>
                  <DeviceGlyph type={d.id} size={20} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold leading-tight">{d.name}</span>
                    <span className="block text-xs text-tr/90">{d.tr}</span>
                  </span>
                  {used && <Icon name="check" className="size-4 shrink-0 text-ok" strokeWidth={3} />}
                </button>
              )
            })}
          </div>
        </div>
        <div className="card p-3">
          <div className={`mb-2 rounded-xl px-3 py-2 text-sm ${selected ? 'bg-ok/10 text-ok' : 'text-ink-300'}`}>
            {selected ? (
              <>
                Tap a room to place <b>{deviceType(selected).name}</b>. Green rooms are usually suitable. · <b>{deviceType(selected).tr}</b> için bir odaya dokun. Yeşil odalar genellikle uygundur.
              </>
            ) : (
              <>Choose a device from the library, then tap a room. Tap a number to edit a device. · Kütüphaneden bir cihaz seç, sonra bir odaya dokun. Düzenlemek için numaraya dokun.</>
            )}
          </div>
          <FloorPlan devices={devices} selected={selected} onRoom={place} onMarker={focusDevice} />
          {selected && <p className="mt-2 px-1 text-sm text-ink-300">{deviceType(selected).about.en} · <span className="text-tr/90">{deviceType(selected).about.tr}</span></p>}
        </div>
      </div>

      <Panel title="Device analysis" tr="Cihaz analizi" right={<span className="text-sm text-ink-400">Write in English · İngilizce yazın</span>}>
        {devices.length === 0 ? (
          <p className="text-ink-300">No devices yet. Place a device on the plan to start. · Henüz cihaz yok. Başlamak için plana bir cihaz yerleştir.</p>
        ) : (
          <div className="space-y-3">
            {devices.map((d, i) => (
              <DeviceEditor key={d.uid} d={d} n={i + 1} open={openUid === d.uid} onToggle={() => setOpenUid(openUid === d.uid ? null : d.uid)} />
            ))}
          </div>
        )}
      </Panel>

      <Panel title="Evaluate your design" tr="Tasarımını değerlendir">
        <div className="space-y-5">
          {HOME_QUESTIONS.map((q, i) => (
            <TextField
              key={q.id}
              label={`${i + 1}. ${q.title}`}
              tr={q.tr}
              prompt={q.prompt}
              rows={3}
              value={project.home.answers[q.id] ?? ''}
              onChange={(v) => update((p) => ({ ...p, home: { ...p.home, answers: { ...p.home.answers, [q.id]: v } } }))}
            />
          ))}
        </div>
      </Panel>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-ink-400">Your work is saved automatically on this device. · Çalışman bu cihaza otomatik kaydedilir.</span>
        <Button onClick={onNext}>
          Next: Debate · Sonraki: Münazara <Icon name="arrow" className="size-5" />
        </Button>
      </div>
    </div>
  )
}
