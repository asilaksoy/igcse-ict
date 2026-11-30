/**
 * Builds the group project report as a PDF entirely in the browser (jsPDF).
 * Liberation Sans (SIL OFL 1.1) is embedded so Turkish letters (ğ ş ı İ ç ö ü) print correctly.
 */
import regularUrl from './fonts/LiberationSans-Regular.ttf?url'
import boldUrl from './fonts/LiberationSans-Bold.ttf?url'
import { DEBATE_QUESTION, DEVICE_FIELDS, FINAL_QUESTIONS, HOME_QUESTIONS, ROOMS, VERDICTS, deviceType, roomById, topicById } from './data'
import { debateStatus, homeStatus, studentFor, type Project, type Side } from './store'
import { planMarkers } from './SmartHome'

type RGB = [number, number, number]
const NAVY: RGB = [20, 33, 61]
const BLUE: RGB = [31, 111, 209]
const AMBER: RGB = [154, 88, 0]
const TEXT: RGB = [38, 48, 68]
const MUTED: RGB = [110, 120, 140]
const LINE: RGB = [220, 215, 204]
const PAPER: RGB = [247, 245, 239]
const FOR_C: RGB = [21, 128, 61]
const AGAINST_C: RGB = [185, 28, 28]

const A4 = { w: 210, h: 297 }
const M = 18
const CW = A4.w - 2 * M
const BOTTOM = A4.h - 20

/** Keep only characters the embedded font contains (emoji etc. would print as boxes). */
const ALLOWED = /[^\n -~ -ſ–—‘-„•…€←-↓]/g
const clean = (s: string) => (s ?? '').replace(/\r/g, '').replace(ALLOWED, '').trim()

async function toBase64(url: string) {
  const buf = await (await fetch(url)).arrayBuffer()
  const bytes = new Uint8Array(buf)
  let bin = ''
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(bin)
}

const hex = (h: string): RGB => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]

export function reportFileName(p: Project) {
  const g = p.group
  const base = g?.groupName || [g?.s1, g?.s2].filter(Boolean).join('-') || 'group'
  const ascii = `${base}_${g?.className ?? ''}`
    .replace(/[çÇ]/g, 'c').replace(/[ğĞ]/g, 'g').replace(/[ıİ]/g, 'i').replace(/[öÖ]/g, 'o').replace(/[şŞ]/g, 's').replace(/[üÜ]/g, 'u')
    .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  return `Unit5-Project_${ascii || 'group'}.pdf`
}

export async function buildReport(p: Project): Promise<{ save: () => void; blob: () => Blob }> {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true })
  const [reg, bold] = await Promise.all([toBase64(regularUrl), toBase64(boldUrl)])
  doc.addFileToVFS('LiberationSans-Regular.ttf', reg)
  doc.addFont('LiberationSans-Regular.ttf', 'LS', 'normal')
  doc.addFileToVFS('LiberationSans-Bold.ttf', bold)
  doc.addFont('LiberationSans-Bold.ttf', 'LS', 'bold')
  doc.setFont('LS', 'normal')

  const g = p.group!
  const hs = homeStatus(p)
  const ds = debateStatus(p)
  const complete = hs.done && ds.done
  const today = new Date().toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' })
  let y = M

  /* ---------- low-level helpers ---------- */
  const color = (c: RGB) => doc.setTextColor(c[0], c[1], c[2])
  const font = (size: number, weight: 'normal' | 'bold' = 'normal') => {
    doc.setFont('LS', weight)
    doc.setFontSize(size)
  }
  const lineH = (size: number) => size * 0.3528 * 1.35
  const newPage = () => {
    doc.addPage()
    y = M + 8
  }
  const ensure = (h: number) => {
    if (y + h > BOTTOM) newPage()
  }
  /** Wrapped text; breaks across pages line by line. */
  const text = (s: string, x: number, width: number, size = 10.5, weight: 'normal' | 'bold' = 'normal', c: RGB = TEXT) => {
    font(size, weight)
    color(c)
    const content = clean(s)
    const lines: string[] = doc.splitTextToSize(content || '—', width)
    if (!content) color(MUTED)
    for (const line of lines) {
      ensure(lineH(size))
      doc.text(line, x, y + lineH(size) * 0.75)
      y += lineH(size)
    }
  }
  const gap = (mm: number) => (y += mm)
  const rule = (c: RGB = LINE) => {
    doc.setDrawColor(c[0], c[1], c[2])
    doc.setLineWidth(0.3)
    doc.line(M, y, A4.w - M, y)
  }
  const section = (n: string, en: string, tr: string) => {
    ensure(24)
    gap(4)
    doc.setFillColor(BLUE[0], BLUE[1], BLUE[2])
    doc.rect(M, y, 1.6, 11, 'F')
    font(16, 'bold')
    color(NAVY)
    doc.text(`${n}  ${en}`, M + 5, y + 5.5)
    font(10.5)
    color(AMBER)
    doc.text(tr, M + 5, y + 10.5)
    y += 16
  }
  const subhead = (s: string, c: RGB = NAVY, size = 12.5) => {
    ensure(14)
    gap(2)
    text(s, M, CW, size, 'bold', c)
    gap(1.5)
  }
  /** Label in a left column (wrapped), value on the right; returns nothing, moves y. */
  const rowHeight = (label: string, value: string, labelW = 40) => {
    font(9, 'bold')
    const l: string[] = doc.splitTextToSize(clean(label).toUpperCase(), labelW - 3)
    font(10.5)
    const v: string[] = doc.splitTextToSize(clean(value) || '—', CW - labelW)
    return Math.max(l.length * lineH(9), v.length * lineH(10.5)) + 2
  }
  const row = (label: string, value: string, labelW = 40) => {
    font(9, 'bold')
    const labelLines: string[] = doc.splitTextToSize(clean(label).toUpperCase(), labelW - 3)
    font(10.5)
    const valueLines: string[] = doc.splitTextToSize(clean(value) || '—', CW - labelW)
    ensure(Math.min(Math.max(labelLines.length * lineH(9), valueLines.length * lineH(10.5)), 3 * lineH(10.5)) + 2)
    const top = y
    font(9, 'bold')
    color(BLUE)
    labelLines.forEach((t, i) => doc.text(t, M, top + lineH(9) * (i + 0.85)))
    const labelBottom = top + labelLines.length * lineH(9)
    y = top
    text(value, M + labelW, CW - labelW, 10.5)
    if (y < labelBottom) y = labelBottom
    gap(2)
  }
  /** Keep a block on one page when it fits on a page. */
  const keep = (h: number) => {
    if (h < BOTTOM - M - 8) ensure(h)
  }

  /* ---------- cover ---------- */
  doc.setFillColor(NAVY[0], NAVY[1], NAVY[2])
  doc.rect(0, 0, A4.w, 78, 'F')
  font(9.5, 'bold')
  doc.setTextColor(108, 184, 247)
  doc.text('CAMBRIDGE IGCSE ICT (0417) · UNIT 5', M, 24)
  font(28, 'bold')
  doc.setTextColor(242, 245, 250)
  doc.text('Group Project Report', M, 40)
  font(13)
  doc.setTextColor(245, 184, 61)
  doc.text('The effects of using IT · Bilişim teknolojilerini kullanmanın etkileri', M, 50)
  font(11)
  doc.setTextColor(201, 214, 234)
  doc.text('Smart Home Designer (2035)  ·  Autonomous Vehicles Debate', M, 62)
  if (!complete) {
    doc.setFillColor(245, 184, 61)
    doc.roundedRect(A4.w - M - 32, 16, 32, 10, 2, 2, 'F')
    font(10, 'bold')
    color(NAVY)
    doc.text('DRAFT · TASLAK', A4.w - M - 16, 22.5, { align: 'center' })
  }

  y = 92
  font(13, 'bold')
  color(NAVY)
  doc.text('Group details · Grup bilgileri', M, y)
  y += 6
  const info: [string, string][] = [
    ['Group name · Grup adı', g.groupName || '—'],
    ['Student 1 · Öğrenci 1', g.s1],
    ['Student 2 · Öğrenci 2', g.s2],
    ['Class · Sınıf', g.className],
    ['Debate roles · Roller', `FOR: ${studentFor(p, 'for')}   ·   AGAINST: ${studentFor(p, 'against')}`],
    ['Date · Tarih', today],
  ]
  info.forEach(([k, v], i) => {
    if (i % 2 === 0) {
      doc.setFillColor(PAPER[0], PAPER[1], PAPER[2])
      doc.rect(M, y, CW, 10, 'F')
    }
    font(10, 'bold')
    color(MUTED)
    doc.text(k, M + 3, y + 6.5)
    font(11)
    color(TEXT)
    doc.text(clean(v), M + 58, y + 6.5)
    y += 10
  })

  y += 12
  font(13, 'bold')
  color(NAVY)
  doc.text('Contents · İçindekiler', M, y)
  y += 4
  const contents = [
    ['1', 'Smart Home Design (2035)', 'Akıllı ev tasarımı'],
    ['2', 'Device Analysis', 'Cihaz analizi'],
    ['3', 'Evaluation of the Design', 'Tasarımın değerlendirilmesi'],
    ['4', 'Debate Arguments', 'Münazara argümanları'],
    ['5', 'Responses to the Other Side', 'Karşı argümanlar'],
    ['6', 'Final Evaluation', 'Ortak değerlendirme'],
  ]
  contents.forEach(([n, en, tr]) => {
    y += 8
    font(11, 'bold')
    color(BLUE)
    doc.text(n, M + 2, y)
    color(TEXT)
    doc.text(en, M + 10, y)
    font(10)
    color(AMBER)
    doc.text(tr, M + 85, y)
  })

  y = 250
  rule()
  y += 6
  font(9)
  color(MUTED)
  const note = doc.splitTextToSize(
    `Prepared by the students with ICT Interactive (ict-interactive.vercel.app). This PDF was created on the students’ own device. Status: ${complete ? 'complete' : 'draft – some parts are not finished yet'}.`,
    CW,
  )
  doc.text(note, M, y)

  /* ---------- 1. smart home design ---------- */
  newPage()
  section('1', 'Smart Home Design (2035)', 'Akıllı ev tasarımı')
  text(`Devices placed: ${p.home.devices.length}   ·   Different device types: ${hs.types}`, M, CW, 10.5, 'normal', MUTED)
  gap(3)
  // floor plan (1000 × 640 plan space → content width)
  const s = CW / 1000
  const planH = 640 * s
  ensure(planH + 4)
  const ox = M
  const oy = y
  doc.setFillColor(PAPER[0], PAPER[1], PAPER[2])
  doc.roundedRect(ox, oy, CW, planH, 3, 3, 'F')
  doc.setDrawColor(NAVY[0], NAVY[1], NAVY[2])
  doc.setLineWidth(1.2)
  doc.rect(ox + 30 * s, oy + 30 * s, 740 * s, 580 * s)
  ROOMS.forEach((r) => {
    doc.setLineWidth(0.4)
    doc.setDrawColor(150, 160, 180)
    if (r.outdoor) doc.setFillColor(226, 242, 232)
    else doc.setFillColor(236, 242, 250)
    doc.rect(ox + (r.x + 4) * s, oy + (r.y + 4) * s, (r.w - 8) * s, (r.h - 8) * s, 'FD')
    font(8.5, 'bold')
    color(NAVY)
    doc.text(r.name.en, ox + (r.x + 16) * s, oy + (r.y + 32) * s)
    font(7.5)
    color(AMBER)
    doc.text(r.name.tr, ox + (r.x + 16) * s, oy + (r.y + 56) * s)
  })
  planMarkers(p.home.devices).forEach(({ d, n, x, y: my }) => {
    const c = hex(deviceType(d.type).color)
    doc.setFillColor(c[0], c[1], c[2])
    doc.setDrawColor(NAVY[0], NAVY[1], NAVY[2])
    doc.setLineWidth(0.5)
    doc.circle(ox + x * s, oy + my * s, 4.2, 'FD')
    font(9, 'bold')
    color(NAVY)
    doc.text(String(n), ox + x * s, oy + my * s + 1.2, { align: 'center' })
  })
  y = oy + planH + 6

  // legend table
  const cols = [10, 78, CW - 88]
  ensure(10)
  doc.setFillColor(NAVY[0], NAVY[1], NAVY[2])
  doc.rect(M, y, CW, 8, 'F')
  font(9.5, 'bold')
  doc.setTextColor(247, 245, 239)
  doc.text('No', M + 2, y + 5.5)
  doc.text('Device · Cihaz', M + cols[0] + 2, y + 5.5)
  doc.text('Location · Konum', M + cols[0] + cols[1] + 2, y + 5.5)
  y += 8
  p.home.devices.forEach((d, i) => {
    ensure(8)
    if (i % 2 === 1) {
      doc.setFillColor(PAPER[0], PAPER[1], PAPER[2])
      doc.rect(M, y, CW, 8, 'F')
    }
    const c = hex(deviceType(d.type).color)
    doc.setFillColor(c[0], c[1], c[2])
    doc.circle(M + 5, y + 4, 2.6, 'F')
    font(8.5, 'bold')
    color(NAVY)
    doc.text(String(i + 1), M + 5, y + 5.1, { align: 'center' })
    font(10)
    color(TEXT)
    doc.text(clean(d.name) || deviceType(d.type).name, M + cols[0] + 2, y + 5.5)
    const r = roomById(d.room)
    doc.text(`${r.name.en} · ${r.name.tr}`, M + cols[0] + cols[1] + 2, y + 5.5)
    y += 8
  })
  if (p.home.devices.length === 0) text('No devices placed yet.', M, CW, 10.5, 'normal', MUTED)

  /* ---------- 2. device analysis ---------- */
  newPage()
  section('2', 'Device Analysis', 'Cihaz analizi')
  p.home.devices.forEach((d, i) => {
    keep(12 + rowHeight('Location', 'x') + DEVICE_FIELDS.reduce((h, f) => h + rowHeight(f.label, d[f.key]), 0))
    const t = deviceType(d.type)
    const c = hex(t.color)
    doc.setFillColor(c[0], c[1], c[2])
    doc.circle(M + 3.5, y + 3.5, 3.5, 'F')
    font(9.5, 'bold')
    color(NAVY)
    doc.text(String(i + 1), M + 3.5, y + 4.8, { align: 'center' })
    font(12.5, 'bold')
    doc.text(clean(d.name) || t.name, M + 10, y + 5)
    y += 8
    const r = roomById(d.room)
    row('Location · Konum', `${r.name.en} (${r.name.tr})`)
    DEVICE_FIELDS.forEach((f) => row(`${f.label}`, d[f.key]))
    gap(1)
    rule()
    gap(4)
  })
  if (p.home.devices.length === 0) text('No devices placed yet.', M, CW, 10.5, 'normal', MUTED)

  /* ---------- 3. evaluation questions ---------- */
  section('3', 'Evaluation of the Design', 'Tasarımın değerlendirilmesi')
  HOME_QUESTIONS.forEach((q, i) => {
    subhead(`${i + 1}. ${q.title} · ${q.tr}`, NAVY, 11.5)
    text(q.prompt.en, M, CW, 9.5, 'normal', MUTED)
    gap(1.5)
    text(p.home.answers[q.id] ?? '', M, CW, 10.5)
    gap(3)
  })

  /* ---------- 4. debate arguments ---------- */
  newPage()
  section('4', 'Debate Arguments', 'Münazara argümanları')
  ensure(20)
  doc.setFillColor(PAPER[0], PAPER[1], PAPER[2])
  doc.roundedRect(M, y, CW, 17, 2, 2, 'F')
  font(12.5, 'bold')
  color(NAVY)
  doc.text(DEBATE_QUESTION.en, M + 4, y + 7)
  font(10)
  color(AMBER)
  doc.text(DEBATE_QUESTION.tr, M + 4, y + 13)
  y += 22

  const sideBlock = (side: Side) => {
    const c = side === 'for' ? FOR_C : AGAINST_C
    subhead(`${side === 'for' ? 'FOR · LEHTE' : 'AGAINST · ALEYHTE'}  –  ${studentFor(p, side)}`, c, 13.5)
    const list = p.debate.args[side]
    if (list.length === 0) text('No arguments yet.', M, CW, 10.5, 'normal', MUTED)
    list.forEach((a, i) => {
      const t = topicById(a.topic)
      keep(14 + rowHeight('Claim · İddia', a.claim) + rowHeight('Explanation · Açıklama', a.explanation) + rowHeight('Example · Örnek', a.example))
      subhead(`Argument ${i + 1} – ${t.name} (${t.tr})`, NAVY, 11.5)
      row('Claim · İddia', a.claim)
      row('Explanation · Açıklama', a.explanation)
      row('Example · Örnek', a.example)
      gap(2)
    })
    gap(3)
  }
  sideBlock('for')
  sideBlock('against')

  /* ---------- 5. responses ---------- */
  section('5', 'Responses to the Other Side', 'Karşı argümanlara cevaplar')
  ;(['for', 'against'] as Side[]).forEach((side) => {
    const opp: Side = side === 'for' ? 'against' : 'for'
    const c = side === 'for' ? FOR_C : AGAINST_C
    subhead(`${studentFor(p, side)} (${side === 'for' ? 'FOR' : 'AGAINST'}) responds to the ${opp === 'for' ? 'FOR' : 'AGAINST'} side`, c, 12)
    const answered = p.debate.args[opp].map((a, i) => ({ a, i })).filter(({ a }) => clean(p.debate.responses[a.id] ?? ''))
    if (answered.length === 0) text('No responses yet.', M, CW, 10.5, 'normal', MUTED)
    answered.forEach(({ a, i }) => {
      ensure(18)
      text(`To argument ${i + 1} – ${topicById(a.topic).name}: “${clean(a.claim)}”`, M, CW, 10, 'bold', MUTED)
      gap(1)
      text(p.debate.responses[a.id], M + 4, CW - 4, 10.5)
      gap(3)
    })
    gap(2)
  })

  /* ---------- 6. final evaluation ---------- */
  section('6', 'Final Evaluation', 'Ortak değerlendirme')
  const v = VERDICTS.find((x) => x.id === p.debate.verdict)
  ensure(14)
  doc.setFillColor(NAVY[0], NAVY[1], NAVY[2])
  doc.roundedRect(M, y, CW, 12, 2, 2, 'F')
  font(11.5, 'bold')
  doc.setTextColor(242, 245, 250)
  doc.text(`Our answer: ${v ? `${v.en} · ${v.tr}` : '—'}`, M + 4, y + 7.8)
  y += 17
  FINAL_QUESTIONS.forEach((q) => {
    subhead(`${q.title} · ${q.tr}`, NAVY, 11.5)
    text(p.debate.final[q.id] ?? '', M, CW, 10.5)
    gap(3)
  })

  /* ---------- running header + footer on every page ---------- */
  const pages = doc.getNumberOfPages()
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i)
    font(8.5)
    color(MUTED)
    if (i > 1) {
      doc.text(clean(`Unit 5 Group Project · ${g.groupName ? g.groupName + ' · ' : ''}${g.s1} & ${g.s2} · ${g.className}`), M, 12)
      doc.setDrawColor(LINE[0], LINE[1], LINE[2])
      doc.setLineWidth(0.3)
      doc.line(M, 14, A4.w - M, 14)
    }
    doc.text('ICT Interactive · Cambridge IGCSE ICT 0417', M, A4.h - 10)
    doc.text(`${i} / ${pages}`, A4.w - M, A4.h - 10, { align: 'right' })
    if (!complete && i > 1) {
      color(AMBER)
      doc.text('DRAFT · TASLAK', A4.w / 2, A4.h - 10, { align: 'center' })
    }
  }

  doc.setProperties({ title: 'Unit 5 Group Project Report', subject: 'Cambridge IGCSE ICT 0417 – The effects of using IT', author: clean(`${g.s1}, ${g.s2}`), creator: 'ICT Interactive' })
  const name = reportFileName(p)
  return { save: () => doc.save(name), blob: () => doc.output('blob') }
}
