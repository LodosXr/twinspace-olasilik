"use client"

import type { GroupSession } from "@/data/schools"

const SESSION_KEY = "twinspace_hazine_v2_sessions"

export interface StoredSessions {
  [grupId: string]: GroupSession
}

export function getSessions(): StoredSessions {
  if (typeof window === "undefined") return {}
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (!raw) return {}
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

export function saveSessions(sessions: StoredSessions): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessions))
  } catch {
    // ignore quota errors
  }
}

export function getSession(grupId: number): GroupSession | null {
  const sessions = getSessions()
  return sessions[String(grupId)] ?? null
}

export function saveSession(grupId: number, session: Partial<GroupSession>): void {
  const sessions = getSessions()
  const existing = sessions[String(grupId)] ?? {
    grupId,
    schoolId: 0,
    schoolName: "",
    round: 0,
    score: 0,
    firstTryWins: 0,
    finished: false,
    verifyCode: null,
    scratchLink: null,
    pythonResult: null,
    quizAnswers: null,
  }
  sessions[String(grupId)] = { ...existing, ...session }
  saveSessions(sessions)
}

export function resetSession(grupId: number): void {
  const sessions = getSessions()
  delete sessions[String(grupId)]
  saveSessions(sessions)
}
