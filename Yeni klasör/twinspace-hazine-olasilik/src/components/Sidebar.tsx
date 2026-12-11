"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import {
  LayoutDashboard,
  School,
  Users,
  BarChart,
  ShieldCheck,
  FileText,
  Award,
  LogOut,
  Menu,
  ChevronRight,
} from "lucide-react"
import { getStoredAuth, logout } from "@/lib/auth"
import { t, Lang } from "@/data/i18n"
import { getAllGroups } from "@/data/schools"

interface SidebarProps {
  lang: Lang
  setLang: (l: Lang) => void
  auth: any
}

export function Sidebar({ lang, setLang, auth }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const T = t[lang]

  const groups = getAllGroups()
  const isTeacher = auth?.role === "teacher"

  useEffect(() => {
    // Check mobile
    const check = () => setIsCollapsed(window.innerWidth < 768)
    check()
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [])

  const handleLogout = () => {
    logout()
    router.push("/giris")
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/")

  const navItems = [
    {
      label: T.dashboard || "Ana Sayfa",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: T.studyRooms || "Stüdyolar",
      href: "/dashboard/study",
      icon: School,
      children: groups.map((g) => ({
        label: `Grup ${g.grupId} (${g.schoolName})`,
        href: `/dashboard/study/${g.grupId}`,
        icon: Users,
      })),
    },
    {
      label: T.finalGallery || "Final Sergisi",
      href: "/dashboard/final",
      icon: BarChart,
    },
    ...(isTeacher
      ? [
          {
            label: T.teacherPanel || "Öğretmen Paneli",
            href: "/dashboard/ogretmen",
            icon: ShieldCheck,
          },
        ]
      : []),
    {
      label: T.certificates || "Sertifikalar",
      href: "/dashboard/sertifikalar",
      icon: Award,
    },
  ]

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-14 h-[calc(100vh-56px)] w-64 bg-card border-r border-border transition-all duration-300 z-30 ${
          isCollapsed || window.innerWidth < 768
            ? "translate-x-[-100%]"
            : ""
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-12 items-center justify-between px-4 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-amber-500 flex items-center justify-center">
                <School className="w-3 h-3 text-white" />
              </div>
              <span className={`font-bold ${isCollapsed ? "hidden" : "block"}`}>
                TwinSpace
              </span>
            </div>
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="rounded-md p-2 text-muted-foreground hover:bg-accent"
              aria-label="Close menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
            {navItems.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label} className="overflow-hidden rounded-lg border border-transparent">
                    <button
                      onClick={() => {}}
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium transition-colors"
                    >
                      <item.icon className="w-4 h-4" />
                      <span className={isCollapsed ? "hidden" : "block"}>
                        {item.label}
                      </span>
                      <ChevronRight
                        className={`w-3 h-3 ml-auto transition-transform ${
                          isCollapsed ? "hidden" : ""
                        }`}
                      />
                    </button>
                    <div className="space-y-0.5">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`flex items-center gap-3 px-4 py-1.5 text-xs rounded-lg transition-colors ${
                            isActive(child.href)
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:bg-accent hover:text-muted-foreground"
                          }`}
                        >
                          <Users className="w-3 h-3" />
                          <span className={isCollapsed ? "hidden" : "block"}>
                            {child.label}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )
              }
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive(item.href)
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-muted-foreground"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span className={isCollapsed ? "hidden" : "block"}>
                    {item.label}
                  </span>
                </Link>
              )
            })}
          </nav>

          <div className="p-3 border-t border-border">
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center overflow-hidden">
                <span className="text-xs font-medium">
                  {auth?.schoolName?.charAt(0) || "?"}
                </span>
              </div>
              <div className={isCollapsed ? "hidden" : "block"} className="min-w-0 flex-1">
                <p className="text-xs font-medium truncate">
                  {auth?.schoolName || "Kullanıcı"}
                </p>
                <p className="text-[10px] text-muted-foreground truncate">
                  {isTeacher ? "Öğretmen" : "Öğrenci"}
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="ml-auto rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-muted-foreground"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
