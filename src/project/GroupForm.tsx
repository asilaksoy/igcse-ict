import { useState } from 'react'
import type { Group } from './store'
import { Button } from '../components/ui'
import { Icon } from '../components/Icon'

/** Student group details – asked once, kept for every activity and the report. */
export function GroupForm({ initial, onSave, onCancel }: { initial: Group | null; onSave: (g: Group) => void; onCancel?: () => void }) {
  const [g, setG] = useState<Group>(initial ?? { s1: '', s2: '', className: '', groupName: '' })
  const valid = g.s1.trim().length >= 3 && g.s2.trim().length >= 3 && g.className.trim().length >= 1
  const field = (key: keyof Group, label: string, tr: string, required: boolean, placeholder: string) => (
    <label className="block">
      <span className="mb-1 block font-semibold">
        {label} <span className="font-normal text-tr">· {tr}</span> {!required && <span className="text-sm font-normal text-ink-400">(optional · isteğe bağlı)</span>}
      </span>
      <input
        value={g[key]}
        onChange={(e) => setG({ ...g, [key]: e.target.value })}
        placeholder={placeholder}
        autoComplete="off"
        className="w-full rounded-xl border border-white/10 bg-ink-950 p-3 text-lg placeholder:text-ink-400 focus:border-cyan-glow focus:outline-none"
      />
    </label>
  )

  return (
    <div className="card mx-auto max-w-2xl p-6">
      <h2 className="mb-1 text-2xl font-bold">
        Group details <span className="font-medium text-tr">· Grup bilgileri</span>
      </h2>
      <p className="mb-5 text-ink-300">
        You will work in pairs. These details appear on your report.
        <span className="block text-tr/90">İki kişilik gruplar hâlinde çalışacaksınız. Bu bilgiler raporunuzda yer alacak.</span>
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {field('s1', 'Student 1 – Name Surname', 'Öğrenci 1 – Ad Soyad', true, 'e.g. Ayşe Yılmaz')}
        {field('s2', 'Student 2 – Name Surname', 'Öğrenci 2 – Ad Soyad', true, 'e.g. Mehmet Kaya')}
        {field('className', 'Class', 'Sınıf', true, 'e.g. 10-A')}
        {field('groupName', 'Group name', 'Grup adı', false, 'e.g. Future Builders')}
      </div>
      <p className="mt-4 flex gap-2 text-sm text-ink-400">
        <Icon name="lock" className="mt-0.5 size-4 shrink-0" />
        <span>
          Saved only in this browser on this device – nothing is sent anywhere. No account or password.
          <span className="block">Yalnızca bu cihazdaki tarayıcıda saklanır – hiçbir yere gönderilmez. Hesap veya parola yok.</span>
        </span>
      </p>
      <div className="mt-5 flex flex-wrap justify-end gap-3">
        {onCancel && (
          <Button variant="soft" onClick={onCancel}>
            Cancel · Vazgeç
          </Button>
        )}
        <Button disabled={!valid} onClick={() => onSave({ s1: g.s1.trim(), s2: g.s2.trim(), className: g.className.trim(), groupName: g.groupName.trim() })}>
          Save and start · Kaydet ve başla <Icon name="arrow" className="size-5" />
        </Button>
      </div>
    </div>
  )
}
