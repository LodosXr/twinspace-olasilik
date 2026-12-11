"use client"

import { SCHOOL_PASSWORDS, TEACHER_PASSWORD } from "@/data/schools"

export type UserRole = "student" | "teacher" | null

export interface AuthUser {
  role: UserRole
  schoolId: number | null
  grupId: number | null
  schoolName: string | null
}

export function loginSchool(password: string): AuthUser | null {
  for (const [schoolId, pwd] of Object.entries(SCHOOL_PASSWORDS)) {
    if (pwd === password) {
      return {
        role: "student",
        schoolId: parseInt(schoolId, 10),
        grupId: null,
        schoolName: `Okul ${schoolId}`,
      }
    }
  }
  return null
}

export function loginTeacher(password: string): AuthUser | null {
  if (password === TEACHER_PASSWORD) {
    return { role: "teacher", schoolId: null, grupId: null, schoolName: "Öğretmen" }
  }
  return null
}

export function logout(): void {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem("twinspace_hazine_auth")
  }
}

export function getStoredAuth(): AuthUser | null {
  if (typeof window === "undefined") return null
  try {
    const raw = sessionStorage.getItem("twinspace_hazine_auth")
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function setStoredAuth(user: AuthUser): void {
  if (typeof window === "undefined") return
  sessionStorage.setItem("twinspace_hazine_auth", JSON.stringify(user))
}
