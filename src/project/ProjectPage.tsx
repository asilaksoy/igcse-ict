import { useEffect, useState } from 'react'
import { Icon } from '../components/Icon'
import { GroupForm } from './GroupForm'
import { SmartHome } from './SmartHome'
import { Debate } from './Debate'
import { Report } from './Report'
import { debateStatus, homeStatus, useProject } from './store'

type Step = 'home' | 'debate' | 'report'

/** Unit 5 group project: Smart Home Designer + Autonomous Vehicles Debate + PDF report. */
export function ProjectPage({ back }: { back: () => void }) {
  const { project, update, reset } = useProject()
  const [step, setStep] = useState<Step>('home')
  const [editing, setEditing] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [step])

  const g = project.group
  const hs = homeStatus(project)
  const ds = debateStatus(project)

  const header = (
    <div className="mb-6">
      <button onClick={back} className="tap -ml-1 flex min-h-10 items-center gap-1 text-sm text-ink-300">
        <Icon name="back" className="size-4" /> Unit 5 · Ünite 5
      </button>
      <h1 className="text-3xl font-bold">Group Project</h1>
      <div className="text-lg text-tr">Grup Projesi · Smart Home 2035 & Autonomous Vehicles Debate</div>
    </div>
  )

  if (!g || editing)
    return (
      <div>
        {header}
        <GroupForm
          initial={g}
          onCancel={g ? () => setEditing(false) : undefined}
          onSave={(group) => {
            update((p) => ({ ...p, group }))
            setEditing(false)
          }}
        />
      </div>
    )

  const steps: { id: Step; en: string; tr: string; done: boolean }[] = [
    { id: 'home', en: '1 · Smart Home Designer', tr: 'Akıllı Ev Tasarımı', done: hs.done },
    { id: 'debate', en: '2 · Autonomous Vehicles Debate', tr: 'Otonom Araç Münazarası', done: ds.done },
    { id: 'report', en: '3 · Report', tr: 'Rapor (PDF)', done: hs.done && ds.done },
  ]

  return (
    <div>
      {header}
      <div className="card mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 p-4 text-sm">
        <span>
          <span className="text-ink-400">Group · Grup:</span> <b>{g.groupName || '—'}</b>
        </span>
        <span>
          <span className="text-ink-400">Students · Öğrenciler:</span> <b>{g.s1}</b> & <b>{g.s2}</b>
        </span>
        <span>
          <span className="text-ink-400">Class · Sınıf:</span> <b>{g.className}</b>
        </span>
        <span className="ml-auto flex gap-2">
          <button onClick={() => setEditing(true)} className="tap min-h-10 rounded-xl border border-white/10 px-3">
            Edit · Düzenle
          </button>
          <button
            onClick={() => {
              if (confirmClear) {
                reset()
                setConfirmClear(false)
                setStep('home')
              } else setConfirmClear(true)
            }}
            className={`tap min-h-10 rounded-xl border px-3 ${confirmClear ? 'border-bad text-bad' : 'border-white/10 text-ink-300'}`}
          >
            {confirmClear ? 'Tap again: delete all work · Tüm çalışmayı silmek için tekrar dokun' : 'New group · Yeni grup'}
          </button>
        </span>
      </div>

      <nav className="sticky top-16 z-20 -mx-4 mb-6 overflow-x-auto border-b border-white/5 bg-ink-950 px-4 py-2" aria-label="Project steps">
        <div className="flex min-w-max gap-1">
          {steps.map((s) => (
            <button
              key={s.id}
              onClick={() => setStep(s.id)}
              aria-current={step === s.id ? 'page' : undefined}
              className={`tap flex items-center gap-1.5 rounded-xl px-3 text-sm font-semibold ${step === s.id ? 'bg-brand-500 text-white' : 'text-ink-300'}`}
            >
              {s.done && <Icon name="check" className={`size-4 ${step === s.id ? 'text-white' : 'text-ok'}`} strokeWidth={3} />}
              {s.en} <span className={step === s.id ? 'text-white/75' : 'text-tr/80'}>· {s.tr}</span>
            </button>
          ))}
        </div>
      </nav>

      {step === 'home' && <SmartHome onNext={() => setStep('debate')} />}
      {step === 'debate' && <Debate onNext={() => setStep('report')} />}
      {step === 'report' && <Report goTo={setStep} />}
    </div>
  )
}
