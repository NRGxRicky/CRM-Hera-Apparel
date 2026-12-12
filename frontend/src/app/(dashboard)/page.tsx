"use client";

import { useEffect, useState } from "react";
import { 
  Users, 
  DollarSign, 
  Clock, 
  Building2, 
  ArrowUpRight, 
  CheckCircle2, 
  FileText, 
  UserPlus
} from "lucide-react";
import Link from "next/link";

function AnimatedNumber({ value, decimals = 0, prefix = "", suffix = "", duration = 900 }: {
  value: number; decimals?: number; prefix?: string; suffix?: string; duration?: number;
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setCurrent(value * (1 - Math.pow(1 - t, 3))); // ease-out cubic
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  const formatted = current.toLocaleString("es-MX", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return <span className="tabular-nums font-mono">{prefix}{formatted}{suffix}</span>;
}

export default function DashboardPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto py-2">
      {/* Header Title */}
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Dashboard General</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Resumen operativo de Recursos Humanos • Planta Textilera México
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link 
            href="/empleados"
            className="flex items-center gap-2 bg-[#002B49] hover:bg-[#003456] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm"
          >
            <UserPlus size={16} />
            <span>Nuevo Empleado</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid - Large Legible Scale */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {/* Card 1 */}
        <div className="rh-card p-6">
          <div className="flex items-center justify-between text-[var(--text-secondary)] mb-3">
            <span className="text-sm font-semibold">Plantilla Total</span>
            <Users size={18} className="text-[#002B49] dark:text-navy-300" />
          </div>
          <div className="text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
            <AnimatedNumber value={1248} />
          </div>
          <div className="flex items-center gap-1.5 mt-3 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <ArrowUpRight size={14} />
            <span>+12 este mes (Planta 1)</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="rh-card p-6">
          <div className="flex items-center justify-between text-[var(--text-secondary)] mb-3">
            <span className="text-sm font-semibold">Nómina Quincenal</span>
            <DollarSign size={18} className="text-emerald-500" />
          </div>
          <div className="text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
            <AnimatedNumber value={4.2} decimals={1} prefix="$" suffix="M " />
            <span className="text-sm font-normal text-[var(--text-secondary)]">MXN</span>
          </div>
          <div className="flex items-center gap-1.5 mt-3 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 size={14} />
            <span>ISR e IMSS calculados 100%</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="rh-card p-6">
          <div className="flex items-center justify-between text-[var(--text-secondary)] mb-3">
            <span className="text-sm font-semibold">Asistencia Promedio</span>
            <Clock size={18} className="text-sky-500" />
          </div>
          <div className="text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
            <AnimatedNumber value={96.8} decimals={1} suffix="%" />
          </div>
          <div className="flex items-center gap-1.5 mt-3 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <ArrowUpRight size={14} />
            <span>+0.5% vs semana anterior</span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="rh-card p-6">
          <div className="flex items-center justify-between text-[var(--text-secondary)] mb-3">
            <span className="text-sm font-semibold">Dynamics AX Sync</span>
            <Building2 size={18} className="text-amber-500" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 tracking-tight">Al día</div>
          <div className="flex items-center gap-1.5 mt-3 text-xs text-[var(--text-secondary)] font-mono">
            <span>Última sinc: Hoy 06:00 AM</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Department Breakdown (2 cols) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Department Card */}
          <div className="rh-card p-6">
            <div className="flex items-center justify-between mb-5 border-b border-[var(--border)] pb-4">
              <div>
                <h2 className="text-lg font-bold text-[var(--text-primary)]">Distribución por Departamento</h2>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">Personal activo registrado en planta y corporativo</p>
              </div>
              <span className="text-xs font-mono font-semibold text-[var(--text-secondary)] bg-[var(--bg-hover)] px-3 py-1 rounded-full border border-[var(--border)]">
                4 Departamentos
              </span>
            </div>

            <div className="space-y-4">
              {[
                { name: "Planta Tejido y Teñido", count: 680, pct: "54%", color: "bg-[#002B49]" },
                { name: "Corte y Confección", count: 320, pct: "26%", color: "bg-navy-600" },
                { name: "Mantenimiento y Logística", count: 148, pct: "12%", color: "bg-sky-600" },
                { name: "Administración y Calidad", count: 100, pct: "8%", color: "bg-emerald-600" },
              ].map((dept) => (
                <div key={dept.name} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-[var(--text-primary)]">{dept.name}</span>
                    <span className="text-[var(--text-secondary)] font-mono font-medium">{dept.count} empleados ({dept.pct})</span>
                  </div>
                  <div className="w-full h-2.5 bg-[var(--bg-hover)] rounded-full overflow-hidden">
                    <div className={`h-full ${dept.color}`} style={{ width: dept.pct }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Table: Recent Employees */}
          <div className="rh-card p-6">
            <div className="flex items-center justify-between mb-5 border-b border-[var(--border)] pb-4">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">Últimas Altas Registradas</h2>
              <Link href="/empleados" className="text-sm font-semibold text-[#002B49] dark:text-navy-300 hover:underline">Ver todos →</Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[var(--text-secondary)]">
                    <th className="pb-3 font-semibold">Empleado</th>
                    <th className="pb-3 font-semibold">Puesto</th>
                    <th className="pb-3 font-semibold">Depto</th>
                    <th className="pb-3 font-semibold">RFC</th>
                    <th className="pb-3 font-semibold text-right">Estatus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {[
                    { name: "Carlos Mendoza Silva", puesto: "Operador de Teñido", depto: "Planta Tejido", rfc: "MESC920412H89", status: "Activo" },
                    { name: "Ana Luisa Gómez", puesto: "Inspector de Calidad", depto: "Administración", rfc: "GOGA881103M21", status: "Activo" },
                    { name: "Roberto Hernández", puesto: "Supervisor de Corte", depto: "Corte", rfc: "HERR900115K44", status: "Activo" },
                    { name: "María Elena Torres", puesto: "Costurera Industrial", depto: "Confección", rfc: "TORM940722P10", status: "Activo" },
                  ].map((emp, i) => (
                    <tr key={i} className="hover:bg-[var(--bg-hover)] transition-colors">
                      <td className="py-3 font-semibold text-[var(--text-primary)]">{emp.name}</td>
                      <td className="py-3 text-[var(--text-secondary)]">{emp.puesto}</td>
                      <td className="py-3 text-[var(--text-secondary)]">{emp.depto}</td>
                      <td className="py-3 font-mono text-xs text-[var(--text-secondary)]">{emp.rfc}</td>
                      <td className="py-3 text-right">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                          {emp.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Actions & Integrations (1 col) */}
        <div className="space-y-8">
          {/* Dynamics AX Status Card */}
          <div className="rh-card p-6 border-l-4 border-l-emerald-500">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-[var(--text-primary)]">Módulo Dynamics AX</span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              La conexión con Microsoft SQL Server de AX está lista para exportar pólizas de nómina y sincronizar catálogos de planta.
            </p>
            <div className="mt-4 pt-4 border-t border-[var(--border)] space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Modo de lectura:</span>
                <span className="font-mono font-semibold text-[var(--text-primary)]">Views / SQL</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Pólizas contables:</span>
                <span className="font-mono font-semibold text-[var(--text-primary)]">Staging AX</span>
              </div>
            </div>
          </div>

          {/* Quick Access */}
          <div className="rh-card p-6">
            <h3 className="text-sm font-bold text-[var(--text-primary)] mb-4">Acciones Rápidas RH</h3>
            <div className="space-y-3">
              <Link href="/nomina" className="flex items-center justify-between p-3.5 rounded-lg bg-[var(--bg-hover)] border border-[var(--border)] hover:border-[#002B49] text-sm font-medium text-[var(--text-primary)] transition-all">
                <div className="flex items-center gap-3">
                  <FileText size={18} className="text-[#002B49] dark:text-navy-300" />
                  <span>Calcular Nómina Quincenal</span>
                </div>
                <span className="text-[var(--text-secondary)]">→</span>
              </Link>

              <Link href="/asistencia" className="flex items-center justify-between p-3.5 rounded-lg bg-[var(--bg-hover)] border border-[var(--border)] hover:border-sky-500 text-sm font-medium text-[var(--text-primary)] transition-all">
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-sky-500" />
                  <span>Revisar Asistencia de Planta</span>
                </div>
                <span className="text-[var(--text-secondary)]">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
