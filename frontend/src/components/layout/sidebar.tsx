"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Receipt, 
  Clock, 
  Laptop, 
  DollarSign, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Building2,
  GitFork,
  BookOpen,
  Award,
  TrendingUp,
  QrCode,
  ShieldCheck
} from "lucide-react";
import { useState } from "react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Mando Directivo & Talento", href: "/direccion", icon: TrendingUp, badge: "ROI Fausto" },
  { name: "Kiosco & WhatsApp", href: "/kiosco", icon: QrCode, badge: "Autoservicio" },
  { name: "NOM-035 STPS", href: "/nom035", icon: ShieldCheck, badge: "Inspección" },
  { name: "Organigrama", href: "/organigrama", icon: GitFork },
  { name: "Empleados", href: "/empleados", icon: Users, badge: "1,248" },
  { name: "Capacitación & STPS", href: "/capacitacion", icon: BookOpen },
  { name: "Tabuladores ISO 9001", href: "/tabuladores", icon: Award },
  { name: "Nómina", href: "/nomina", icon: Receipt },
  { name: "Asistencia", href: "/asistencia", icon: Clock },
  { name: "Equipos IT", href: "/it", icon: Laptop },
  { name: "Finanzas", href: "/finanzas", icon: DollarSign },
  { name: "Configuración", href: "/configuracion", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside 
      className={`fixed top-0 left-0 z-40 h-screen transition-all duration-200 border-r rh-surface flex flex-col justify-between ${
        collapsed ? "w-20" : "w-72"
      }`}
    >
      <div>
        {/* Logo Oficial HERA APPAREL / Header */}
        <div className="h-20 flex items-center justify-between px-5 border-b border-[var(--border)]">
          <div className="flex items-center gap-3">
            <img 
              src="/logo-hera-clean.png" 
              alt="Hera Apparel Logo" 
              className="w-10 h-10 object-contain rounded-lg bg-white p-0.5 border border-slate-200 shadow-sm shrink-0" 
            />
            {!collapsed && (
              <div className="flex flex-col overflow-hidden">
                <span className="font-extrabold text-base tracking-tight leading-none text-[#002B49] dark:text-white truncate">
                  HERA APPAREL
                </span>
                <span className="text-[11px] text-[var(--text-secondary)] font-mono mt-1">
                  RH Hera Enterprise
                </span>
              </div>
            )}
          </div>

          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] p-1.5 rounded-lg hover:bg-[var(--bg-hover)] transition-colors"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {/* Workspace Selector Badge */}
        {!collapsed && (
          <div className="mx-4 my-4 p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-hover)] flex items-center justify-between">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <Building2 size={16} className="text-[#002B49] dark:text-navy-300 shrink-0" />
              <span className="text-xs font-bold truncate text-[var(--text-primary)]">Planta Tepeji del Río</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 animate-pulse"></span>
          </div>
        )}

        {/* Navigation */}
        <nav className="px-4 space-y-1 mt-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  isActive
                    ? "bg-[#002B49] text-white shadow-md"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                }`}
                title={collapsed ? item.name : undefined}
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} className={isActive ? "text-white" : "text-[var(--text-secondary)]"} />
                  {!collapsed && <span className={isActive ? "text-white" : ""}>{item.name}</span>}
                </div>
                {!collapsed && item.badge && (
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border font-semibold ${
                    isActive 
                      ? "bg-[#001D32] text-white border-navy-700" 
                      : "bg-[var(--bg-hover)] border-[var(--border)] text-[var(--text-secondary)]"
                  }`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User / Footer Info */}
      <div className="p-4 border-t border-[var(--border)]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#002B49] text-white font-bold flex items-center justify-center text-xs shadow-md">
            SB
          </div>
          {!collapsed && (
            <div className="flex flex-col truncate">
              <span className="text-xs font-bold truncate text-[var(--text-primary)]">Sandra Sánchez B.</span>
              <span className="text-[11px] text-[var(--text-secondary)] truncate">Gerencia de RH</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
