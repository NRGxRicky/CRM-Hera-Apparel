"use client";

import { useState } from "react";
import { DollarSign, ShieldCheck, Award, Building2, TrendingUp, CheckCircle2, FileText } from "lucide-react";

interface TabulatorItem {
  nivel: string;
  puesto: string;
  depto: string;
  salarioMin: number;
  salarioMedio: number;
  salarioMax: number;
  competenciaISO: string;
  statusEquidad: "Alineado ISO" | "Revisión Anual";
}

const tabulatorData: TabulatorItem[] = [
  { nivel: "Nivel 1 - Operativo", puesto: "Costurera Industrial / Auxiliar", depto: "Corte y Confección", salarioMin: 350.00, salarioMedio: 420.00, salarioMax: 480.00, competenciaISO: "Secundaria + 6 meses experiencia en máquinas industriales", statusEquidad: "Alineado ISO" },
  { nivel: "Nivel 2 - Técnico Planta", puesto: "Técnico Químico de Teñido", depto: "Planta Tejido y Teñido", salarioMin: 480.00, salarioMedio: 580.00, salarioMax: 700.00, competenciaISO: "Técnico Químico / Textil + Certificación Manejo Color", statusEquidad: "Alineado ISO" },
  { nivel: "Nivel 3 - Supervisión", puesto: "Supervisor de Corte y Ensamble", depto: "Corte y Confección", salarioMin: 650.00, salarioMedio: 750.00, salarioMax: 900.00, competenciaISO: "Ingeniería Industrial / Lic. + 2 años liderazgo de personal", statusEquidad: "Alineado ISO" },
  { nivel: "Nivel 4 - Mandos Medios", puesto: "Gerente de Planta Tejido & Teñido", depto: "Planta Tejido y Teñido", salarioMin: 1200.00, salarioMedio: 1500.00, salarioMax: 1800.00, competenciaISO: "Ingeniería Textil / Química + 5 años en manufactura textil", statusEquidad: "Alineado ISO" },
];

export default function TabuladoresPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto py-2">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Tabuladores Salariales Anuales & Competencias ISO 9001</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Estructura de sueldos anuales, evaluación de equidad salarial y matriz de competencias ISO 9001 (Cláusula 7.2)
          </p>
        </div>

        <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-500">
          Tabulador Vigente 2026 • Auditoría ISO Aprobada
        </span>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="rh-card p-5 border-l-4 border-l-emerald-500">
          <div className="text-xs text-[var(--text-secondary)] font-semibold">Equidad Salarial Interna</div>
          <div className="text-3xl font-extrabold text-emerald-500 mt-1">98.2%</div>
          <div className="text-xs text-emerald-500 font-semibold mt-1">100% basado en competencias y mérito</div>
        </div>

        <div className="rh-card p-5 border-l-4 border-l-[#002B49]">
          <div className="text-xs text-[var(--text-secondary)] font-semibold">Competencias ISO Validadas</div>
          <div className="text-3xl font-extrabold text-[#002B49] dark:text-navy-300 mt-1">100% Puestos</div>
          <div className="text-xs text-[var(--text-secondary)] mt-1">Cláusula 7.2 Auditoría ISO</div>
        </div>

        <div className="rh-card p-5">
          <div className="text-xs text-[var(--text-secondary)] font-semibold">Rango Promedio Tabulador</div>
          <div className="text-3xl font-extrabold text-[var(--text-primary)] mt-1">$450 - $1,500</div>
          <div className="text-xs text-[var(--text-secondary)] mt-1">Salario Diario en MXN</div>
        </div>

        <div className="rh-card p-5 border-l-4 border-l-amber-500">
          <div className="text-xs text-[var(--text-secondary)] font-semibold">Revisión Tabulador Anual</div>
          <div className="text-3xl font-extrabold text-amber-500 mt-1">Enero 2027</div>
          <div className="text-xs text-[var(--text-secondary)] mt-1">Aumento inflacionario Ley</div>
        </div>
      </div>

      {/* Table Matriz de Tabuladores */}
      <div className="rh-card overflow-hidden">
        <div className="p-4 border-b border-[var(--border)] bg-[var(--bg-hover)] flex justify-between items-center">
          <h3 className="text-base font-bold text-[var(--text-primary)]">Matriz Salarial & Perfil de Competencia ISO por Puesto</h3>
          <span className="text-xs text-[var(--text-secondary)] font-mono">Valores en Salario Diario (SD MXN)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--text-secondary)] bg-[var(--bg-hover)]">
                <th className="p-4 font-semibold">Nivel & Puesto</th>
                <th className="p-4 font-semibold">Departamento</th>
                <th className="p-4 font-semibold">Mínimo</th>
                <th className="p-4 font-semibold">Medio (Objetivo)</th>
                <th className="p-4 font-semibold">Máximo</th>
                <th className="p-4 font-semibold">Perfil Competencia ISO 9001</th>
                <th className="p-4 font-semibold text-right">Auditoría</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {tabulatorData.map((item, idx) => (
                <tr key={idx} className="hover:bg-[var(--bg-hover)] transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-[var(--text-primary)]">{item.puesto}</div>
                    <div className="text-xs font-mono text-[#002B49] dark:text-navy-300">{item.nivel}</div>
                  </td>
                  <td className="p-4 text-[var(--text-secondary)]">{item.depto}</td>
                  <td className="p-4 font-mono font-bold text-[var(--text-primary)]">${item.salarioMin.toFixed(2)}</td>
                  <td className="p-4 font-mono font-extrabold text-emerald-500">${item.salarioMedio.toFixed(2)}</td>
                  <td className="p-4 font-mono font-bold text-[var(--text-primary)]">${item.salarioMax.toFixed(2)}</td>
                  <td className="p-4 text-xs text-[var(--text-secondary)] max-w-xs">{item.competenciaISO}</td>
                  <td className="p-4 text-right">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-500">
                      {item.statusEquidad}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
