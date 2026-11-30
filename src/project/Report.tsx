import { useState } from 'react'
import { Button } from '../components/ui'
import { Icon } from '../components/Icon'
import { HOME_QUESTIONS, MIN_ARGUMENTS, MIN_DEVICES, MIN_RESPONSES } from './data'
import { debateStatus, homeStatus, useProject } from './store'
import { Panel } from './ui'

type Step = 'home' | 'debate' | 'report'

export function Report({ goTo }: { goTo: (s: Step) => void }) {
  const { project } = useProject()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState('')
  const hs = homeStatus(project)
  const ds = debateStatus(project)
  const complete = hs.done && ds.done

  const items: { ok: boolean; en: string; tr: string; step: Step }[] = [
    { ok: hs.types >= MIN_DEVICES, en: `At least ${MIN_DEVICES} different devices placed (${hs.types})`, tr: `En az ${MIN_DEVICES} farklı cihaz yerleştirildi`, step: 'home' },
    { ok: hs.placed > 0 && hs.completeDevices === hs.placed, en: `Every device analysed (${hs.completeDevices}/${hs.placed})`, tr: 'Her cihazın analizi yapıldı', step: 'home' },
    { ok: hs.answered === HOME_QUESTIONS.length, en: `Evaluation questions answered (${hs.answered}/${HOME_QUESTIONS.length})`, tr: 'Değerlendirme soruları cevaplandı', step: 'home' },
    { ok: ds.argsDone, en: `At least ${MIN_ARGUMENTS} complete arguments per side (FOR ${ds.forOk}, AGAINST ${ds.againstOk})`, tr: `Her tarafta en az ${MIN_ARGUMENTS} tam argüman`, step: 'debate' },
    { ok: ds.responsesDone, en: `At least ${MIN_RESPONSES} responses per student (${ds.respFor}, ${ds.respAgainst})`, tr: `Her öğrenciden en az ${MIN_RESPONSES} karşı argüman`, step: 'debate' },
    { ok: ds.finalDone, en: 'Final evaluation completed', tr: 'Ortak değerlendirme tamamlandı', step: 'debate' },
  ]

  const download = async () => {
    setBusy(true)
    setError('')
    setSaved('')
    try {
      const { buildReport, reportFileName } = await import('./pdf')
      const r = await buildReport(project)
      r.save()
      setSaved(reportFileName(project))
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <Panel title="Project report" tr="Proje raporu">
        <p className="mb-4 text-ink-300">
          When both activities are complete, download your work as a PDF report.
          <span className="block text-tr/90">İki etkinlik de tamamlandığında çalışmanızı PDF rapor olarak indirin.</span>
        </p>
        <ul className="space-y-2">
          {items.map((it) => (
            <li key={it.en} className="flex items-center gap-3 rounded-xl bg-ink-800 p-3">
              <Icon name={it.ok ? 'check' : 'x'} className={`size-5 shrink-0 ${it.ok ? 'text-ok' : 'text-tr'}`} strokeWidth={3} />
              <span className="flex-1">
                {it.en} <span className="block text-sm text-tr/90">{it.tr}</span>
              </span>
              {!it.ok && (
                <button onClick={() => goTo(it.step)} className="tap min-h-10 rounded-xl border border-white/10 px-3 text-sm">
                  Go · Git
                </button>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col items-start gap-3">
          <Button onClick={download} disabled={!complete || busy} className="px-8 text-lg">
            <Icon name="book" className="size-5" /> {busy ? 'Creating PDF… · Oluşturuluyor…' : 'SAVE & DOWNLOAD PDF'}
          </Button>
          {!complete && (
            <button onClick={download} disabled={busy} className="tap min-h-10 text-sm font-semibold text-cyan-glow">
              Not finished? Download a draft PDF · Bitmedi mi? Taslak PDF indir
            </button>
          )}
          {saved && (
            <p className="rounded-xl bg-ok/10 p-3 text-sm text-ok" role="status">
              Saved as {saved}. Check your Downloads folder (on a tablet, use Share → Save to Files). · İndirilenler klasörünü kontrol edin (tablette Paylaş → Dosyalara Kaydet).
            </p>
          )}
          {error && (
            <p className="rounded-xl bg-bad/10 p-3 text-sm text-bad" role="alert">
              The PDF could not be created: {error} · PDF oluşturulamadı.
            </p>
          )}
        </div>
      </Panel>
      <p className="text-sm text-ink-400">
        The PDF is created on this device; your work is not uploaded anywhere. · PDF bu cihazda oluşturulur; çalışmanız hiçbir yere yüklenmez.
      </p>
    </div>
  )
}
