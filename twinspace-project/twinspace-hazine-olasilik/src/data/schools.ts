export interface School {
  id: number
  name: string
  nameEn: string
  color: string
  groups: number[]
}

export interface GroupSession {
  grupId: number
  schoolId: number
  schoolName: string
  round: number // 0..5
  score: number
  firstTryWins: number
  finished: boolean
  verifyCode: string | null
  scratchLink: string | null
  pythonResult: string | null
  quizAnswers: Record<string, string> | null
}

export const SCHOOLS: School[] = [
  {
    id: 1,
    name: "Okul 1",
    nameEn: "School 1",
    color: "border-indigo-200 bg-indigo-50/40 text-indigo-900",
    groups: [1, 2, 3],
  },
  {
    id: 2,
    name: "Okul 2",
    nameEn: "School 2",
    color: "border-sky-200 bg-sky-50/40 text-sky-900",
    groups: [4, 5, 6],
  },
  {
    id: 3,
    name: "Okul 3",
    nameEn: "School 3",
    color: "border-emerald-200 bg-emerald-50/40 text-emerald-900",
    groups: [7, 8, 9],
  },
  {
    id: 4,
    name: "Okul 4",
    nameEn: "School 4",
    color: "border-amber-200 bg-amber-50/40 text-amber-900",
    groups: [10, 11, 12],
  },
  {
    id: 5,
    name: "Okul 5",
    nameEn: "School 5",
    color: "border-rose-200 bg-rose-50/40 text-rose-900",
    groups: [13, 14],
  },
]

export const SCHOOL_PASSWORDS: Record<number, string> = {
  1: "okul1",
  2: "okul2",
  3: "okul3",
  4: "okul4",
  5: "okul5",
}

export const TEACHER_PASSWORD = "ogretmen2026"

export function getSchoolByGroup(grupId: number): School | undefined {
  return SCHOOLS.find((s) => s.groups.includes(grupId))
}

export function getAllGroups(): { grupId: number; schoolId: number; schoolName: string; color: string }[] {
  return SCHOOLS.flatMap((s) =>
    s.groups.map((g) => ({ grupId: g, schoolId: s.id, schoolName: s.name, color: s.color }))
  )
}
