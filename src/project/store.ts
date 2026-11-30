import { useCallback, useEffect, useState } from 'react'
import { DEVICES, FINAL_QUESTIONS, HOME_QUESTIONS, MIN_ARGUMENTS, MIN_DEVICES, MIN_RESPONSES, MIN_TEXT, type DeviceId, type RoomId, type TopicId } from './data'

/**
 * Unit 5 group project. Everything is stored ONLY in this browser (localStorage):
 * nothing is sent to a server. Students can clear it on shared tablets.
 */
const KEY = 'ict-unit5-project-v1'

export interface Group {
  s1: string
  s2: string
  className: string
  groupName: string
}

export interface PlacedDevice {
  uid: string
  type: DeviceId
  name: string
  room: RoomId
  input: string
  processing: string
  output: string
  advantages: string
  disadvantages: string
}

export interface Argument {
  id: string
  topic: TopicId
  claim: string
  explanation: string
  example: string
}

export type Side = 'for' | 'against'

export interface Project {
  v: 1
  group: Group | null
  home: { devices: PlacedDevice[]; answers: Record<string, string> }
  debate: {
    /** which student argues FOR (the other argues AGAINST) */
    forStudent: 1 | 2
    args: Record<Side, Argument[]>
    /** response to an opponent's argument, keyed by that argument's id */
    responses: Record<string, string>
    verdict: '' | 'safer' | 'notSafer' | 'depends'
    final: Record<string, string>
  }
  updatedAt: string
}

const empty = (): Project => ({
  v: 1,
  group: null,
  home: { devices: [], answers: {} },
  debate: { forStudent: 1, args: { for: [], against: [] }, responses: {}, verdict: '', final: {} },
  updatedAt: new Date().toISOString(),
})

function load(): Project {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty()
    const p = JSON.parse(raw) as Project
    return p && p.v === 1 ? { ...empty(), ...p } : empty()
  } catch {
    return empty()
  }
}

let state: Project = load()
const listeners = new Set<() => void>()
function commit(next: Project) {
  state = { ...next, updatedAt: new Date().toISOString() }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* storage full or unavailable: work continues in memory */
  }
  listeners.forEach((l) => l())
}

export const uid = () => Math.random().toString(36).slice(2, 10)

export function useProject() {
  const [, force] = useState(0)
  useEffect(() => {
    const l = () => force((n) => n + 1)
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  }, [])
  const update = useCallback((fn: (p: Project) => Project) => commit(fn(state)), [])
  const reset = useCallback(() => commit(empty()), [])
  return { project: state, update, reset }
}

/* ---------------- completion rules ---------------- */

export const filled = (s: string | undefined) => (s ?? '').trim().length >= MIN_TEXT

export const deviceComplete = (d: PlacedDevice) => d.name.trim().length > 0 && filled(d.input) && filled(d.processing) && filled(d.output) && filled(d.advantages) && filled(d.disadvantages)

export const argumentComplete = (a: Argument) => filled(a.claim) && filled(a.explanation) && filled(a.example)

export function homeStatus(p: Project) {
  const types = new Set(p.home.devices.map((d) => d.type))
  const completeDevices = p.home.devices.filter(deviceComplete).length
  const answered = HOME_QUESTIONS.filter((q) => filled(p.home.answers[q.id])).length
  return {
    types: types.size,
    placed: p.home.devices.length,
    completeDevices,
    answered,
    done: types.size >= MIN_DEVICES && completeDevices === p.home.devices.length && answered === HOME_QUESTIONS.length,
  }
}

export function debateStatus(p: Project) {
  const forOk = p.debate.args.for.filter(argumentComplete).length
  const againstOk = p.debate.args.against.filter(argumentComplete).length
  const respFor = p.debate.args.against.filter((a) => filled(p.debate.responses[a.id])).length // written by the FOR student
  const respAgainst = p.debate.args.for.filter((a) => filled(p.debate.responses[a.id])).length // written by the AGAINST student
  const finalOk = FINAL_QUESTIONS.filter((q) => filled(p.debate.final[q.id])).length
  const argsDone = forOk >= MIN_ARGUMENTS && againstOk >= MIN_ARGUMENTS
  const responsesDone = respFor >= MIN_RESPONSES && respAgainst >= MIN_RESPONSES
  const finalDone = p.debate.verdict !== '' && finalOk === FINAL_QUESTIONS.length
  return { forOk, againstOk, respFor, respAgainst, finalOk, argsDone, responsesDone, finalDone, done: argsDone && responsesDone && finalDone }
}

export const studentFor = (p: Project, side: Side) => {
  const n = side === 'for' ? p.debate.forStudent : p.debate.forStudent === 1 ? 2 : 1
  return n === 1 ? p.group?.s1 ?? 'Student 1' : p.group?.s2 ?? 'Student 2'
}

export const newDevice = (type: DeviceId, room: RoomId): PlacedDevice => ({
  uid: uid(),
  type,
  name: DEVICES.find((d) => d.id === type)!.name,
  room,
  input: '',
  processing: '',
  output: '',
  advantages: '',
  disadvantages: '',
})
