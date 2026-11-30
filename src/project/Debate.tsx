import { useState } from 'react'
import { Button } from '../components/ui'
import { Icon } from '../components/Icon'
import { DEBATE_QUESTION, FINAL_QUESTIONS, MIN_ARGUMENTS, MIN_RESPONSES, TOPICS, VERDICTS, topicById, type TopicId } from './data'
import { argumentComplete, debateStatus, studentFor, uid, useProject, type Argument, type Side } from './store'
import { Counter, Panel, TextField } from './ui'

const SIDE = {
  for: { en: 'FOR', tr: 'LEHTE', cls: 'text-ok', bg: 'bg-ok/10 border-ok/30' },
  against: { en: 'AGAINST', tr: 'ALEYHTE', cls: 'text-bad', bg: 'bg-bad/10 border-bad/30' },
}
const other = (s: Side): Side => (s === 'for' ? 'against' : 'for')

function ArgumentCard({ side, a, n }: { side: Side; a: Argument; n: number }) {
  const { update } = useProject()
  const [confirmDel, setConfirmDel] = useState(false)
  const set = (patch: Partial<Argument>) =>
    update((p) => ({ ...p, debate: { ...p.debate, args: { ...p.debate.args, [side]: p.debate.args[side].map((x) => (x.id === a.id ? { ...x, ...patch } : x)) } } }))
  const t = topicById(a.topic)
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-850 p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="font-bold">Argument {n}</span>
        <select value={a.topic} onChange={(e) => set({ topic: e.target.value as TopicId })} className="min-h-10 flex-1 rounded-xl border border-white/10 bg-ink-950 px-3 focus:border-cyan-glow focus:outline-none">
          {TOPICS.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name} · {x.tr}
            </option>
          ))}
        </select>
        {argumentComplete(a) && <Icon name="check" className="size-5 text-ok" strokeWidth={3} />}
      </div>
      <p className="mb-3 text-sm text-ink-300">
        {t.think.en} <span className="text-tr/90">{t.think.tr}</span>
      </p>
      <div className="space-y-3">
        <TextField label="CLAIM" tr="İddia" value={a.claim} onChange={(v) => set({ claim: v })} rows={2} placeholder="One clear sentence: what is your point? · Tek net cümle: görüşün ne?" />
        <TextField label="EXPLANATION" tr="Açıklama" value={a.explanation} onChange={(v) => set({ explanation: v })} rows={3} placeholder="Why is it true? Use because / so. · Neden doğru? because / so kullan." />
        <TextField label="EXAMPLE" tr="Örnek" value={a.example} onChange={(v) => set({ example: v })} rows={2} placeholder="A real or realistic example. · Gerçek veya gerçekçi bir örnek." />
      </div>
      <div className="mt-3 flex justify-end">
        <button
          onClick={() => {
            if (confirmDel) update((p) => ({ ...p, debate: { ...p.debate, args: { ...p.debate.args, [side]: p.debate.args[side].filter((x) => x.id !== a.id) } } }))
            else setConfirmDel(true)
          }}
          className={`tap min-h-10 rounded-xl border px-3 text-sm ${confirmDel ? 'border-bad text-bad' : 'border-white/10 text-ink-300'}`}
        >
          {confirmDel ? 'Tap again to delete · Silmek için tekrar dokun' : 'Delete · Sil'}
        </button>
      </div>
    </div>
  )
}

function SideColumn({ side }: { side: Side }) {
  const { project, update } = useProject()
  const list = project.debate.args[side]
  const ok = list.filter(argumentComplete).length
  const add = () => {
    const used = new Set(list.map((a) => a.topic))
    const topic = (TOPICS.find((t) => !used.has(t.id)) ?? TOPICS[0]).id
    const a: Argument = { id: uid(), topic, claim: '', explanation: '', example: '' }
    update((p) => ({ ...p, debate: { ...p.debate, args: { ...p.debate.args, [side]: [...p.debate.args[side], a] } } }))
  }
  return (
    <div className={`rounded-2xl border p-4 ${SIDE[side].bg}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className={`text-2xl font-extrabold ${SIDE[side].cls}`}>
            {SIDE[side].en} <span className="text-base font-semibold">· {SIDE[side].tr}</span>
          </div>
          <div className="font-semibold">{studentFor(project, side)}</div>
        </div>
        <Counter value={ok} min={MIN_ARGUMENTS} label="complete · tamam" />
      </div>
      <div className="space-y-3">
        {list.map((a, i) => (
          <ArgumentCard key={a.id} side={side} a={a} n={i + 1} />
        ))}
      </div>
      <Button variant="soft" className="mt-3 w-full" onClick={add}>
        + Add argument · Argüman ekle
      </Button>
    </div>
  )
}

function Responses({ side }: { side: Side }) {
  const { project, update } = useProject()
  const opp = other(side)
  const list = project.debate.args[opp]
  const st = debateStatus(project)
  const count = side === 'for' ? st.respFor : st.respAgainst
  return (
    <div className={`rounded-2xl border p-4 ${SIDE[side].bg}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-semibold">{studentFor(project, side)}</div>
          <div className="text-sm text-ink-300">
            responds to the {SIDE[opp].en} side · {SIDE[opp].tr} tarafa cevap veriyor
          </div>
        </div>
        <Counter value={count} min={MIN_RESPONSES} label="responses · cevap" />
      </div>
      {list.length === 0 ? (
        <p className="text-ink-300">The other side has no arguments yet. · Karşı tarafın henüz argümanı yok.</p>
      ) : (
        <div className="space-y-4">
          {list.map((a, i) => (
            <div key={a.id} className="rounded-2xl border border-white/10 bg-ink-850 p-4">
              <div className="mb-1 text-sm font-semibold text-ink-300">
                {SIDE[opp].en} argument {i + 1} · {topicById(a.topic).name}
              </div>
              <p className="mb-3 italic">“{a.claim || '…'}”</p>
              <TextField
                label="Your response"
                tr="Cevabın"
                rows={3}
                value={project.debate.responses[a.id] ?? ''}
                onChange={(v) => update((p) => ({ ...p, debate: { ...p.debate, responses: { ...p.debate.responses, [a.id]: v } } }))}
                placeholder="Why is this argument weak or incomplete? Give a reason or example. · Bu argüman neden zayıf veya eksik? Gerekçe ya da örnek ver."
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function Debate({ onNext }: { onNext: () => void }) {
  const { project, update } = useProject()
  const [part, setPart] = useState<1 | 2 | 3>(1)
  const [ideas, setIdeas] = useState(false)
  const st = debateStatus(project)
  const go = (n: 1 | 2 | 3) => {
    setPart(n)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-bold">
          Autonomous Vehicles Debate <span className="font-medium text-tr">· Otonom Araç Münazarası</span>
        </h2>
        <p className="mt-1 text-lg">Humans vs Machines</p>
        <div className="card mt-4 p-5">
          <div className="text-sm font-semibold uppercase tracking-wider text-cyan-glow">Debate question · Münazara sorusu</div>
          <p className="mt-1 text-2xl font-bold">{DEBATE_QUESTION.en}</p>
          <p className="text-lg text-tr">{DEBATE_QUESTION.tr}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="rounded-xl bg-ok/10 px-3 py-2">
              <b className="text-ok">FOR:</b> {studentFor(project, 'for')}
            </span>
            <span className="rounded-xl bg-bad/10 px-3 py-2">
              <b className="text-bad">AGAINST:</b> {studentFor(project, 'against')}
            </span>
            <button
              onClick={() => update((p) => ({ ...p, debate: { ...p.debate, forStudent: p.debate.forStudent === 1 ? 2 : 1 } }))}
              className="tap min-h-10 rounded-xl border border-white/10 px-3 text-sm"
            >
              <Icon name="refresh" className="mr-1 inline size-4" /> Swap sides · Tarafları değiştir
            </button>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-2">
        {(
          [
            [1, 'Arguments', 'Argümanlar', st.argsDone],
            [2, 'Responses', 'Karşı argümanlar', st.responsesDone],
            [3, 'Final evaluation', 'Ortak değerlendirme', st.finalDone],
          ] as const
        ).map(([n, en, tr, done]) => (
          <button key={n} onClick={() => go(n)} className={`tap flex items-center gap-1.5 rounded-xl px-4 text-sm font-semibold ${part === n ? 'bg-brand-500 text-white' : 'bg-ink-800 text-ink-300'}`}>
            {done && <Icon name="check" className={`size-4 ${part === n ? 'text-white' : 'text-ok'}`} strokeWidth={3} />}
            {n}. {en} · {tr}
          </button>
        ))}
      </div>

      {part === 1 && (
        <>
          <p className="text-ink-300">
            Each student writes at least {MIN_ARGUMENTS} arguments: CLAIM → EXPLANATION → EXAMPLE. Try to use different topics.
            <span className="block text-tr/90">Her öğrenci en az {MIN_ARGUMENTS} argüman yazar: İDDİA → AÇIKLAMA → ÖRNEK. Farklı başlıklar kullanmaya çalışın.</span>
          </p>
          <div>
            <button onClick={() => setIdeas(!ideas)} className="tap min-h-10 text-sm font-semibold text-cyan-glow">
              {ideas ? 'Hide topic ideas · Başlıkları gizle' : 'Show the 8 topics · 8 başlığı göster'}
            </button>
            {ideas && (
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {TOPICS.map((t) => (
                  <div key={t.id} className="rounded-xl bg-ink-800 p-3 text-sm">
                    <b>{t.name}</b> <span className="text-tr">· {t.tr}</span>
                    <div className="text-ink-300">{t.think.en}</div>
                    <div className="text-tr/80">{t.think.tr}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <SideColumn side="for" />
            <SideColumn side="against" />
          </div>
          <div className="flex justify-end">
            <Button onClick={() => go(2)}>
              Next: Responses · Sonraki: Karşı argümanlar <Icon name="arrow" className="size-5" />
            </Button>
          </div>
        </>
      )}

      {part === 2 && (
        <>
          <p className="text-ink-300">
            Read the other side’s arguments and respond to at least {MIN_RESPONSES} of them.
            <span className="block text-tr/90">Karşı tarafın argümanlarını okuyun ve en az {MIN_RESPONSES} tanesine cevap yazın.</span>
          </p>
          <div className="grid gap-4 lg:grid-cols-2">
            <Responses side="for" />
            <Responses side="against" />
          </div>
          <div className="flex justify-end">
            <Button onClick={() => go(3)}>
              Next: Final evaluation · Sonraki: Değerlendirme <Icon name="arrow" className="size-5" />
            </Button>
          </div>
        </>
      )}

      {part === 3 && (
        <>
          <Panel title="Final evaluation – together" tr="Ortak değerlendirme">
            <div className="mb-5">
              <div className="mb-2 font-semibold">
                Our answer to the debate question <span className="font-normal text-tr">· Münazara sorusuna ortak cevabımız</span>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                {VERDICTS.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => update((p) => ({ ...p, debate: { ...p.debate, verdict: v.id } }))}
                    className={`tap rounded-xl border px-4 py-2 text-left ${project.debate.verdict === v.id ? 'border-cyan-glow bg-cyan-glow/10' : 'border-white/10 bg-ink-800'}`}
                  >
                    <span className="block font-semibold">{v.en}</span>
                    <span className="block text-sm text-tr">{v.tr}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-5">
              {FINAL_QUESTIONS.map((q) => (
                <TextField
                  key={q.id}
                  label={q.title}
                  tr={q.tr}
                  prompt={q.prompt}
                  rows={3}
                  value={project.debate.final[q.id] ?? ''}
                  onChange={(v) => update((p) => ({ ...p, debate: { ...p.debate, final: { ...p.debate.final, [q.id]: v } } }))}
                />
              ))}
            </div>
          </Panel>
          <div className="flex justify-end">
            <Button onClick={onNext}>
              Next: Report · Sonraki: Rapor <Icon name="arrow" className="size-5" />
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
