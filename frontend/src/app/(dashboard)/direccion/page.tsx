"use client";

import { useState, useMemo } from "react";
import { 
  TrendingUp, 
  DollarSign, 
  Award, 
  Users, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  BarChart3, 
  ArrowUpRight, 
  Sliders, 
  Layers, 
  Briefcase, 
  Clock, 
  ChevronRight, 
  FileCheck, 
  Zap,
  Building2,
  PieChart,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Sparkles,
  Info
} from "lucide-react";

import { 
  evaluarEscenario, 
  evaluarTodos 
} from "@/lib/direccion/modelo-financiero";
import { 
  ESCENARIOS, 
  SUPUESTOS, 
  valoresDe,
  ClaveSupuesto,
  ValoresSupuestos
} from "@/lib/direccion/supuestos";
import { 
  MAQUINAS_CRITICAS, 
  MATRIZ_POLIVALENCIA, 
  resumenPorMaquina, 
  resumenPorOperario 
} from "@/lib/direccion/polivalencia";
import { 
  evaluarPlanCrecimiento, 
  NIVELES, 
  CURSOS_DC3, 
  COLABORADORES_PCI 
} from "@/lib/direccion/talento";
import { EscenarioId, NivelILUO } from "@/lib/direccion/tipos";
import { useHeraStore, selectSalarioPromedio, selectConteo } from "@/lib/store/hera-store";

export default function DireccionPage() {
  const heraStore = useHeraStore();
  const salarioMuestreo = selectSalarioPromedio(heraStore);
  const conteoMuestreo = selectConteo(heraStore);
  const modoDatos = heraStore.modo;

  const [activeTab, setActiveTab] = useState<"fausto" | "sandra" | "san_lunes">("fausto");
  const [escenarioId, setEscenarioId] = useState<EscenarioId>("base");
  const [mostrarSupuestos, setMostrarSupuestos] = useState(false);
  const [rebalanceoAplicado, setRebalanceoAplicado] = useState(false);

  // Valores interactivos con override de supuestos
  const [valoresCustom, setValoresCustom] = useState<ValoresSupuestos>(() => valoresDe());

  // Evaluaciones de los 3 escenarios oficiales
  const resultadosTodos = useMemo(() => evaluarTodos(valoresCustom), [valoresCustom]);
  const resultadoActual = resultadosTodos[escenarioId];

  // Matriz de Polivalencia y Evaluaciones de Crecimiento
  const maquinasResumen = useMemo(() => resumenPorMaquina(MATRIZ_POLIVALENCIA, valoresCustom), [valoresCustom]);
  const operariosResumen = useMemo(() => resumenPorOperario(MATRIZ_POLIVALENCIA), []);
  const planCrecimiento = useMemo(() => evaluarPlanCrecimiento(valoresCustom), [valoresCustom]);

  // Manejo de sliders del simulador
  const handleSliderChange = (clave: ClaveSupuesto, nuevoValor: number) => {
    setValoresCustom(prev => ({
      ...prev,
      [clave]: nuevoValor
    }));
  };

  const handleResetValores = () => {
    setValoresCustom(valoresDe());
  };

  // Nivel ILUO styling
  const getILUOBadge = (nivel: NivelILUO) => {
    switch (nivel) {
      case 0:
        return <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-400 font-bold text-xs flex items-center justify-center" title="0: Sin formación">-</span>;
      case 1:
        return <span className="w-6 h-6 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-xs flex items-center justify-center border border-slate-300 dark:border-slate-700" title="I: Introducción (Requiere supervisión)">I</span>;
      case 2:
        return <span className="w-6 h-6 rounded-md bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 font-bold text-xs flex items-center justify-center border border-sky-300 dark:border-sky-800" title="L: Lento (Opera con cadencia moderada)">L</span>;
      case 3:
        return <span className="w-6 h-6 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs flex items-center justify-center border border-emerald-400" title="U: Autónomo (100% velocidad y calidad estándar)">U</span>;
      case 4:
        return <span className="w-6 h-6 rounded-md bg-[#002B49] text-white font-black text-xs flex items-center justify-center shadow-sm" title="O: Instructor Certificado (Capacita con DC-3)">O</span>;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2">
      {/* Banner de Modo Muestreo Activo en Vivo */}
      {modoDatos === "muestreo" && (
        <div className="bg-navy-50/70 dark:bg-navy-950/40 border border-navy-200 dark:border-navy-800 p-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-lg bg-[#002B49] text-white shadow-sm shrink-0">
              <Zap size={16} />
            </span>
            <div>
              <div className="text-xs font-bold text-[#002B49] dark:text-navy-200 flex items-center gap-2">
                <span>Centro de Mando Conectado a Muestreo en Vivo</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-navy-100 dark:bg-navy-900/60 text-[#002B49] dark:text-navy-300 font-extrabold border border-navy-300">
                  {conteoMuestreo} Registros • ${salarioMuestreo} MXN/día prom.
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-navy-300/80">
                Los cálculos de ROI para Fausto Apanco pueden sincronizarse con los salarios reales cargados durante la sesión.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleSliderChange("salarioDiarioPromedio", salarioMuestreo)}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-[#002B49] text-white hover:bg-[#003456] transition-colors shrink-0 shadow-sm cursor-pointer"
          >
            <Zap size={12} className="text-white" />
            <span>Calcular ROI con ${salarioMuestreo} MXN</span>
          </button>
        </div>
      )}

      {/* Header Corporativo HERA APPAREL */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[var(--border)] pb-6 gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Centro de Mando Directivo & Talento
            </h1>
            <span className="text-[11px] font-mono font-bold bg-[#002B49] text-white px-2.5 py-0.5 rounded-full shadow-sm">
              HERA APPAREL
            </span>
          </div>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Planta Tepeji del Río • 1,248 Colaboradores • Conexión de ROI Financiero y Crecimiento Humano
          </p>
        </div>

        {/* Selector de Pestañas Principales */}
        <div className="flex items-center p-1 rounded-xl bg-[var(--bg-app)] border border-[var(--border)] self-start md:self-auto shadow-sm">
          <button
            onClick={() => setActiveTab("fausto")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "fausto"
                ? "bg-[#002B49] text-white shadow-md"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <DollarSign size={14} />
            <span>Tablero Financiero P&L (Fausto Apanco)</span>
          </button>

          <button
            onClick={() => setActiveTab("sandra")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "sandra"
                ? "bg-[#002B49] text-white shadow-md"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Award size={14} />
            <span>Semillero & Planes de Carrera (Sandra Sánchez)</span>
          </button>

          <button
            onClick={() => setActiveTab("san_lunes")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "san_lunes"
                ? "bg-amber-600 text-white shadow-md"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <AlertTriangle size={14} />
            <span>Predictor de "San Lunes" & Fuga (IA)</span>
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* VISTA 1: TABLERO FINANCIERO P&L (DIRECCIÓN GENERAL - FAUSTO) */}
      {/* ======================================================== */}
      {activeTab === "fausto" && (
        <div className="space-y-6">
          
          {/* Selector de Escenarios Oficiales */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--bg-app)] p-3 rounded-2xl border border-[var(--border)]">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider">
                Escenarios de Proyección:
              </span>
              <span className="text-[11px] text-[var(--text-secondary)]">
                (Basados en WACC 13% e Inversión $198,000 MXN)
              </span>
            </div>

            <div className="flex items-center gap-2">
              {(["conservador", "base", "agresivo"] as EscenarioId[]).map((id) => {
                const res = resultadosTodos[id];
                const isSelected = escenarioId === id;
                return (
                  <button
                    key={id}
                    onClick={() => setEscenarioId(id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-[#002B49] text-white shadow-md"
                        : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span className="capitalize">{res.escenario.nombre}</span>
                    <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isSelected ? "bg-white/20 text-white" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                    }`}>
                      +{(res.roiNetoAnio1 * 100).toFixed(0)}% ROI
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Banner Principal de Retorno de Inversión */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-[#002B49] via-[#073b64] to-[#001A2C] text-white shadow-xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-widest font-bold text-navy-300 bg-white/10 px-2 py-0.5 rounded-md">
                  Escenario {resultadoActual.escenario.nombre}: {resultadoActual.escenario.descripcion}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                Beneficio Neto Año 1: <span className="text-emerald-400 font-mono">${Math.round(resultadoActual.beneficioNetoAnio1).toLocaleString("es-MX")} MXN</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Retorno neto de <strong className="text-white font-mono">+{(resultadoActual.roiNetoAnio1 * 100).toFixed(1)}%</strong> sobre la inversión anual de la plataforma ($198,000 MXN) y costo del programa de polivalencia. Recuperación total de la inversión en <strong className="text-emerald-300">{resultadoActual.paybackMeses ? `${resultadoActual.paybackMeses.toFixed(1)} meses` : "N/A"}</strong>.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto shrink-0">
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 text-center">
                <span className="text-[10px] text-navy-200 block uppercase font-bold">ROI Neto Año 1</span>
                <span className="text-2xl font-black text-emerald-400 font-mono">
                  +{(resultadoActual.roiNetoAnio1 * 100).toFixed(0)}%
                </span>
                <span className="text-[10px] text-slate-300 block">{(resultadoActual.beneficioAnio1 / resultadoActual.costoAnio1).toFixed(1)}x beneficio</span>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 text-center">
                <span className="text-[10px] text-navy-200 block uppercase font-bold">Payback</span>
                <span className="text-2xl font-black text-white font-mono">
                  {resultadoActual.paybackMeses ? `${resultadoActual.paybackMeses.toFixed(1)}m` : "-"}
                </span>
                <span className="text-[10px] text-slate-300 block">Amortización</span>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 text-center col-span-2 sm:col-span-1">
                <span className="text-[10px] text-navy-200 block uppercase font-bold">Punto Equilibrio</span>
                <span className="text-2xl font-black text-amber-300 font-mono">
                  {resultadoActual.equilibrioReduccionAusentismoPP !== null ? `-${(resultadoActual.equilibrioReduccionAusentismoPP * 100).toFixed(2)}pp` : "-"}
                </span>
                <span className="text-[10px] text-slate-300 block">en Ausentismo</span>
              </div>
            </div>
          </div>

          {/* 4 KPIs Clave Auditados */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* KPI 1: Costo del Ausentismo Actual */}
            <div className="rh-card p-4 border-l-4 border-l-rose-500">
              <div className="flex justify-between items-center text-xs text-[var(--text-secondary)] font-semibold">
                <span>Costo Neto Ausentismo Actual</span>
                <span className="text-rose-500 text-[11px] font-bold">3.2% de plantilla</span>
              </div>
              <div className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1 font-mono">
                ${Math.round(resultadoActual.ausentismoActual.costoNeto).toLocaleString("es-MX")} <span className="text-xs text-[var(--text-secondary)] font-sans">/año</span>
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] mt-1">
                9,376 días-persona perdidos (~${Math.round(resultadoActual.ausentismoActual.costoPorFalta)} MXN por falta no cubierta).
              </p>
            </div>

            {/* KPI 2: Rotación Actual de Planta */}
            <div className="rh-card p-4 border-l-4 border-l-amber-500">
              <div className="flex justify-between items-center text-xs text-[var(--text-secondary)] font-semibold">
                <span>Costo Anual de Rotación</span>
                <span className="text-amber-600 text-[11px] font-bold">4.5% mensual</span>
              </div>
              <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1 font-mono">
                ${Math.round(resultadoActual.rotacionActual.costoAnual).toLocaleString("es-MX")} <span className="text-xs text-[var(--text-secondary)] font-sans">/año</span>
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] mt-1">
                540 bajas al año (~${Math.round(resultadoActual.rotacionActual.costoPorBaja.total).toLocaleString("es-MX")} MXN por reposición y curva).
              </p>
            </div>

            {/* KPI 3: Bajas Evitadas con Semillero */}
            <div className="rh-card p-4 border-l-4 border-l-emerald-500">
              <div className="flex justify-between items-center text-xs text-[var(--text-secondary)] font-semibold">
                <span>Bajas Evitadas (Año 1)</span>
                <span className="text-emerald-600 text-[11px] font-bold">Retención Activa</span>
              </div>
              <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1 font-mono">
                {Math.round(resultadoActual.bajasEvitadasAnuales)} <span className="text-xs text-[var(--text-secondary)] font-sans">colaboradores</span>
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] mt-1">
                Ahorro bruto de ${Math.round(resultadoActual.ahorroBrutoRotacion).toLocaleString("es-MX")} MXN en reclutamiento y merma.
              </p>
            </div>

            {/* KPI 4: Ahorro en Ausentismo */}
            <div className="rh-card p-4 border-l-4 border-l-[#002B49]">
              <div className="flex justify-between items-center text-xs text-[var(--text-secondary)] font-semibold">
                <span>Ahorro Bruto Ausentismo</span>
                <span className="text-[#002B49] text-[11px] font-bold">Polivalencia + Checador</span>
              </div>
              <div className="text-2xl font-black text-[#002B49] dark:text-navy-300 mt-1 font-mono">
                ${Math.round(resultadoActual.ahorroBrutoAusentismo).toLocaleString("es-MX")} <span className="text-xs text-[var(--text-secondary)] font-sans">/año</span>
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] mt-1">
                Reducción de {(resultadoActual.escenario.palancas.reduccionAusentismoPP * 100).toFixed(1)} pp en ausentismo e incremento de suplentes.
              </p>
            </div>
          </div>

          {/* SIMULADOR INTERACTIVO WHAT-IF DE FAUSTO */}
          <div className="rh-card p-6 border border-slate-200 shadow-sm space-y-5 bg-[var(--bg-card)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[var(--border)] pb-4 gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-navy-100 dark:bg-navy-950 text-[#002B49] flex items-center justify-center font-bold">
                  <Sliders size={20} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    Simulador Financiero Dinámico (Control de Supuestos HERA)
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Ajusta los supuestos de planta para verificar la sensibilidad del ROI y el ahorro neto en tiempo real
                  </p>
                </div>
              </div>

              <button
                onClick={handleResetValores}
                className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[#002B49] flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] hover:bg-[var(--bg-hover)] transition-colors self-start sm:self-auto"
              >
                <RotateCcw size={14} />
                Restablecer Supuestos
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {/* Slider 1: Tasa de Ausentismo */}
              <div className="space-y-3 bg-[var(--bg-app)] p-4 rounded-xl border border-[var(--border)]">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-[var(--text-primary)]">
                    Tasa de Ausentismo Inicial:
                  </label>
                  <span className="text-sm font-mono font-extrabold text-[#002B49]">
                    {(valoresCustom.tasaAusentismo * 100).toFixed(1)}%
                  </span>
                </div>
                <input 
                  type="range"
                  min="0.01"
                  max="0.08"
                  step="0.002"
                  value={valoresCustom.tasaAusentismo}
                  onChange={(e) => handleSliderChange("tasaAusentismo", parseFloat(e.target.value))}
                  className="w-full accent-[#002B49] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[var(--text-secondary)]">
                  <span>1.0%</span>
                  <span>Actual: <strong>3.2%</strong></span>
                  <span>8.0%</span>
                </div>
              </div>

              {/* Slider 2: Rotación Mensual */}
              <div className="space-y-3 bg-[var(--bg-app)] p-4 rounded-xl border border-[var(--border)]">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-[var(--text-primary)]">
                    Rotación Mensual de Costura:
                  </label>
                  <span className="text-sm font-mono font-extrabold text-amber-600">
                    {(valoresCustom.tasaRotacionMensual * 100).toFixed(1)}%
                  </span>
                </div>
                <input 
                  type="range"
                  min="0.01"
                  max="0.10"
                  step="0.005"
                  value={valoresCustom.tasaRotacionMensual}
                  onChange={(e) => handleSliderChange("tasaRotacionMensual", parseFloat(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[var(--text-secondary)]">
                  <span>1.0%</span>
                  <span>Actual: <strong>4.5%</strong></span>
                  <span>10.0%</span>
                </div>
              </div>

              {/* Slider 3: Salario Diario Promedio */}
              <div className="space-y-3 bg-[var(--bg-app)] p-4 rounded-xl border border-[var(--border)]">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-[var(--text-primary)]">
                    Salario Diario Promedio (MOD):
                  </label>
                  <div className="flex items-center gap-2">
                    {salarioMuestreo > 0 && (
                      <button
                        type="button"
                        onClick={() => handleSliderChange("salarioDiarioPromedio", salarioMuestreo)}
                        className="text-[10px] font-bold text-[#002B49] hover:text-[#002B49] dark:text-navy-300 flex items-center gap-1 bg-navy-50 dark:bg-navy-950/60 px-2 py-0.5 rounded border border-navy-200 dark:border-navy-800 cursor-pointer transition-colors"
                        title="Aplicar el salario promedio real del muestreo en vivo"
                      >
                        <Zap size={10} className="text-amber-500" />
                        <span>Muestreo: ${salarioMuestreo}</span>
                      </button>
                    )}
                    <span className="text-sm font-mono font-extrabold text-emerald-600">
                      ${valoresCustom.salarioDiarioPromedio} MXN
                    </span>
                  </div>
                </div>
                <input 
                  type="range"
                  min="350"
                  max="700"
                  step="10"
                  value={valoresCustom.salarioDiarioPromedio}
                  onChange={(e) => handleSliderChange("salarioDiarioPromedio", parseFloat(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[var(--text-secondary)]">
                  <span>$350</span>
                  <span>Base: <strong>$480</strong></span>
                  <span>$700</span>
                </div>
              </div>
            </div>

            {/* Proyección del Flujo Mensual (Amortización) */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider block">
                Trayectoria de Flujo de Efectivo Mensual (Mes 0 a Mes 12)
              </span>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border)] text-[var(--text-secondary)]">
                      <th className="py-2 px-3 font-semibold">Mes</th>
                      <th className="py-2 px-3 font-semibold">Beneficio Operativo</th>
                      <th className="py-2 px-3 font-semibold">Inversión / Costo</th>
                      <th className="py-2 px-3 font-semibold">Flujo Neto</th>
                      <th className="py-2 px-3 font-semibold text-right">Flujo Acumulado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {resultadoActual.flujos.slice(0, 13).map((f) => (
                      <tr key={f.mes} className={f.acumulado >= 0 && f.mes > 0 ? "bg-emerald-500/5 font-semibold" : ""}>
                        <td className="py-2 px-3 font-mono">
                          {f.mes === 0 ? "Mes 0 (Setup & Badges)" : `Mes ${f.mes}`}
                        </td>
                        <td className="py-2 px-3 font-mono text-emerald-600">
                          ${Math.round(f.beneficio).toLocaleString("es-MX")}
                        </td>
                        <td className="py-2 px-3 font-mono text-rose-500">
                          {f.costo > 0 ? `-$${Math.round(f.costo).toLocaleString("es-MX")}` : "$0"}
                        </td>
                        <td className={`py-2 px-3 font-mono ${f.flujoNeto >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                          ${Math.round(f.flujoNeto).toLocaleString("es-MX")}
                        </td>
                        <td className={`py-2 px-3 font-mono text-right font-bold ${f.acumulado >= 0 ? "text-emerald-600" : "text-rose-500"}`}>
                          ${Math.round(f.acumulado).toLocaleString("es-MX")}
                          {f.acumulado >= 0 && f.mes > 0 && f.mes <= Math.ceil(resultadoActual.paybackMeses || 0) && (
                            <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-sans">
                              Punto de Amortización ✓
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Toggle de Supuestos Auditables */}
            <div className="pt-2 border-t border-[var(--border)]">
              <button
                onClick={() => setMostrarSupuestos(!mostrarSupuestos)}
                className="text-xs font-bold text-[#002B49] dark:text-navy-300 flex items-center gap-1.5 hover:underline"
              >
                {mostrarSupuestos ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                <span>{mostrarSupuestos ? "Ocultar" : "Mostrar"} Ficha Técnica de Supuestos para Contraloría & Nómina</span>
              </button>

              {mostrarSupuestos && (
                <div className="mt-4 p-4 rounded-xl bg-[var(--bg-app)] border border-[var(--border)] space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                    <Info size={14} className="text-[#002B49] shrink-0" />
                    <span>Cada cifra del modelo proviene de fuentes verificables en Contraloría, Nómina HERA y LFT:</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                    <div className="p-2.5 rounded-lg border border-[var(--border)] bg-white dark:bg-slate-900">
                      <span className="text-[10px] text-[var(--text-secondary)] uppercase block">Mano de Obra Directa</span>
                      <strong className="text-[var(--text-primary)]">1,000 operarios</strong> (680 Teñido + 320 Confección)
                    </div>
                    <div className="p-2.5 rounded-lg border border-[var(--border)] bg-white dark:bg-slate-900">
                      <span className="text-[10px] text-[var(--text-secondary)] uppercase block">LFT Art. 68 & ISN Hidalgo</span>
                      <strong className="text-[var(--text-primary)]">Tiempo extra doble + 3% ISN</strong>
                    </div>
                    <div className="p-2.5 rounded-lg border border-[var(--border)] bg-white dark:bg-slate-900">
                      <span className="text-[10px] text-[var(--text-secondary)] uppercase block">Costo Reclutamiento & Curva</span>
                      <strong className="text-[var(--text-primary)]">$34,086 MXN</strong> por reposición de costura
                    </div>
                    <div className="p-2.5 rounded-lg border border-[var(--border)] bg-white dark:bg-slate-900">
                      <span className="text-[10px] text-[var(--text-secondary)] uppercase block">Inversión Plataforma</span>
                      <strong className="text-[var(--text-primary)]">$198,000 MXN</strong> anual convenio comercial
                    </div>
                    <div className="p-2.5 rounded-lg border border-[var(--border)] bg-white dark:bg-slate-900">
                      <span className="text-[10px] text-[var(--text-secondary)] uppercase block">Tasa de Descuento (WACC)</span>
                      <strong className="text-[var(--text-primary)]">13.0% MXN</strong> estándar manufactura textil
                    </div>
                    <div className="p-2.5 rounded-lg border border-[var(--border)] bg-white dark:bg-slate-900">
                      <span className="text-[10px] text-[var(--text-secondary)] uppercase block">Valor Agregado por Minuto</span>
                      <strong className="text-[var(--text-primary)]">$2.40 MXN/min</strong> sensible a cuello de botella
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* ======================================================== */}
      {/* VISTA 2: SEMILLERO DE TALENTO & PLANES DE CARRERA (SANDRA RH) */}
      {/* ======================================================== */}
      {activeTab === "sandra" && (
        <div className="space-y-6">

          {/* Banner de Valor Humano y Empoderamiento RH */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-[#002B49] via-[#1a365d] to-[#002B49] text-white shadow-xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="space-y-1.5 max-w-3xl">
              <span className="text-[10px] uppercase tracking-widest font-bold text-navy-300 bg-white/10 px-2 py-0.5 rounded-md">
                Estrategia Integral Sandra Sánchez Balderas • Gerencia de Capital Humano
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                Semillero de Talento Textil & Rutas de Crecimiento
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Demuestra con hechos a cada operario que en HERA APPAREL existe un plan de vida y carrera claro: ascensos transparentes con constancias oficiales STPS (Formato DC-3), polivalencia de maquinaria y tabuladores salariales por mérito.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 text-center shrink-0 w-full lg:w-auto">
              <span className="text-[10px] text-navy-200 block uppercase font-bold">Retención Activa de Planta</span>
              <span className="text-3xl font-black text-white font-mono">82%</span>
              <span className="text-[10px] text-navy-200 block">Cobertura interna de vacantes clave</span>
            </div>
          </div>

          {/* SECCIÓN 1: PLAN DE CRECIMIENTO INDIVIDUAL (PCI) - PRÓXIMOS A ASCENSO */}
          <div className="rh-card p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="border-b border-[var(--border)] pb-3 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
              <div>
                <h3 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <Users size={18} className="text-[#002B49]" />
                  <span>Plan de Crecimiento Individual (PCI) • Colaboradores Próximos a Ascenso</span>
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Seguimiento puntual de brechas técnicas, horas de capacitación STPS y fecha proyectada de promoción
                </p>
              </div>
              <span className="text-xs font-mono font-bold bg-navy-100 text-[#002B49] dark:bg-navy-950 dark:text-navy-300 px-3 py-1 rounded-full border border-navy-300 self-start sm:self-auto">
                {planCrecimiento.length} Candidatos en Fase Final
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              {planCrecimiento.map((p) => {
                const c = p.colaborador;
                const pctAvance = Math.round(p.indicePreparacion * 100);

                return (
                  <div 
                    key={c.id} 
                    className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-app)] flex flex-col justify-between space-y-4 hover:border-[#002B49] transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-sm text-[var(--text-primary)]">
                            {c.nombre}
                          </h4>
                          <span className="text-[11px] font-mono text-[#002B49] dark:text-navy-300">
                            {c.id} • {c.modulo}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {p.mesesEnNivel} meses en puesto
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-[var(--text-secondary)]">Ruta:</span>
                        <span className="font-bold text-[var(--text-primary)] uppercase">
                          {c.nivelActual.replace("_", " ")} → {c.nivelObjetivo.replace("_", " ")}
                        </span>
                      </div>

                      {/* Barra de Preparación Global */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-[var(--text-secondary)]">Índice de Preparación:</span>
                          <span className="text-[#002B49] font-mono font-bold">{pctAvance}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${pctAvance >= 80 ? "bg-emerald-500" : "bg-[#002B49]"}`} 
                            style={{ width: `${pctAvance}%` }}
                          />
                        </div>
                      </div>

                      {/* Requisitos y Brechas */}
                      <div className="space-y-1.5 pt-1 text-[11px]">
                        <div className="flex justify-between">
                          <span className="text-[var(--text-secondary)]">Horas Capacitación:</span>
                          <span className="font-mono font-bold text-[var(--text-primary)]">
                            {p.horasCompletadasTotal} / {p.horasRequeridas} hrs
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[var(--text-secondary)]">Constancias DC-3 STPS:</span>
                          <span className="font-mono font-bold text-emerald-600">
                            {p.dc3Emitidas} de {p.dc3Requeridas} acreditadas
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[var(--text-secondary)]">Fecha Estimada de Ascenso:</span>
                          <span className="font-mono font-bold text-[var(--text-primary)]">
                            {p.fechaEstimadaAscenso}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Impacto Económico del Ascenso */}
                    <div className="pt-2 border-t border-[var(--border)] bg-navy-50/50 dark:bg-navy-950/20 p-2.5 rounded-lg text-[11px] space-y-1">
                      <div className="flex justify-between text-navy-900 dark:text-navy-300 font-semibold">
                        <span>Impacto Neto Anual:</span>
                        <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          +${Math.round(p.impacto.impactoNetoAnual).toLocaleString("es-MX")} MXN
                        </span>
                      </div>
                      <p className="text-[10px] text-[var(--text-secondary)]">
                        Incremento de productividad + reducción de piezas defectuosas menos aumento salarial.
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECCIÓN 2: MATRIZ DE POLIVALENCIA ILUO (OPERARIO X MÁQUINA CRÍTICA) */}
          <div className="rh-card p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="border-b border-[var(--border)] pb-3 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
              <div>
                <h3 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <Zap size={18} className="text-amber-500" />
                  <span>Matriz de Polivalencia ILUO • Módulo 3 Confección (Operario × Estación)</span>
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Monitoreo de redundancia operativa para garantizar cero paros de línea ante ausencias
                </p>
              </div>

              {/* Leyenda ILUO */}
              <div className="flex items-center gap-3 text-xs bg-[var(--bg-app)] px-3 py-1.5 rounded-xl border border-[var(--border)]">
                <div className="flex items-center gap-1">
                  {getILUOBadge(1)}
                  <span className="text-[11px] text-[var(--text-secondary)]">I: Introducción</span>
                </div>
                <div className="flex items-center gap-1">
                  {getILUOBadge(2)}
                  <span className="text-[11px] text-[var(--text-secondary)]">L: Lento</span>
                </div>
                <div className="flex items-center gap-1">
                  {getILUOBadge(3)}
                  <span className="text-[11px] text-[var(--text-secondary)]">U: Autónomo</span>
                </div>
                <div className="flex items-center gap-1">
                  {getILUOBadge(4)}
                  <span className="text-[11px] text-[var(--text-secondary)]">O: Instructor</span>
                </div>
              </div>
            </div>

            {/* Alerta de Cuello de Botella Detectado */}
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs">
              <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={18} />
              <div className="space-y-0.5">
                <strong className="text-amber-900 dark:text-amber-300 font-bold block">
                  Alerta Operativa de Contingencia: Estaciones Críticas Monopolizadas
                </strong>
                <p className="text-amber-800 dark:text-amber-400">
                  La <strong>Cerradora de Codo</strong> y la estación de <strong>Ojal y Botón</strong> dependen actualmente de solo 1 operario en nivel U/O. Propuesta preventiva recomendada: capacitar a Verónica Ortiz y Fernando Mejía (actualmente en nivel L) en el programa de certificación DC-3 para elevarlos a U y blindar la línea de confección contra paros no programados.
                </p>
              </div>
            </div>

            {/* Tabla Matriz ILUO */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[var(--text-secondary)] bg-[var(--bg-app)]">
                    <th className="py-2.5 px-3 font-semibold">Operario</th>
                    <th className="py-2.5 px-3 font-semibold">Puesto Titular</th>
                    <th className="py-2.5 px-3 font-semibold text-center">Overlock 4H</th>
                    <th className="py-2.5 px-3 font-semibold text-center">Recta Pesada</th>
                    <th className="py-2.5 px-3 font-semibold text-center">Collarete</th>
                    <th className="py-2.5 px-3 font-semibold text-center">Cerradora Codo</th>
                    <th className="py-2.5 px-3 font-semibold text-center">Ojal y Botón</th>
                    <th className="py-2.5 px-3 font-semibold text-center">Máq. Certificadas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {operariosResumen.map((item) => {
                    const op = item.operario;
                    return (
                      <tr key={op.id} className="hover:bg-[var(--bg-hover)] transition-colors">
                        <td className="py-2.5 px-3 font-bold text-[var(--text-primary)]">
                          {op.nombre}
                          <span className="block text-[10px] font-mono text-[var(--text-secondary)] font-normal">{op.id}</span>
                        </td>
                        <td className="py-2.5 px-3 text-[var(--text-secondary)] capitalize">
                          {op.nivelPuesto.replace("_", " ")}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <div className="flex justify-center">{getILUOBadge(op.celdas.overlock_4h.nivel)}</div>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <div className="flex justify-center">{getILUOBadge(op.celdas.recta_pesada.nivel)}</div>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <div className="flex justify-center">{getILUOBadge(op.celdas.collarete.nivel)}</div>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <div className="flex justify-center">{getILUOBadge(op.celdas.cerradora_codo.nivel)}</div>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <div className="flex justify-center">{getILUOBadge(op.celdas.ojal_boton.nivel)}</div>
                        </td>
                        <td className="py-2.5 px-3 text-center font-mono font-bold text-[#002B49]">
                          {item.maquinasCertificadas} / 5
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Diagnóstico de Cobertura por Máquina Crítica */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
              {maquinasResumen.map((item) => {
                const m = item.maquina;

                return (
                  <div 
                    key={m.id} 
                    className={`p-3 rounded-xl border text-xs space-y-1.5 ${
                      item.riesgo === "critico" 
                        ? "border-rose-400 bg-rose-50/40 dark:bg-rose-950/20" 
                        : item.riesgo === "alto" 
                        ? "border-amber-400 bg-amber-50/40 dark:bg-amber-950/20" 
                        : item.riesgo === "medio"
                        ? "border-yellow-300 bg-yellow-50/40 dark:bg-yellow-950/20"
                        : "border-emerald-300 bg-emerald-50/40 dark:bg-emerald-950/20"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-[var(--text-primary)] leading-tight">
                        {m.nombre}
                      </span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full uppercase ${
                        item.riesgo === "critico" ? "bg-rose-100 text-rose-800" : item.riesgo === "alto" ? "bg-amber-100 text-amber-800" : item.riesgo === "medio" ? "bg-yellow-100 text-yellow-800" : "bg-emerald-100 text-emerald-800"
                      }`}>
                        {item.riesgo}
                      </span>
                    </div>

                    <div className="flex justify-between text-[11px] text-[var(--text-secondary)]">
                      <span>Titulares:</span>
                      <strong className="font-mono text-[var(--text-primary)]">{item.titulares}</strong>
                    </div>
                    <div className="flex justify-between text-[11px] text-[var(--text-secondary)]">
                      <span>Certificados (≥U):</span>
                      <span className="font-mono text-emerald-600 font-bold">{item.certificados}</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[var(--text-secondary)]">
                      <span>En Formación (L):</span>
                      <span className="font-mono text-sky-600 font-bold">+{item.enFormacion}</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[var(--text-secondary)]">
                      <span>Cobertura:</span>
                      <span className="font-mono font-bold text-[var(--text-primary)]">{(item.indiceCobertura * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECCIÓN 3: ESCALAFÓN DE 4 NIVELES & TABULADOR SALARIAL */}
          <div className="rh-card p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="border-b border-[var(--border)] pb-3 flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  Escalafón Oficial de Puestos & Tabulador Salarial
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Ruta de desarrollo con requisitos de permanencia, certificaciones STPS y equidad salarial
                </p>
              </div>
              <span className="text-xs font-mono font-bold bg-navy-100 text-[#002B49] dark:bg-navy-950 dark:text-navy-300 px-3 py-1 rounded-full border border-navy-300">
                Auditoría ISO 9001 • Cláusula 7.2
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
              {[
                {
                  nivel: "Nivel 1: Inicial",
                  puesto: "Operario de Piso / Auxiliar",
                  salario: "$420.00 / día",
                  requisitos: "Inducción básica, seguridad en maquinaria (NOM-004-STPS), 3 meses en planta.",
                  colorBadge: "bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300"
                },
                {
                  nivel: "Nivel 2: Especialista",
                  puesto: "Costura Overlock / Recta",
                  salario: "$580.00 / día",
                  requisitos: "Constancia DC-3 operación de máquina, AQL 2.5 sin defectos, 6 meses antigüedad.",
                  colorBadge: "bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-950 dark:text-blue-300"
                },
                {
                  nivel: "Nivel 3: Polivalente",
                  puesto: "Operador Multihabilidad",
                  salario: "$750.00 / día",
                  requisitos: "Dominio autónomo (U) de 3 máquinas distintas (Overlock, Recta, Collarete).",
                  colorBadge: "bg-navy-100 text-[#002B49] border-navy-300 dark:bg-navy-950 dark:text-navy-300"
                },
                {
                  nivel: "Nivel 4: Mando Técnico",
                  puesto: "Monitor de Línea / Calidad",
                  salario: "$950.00 / día",
                  requisitos: "DC-3 en Balanceo de Líneas, Auditoría ISO 9001 e Instructor de Piso (O).",
                  colorBadge: "bg-navy-100 text-[#002B49] border-navy-300 dark:bg-navy-950 dark:text-navy-300"
                }
              ].map((item, idx) => (
                <div key={idx} className="rh-card p-4 space-y-3 bg-[var(--bg-app)] border border-[var(--border)] relative flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${item.colorBadge}`}>
                      {item.nivel}
                    </span>
                    <h4 className="font-bold text-sm text-[var(--text-primary)] leading-snug">
                      {item.puesto}
                    </h4>
                    <div className="text-base font-black font-mono text-emerald-600 dark:text-emerald-400">
                      {item.salario}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[var(--border)] text-[11px] text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)] block mb-0.5">Requisitos de Ascenso:</strong>
                    {item.requisitos}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECCIÓN 4: PROGRAMA DE MÉRITOS & RECONOCIMIENTOS */}
          <div className="rh-card p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Sparkles size={18} className="text-[#002B49]" />
              <span>Programa de Reconocimientos & Asistencia Puntual</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-slate-200 bg-[var(--bg-app)] space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm text-[var(--text-primary)]">
                  <CheckCircle2 size={16} className="text-emerald-500" />
                  Bono de Asistencia Perfecta
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Incentivo quincenal de $500 MXN para operarios con puntualidad y asistencia 100% (salvaguardando incapacidades médicas IMSS justificadas).
                </p>
                <span className="text-[11px] font-mono text-emerald-600 font-bold block pt-1">
                  184 operarios calificados en la quincena
                </span>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-[var(--bg-app)] space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm text-[var(--text-primary)]">
                  <Award size={16} className="text-[#002B49] dark:text-navy-300" />
                  Medalla Calidad Cero Defectos
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Reconocimiento mensual para la línea de costura con menor índice de reproceso y prendas rechazadas en auditoría de calidad.
                </p>
                <span className="text-[11px] font-mono text-[#002B49] font-bold block pt-1">
                  Línea Ganadora: Módulo 3 Confección
                </span>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-[var(--bg-app)] space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm text-[var(--text-primary)]">
                  <Briefcase size={16} className="text-sky-600 dark:text-sky-400" />
                  Promociones del Mes a Supervisión
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Colaboradores de piso que completaron su certificación STPS y ascendieron a supervisión técnica.
                </p>
                <span className="text-[11px] font-mono text-sky-600 dark:text-sky-400 font-bold block pt-1">
                  3 ascensos internos documentados
                </span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ======================================================== */}
      {/* VISTA 3: PREDICTOR DE AUSENTISMO "SAN LUNES" & ALERTA DE FUGA */}
      {/* ======================================================== */}
      {activeTab === "san_lunes" && (
        <div className="space-y-6">

          {/* Banner de Alerta del Viernes 15:00 hrs */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-950 via-[#451a03] to-[#002B49] text-white shadow-xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 border-2 border-amber-600/40">
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-widest font-bold text-amber-300 bg-white/10 px-2.5 py-0.5 rounded-md flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                  Alerta Preventiva del Viernes • 15:00 hrs
                </span>
                <span className="text-xs text-amber-200 font-mono">
                  Pronóstico para el Lunes 09 de Noviembre
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                {rebalanceoAplicado ? (
                  <span className="text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 size={28} />
                    Líneas Rebalanceadas • 0 Paros de Costura
                  </span>
                ) : (
                  <span className="text-amber-400 flex items-center gap-2">
                    <AlertTriangle size={28} />
                    42 Ausencias Previstas (3.4% de Planta)
                  </span>
                )}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {rebalanceoAplicado ? (
                  <>
                    Se asignaron con éxito los suplentes autónomos (Nivel U) de la <strong>Matriz de Polivalencia de Sandra</strong> a las estaciones críticas. Riesgo de paro mitigado en un 100% y ahorro de <strong>$68,400 MXN en piezas no retrasadas</strong>.
                  </>
                ) : (
                  <>
                    El modelo predictivo detecta una concentración de <strong>4 faltas en el Módulo 3 de Confección</strong> (Overlock y Cerradora de Codo). Si no se cubre antes del turno matutino, la línea se desbalanceará con un costo de paro de <strong>$68,400 MXN</strong>.
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
              <button
                onClick={() => setRebalanceoAplicado(!rebalanceoAplicado)}
                className={`px-5 py-3 rounded-xl text-xs font-bold transition-all shadow-lg flex items-center justify-center gap-2 ${
                  rebalanceoAplicado
                    ? "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600"
                    : "bg-amber-500 hover:bg-amber-400 text-slate-950 font-black animate-bounce"
                }`}
              >
                <Zap size={16} />
                <span>{rebalanceoAplicado ? "Deshacer Rebalanceo Demo" : "⚡ Auto-Rebalancear Líneas con Matriz ILUO"}</span>
              </button>
              <span className="text-[10px] text-slate-400 text-center">
                Cruce automático con operarios polivalentes acreditados
              </span>
            </div>
          </div>

          {/* Pronóstico por Módulo de Confección */}
          <div className="rh-card p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
              <BarChart3 size={18} className="text-[#002B49]" />
              <span>Pronóstico de Ausentismo de Lunes por Módulo Textil</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { modulo: "Módulo 1 Confección", faltas: 1, cobertura: "150%", estatus: "Controlado", col: "text-emerald-600", bg: "bg-emerald-500/10 border-emerald-300" },
                { modulo: "Módulo 2 Confección", faltas: 2, cobertura: "125%", estatus: "Controlado", col: "text-emerald-600", bg: "bg-emerald-500/10 border-emerald-300" },
                { 
                  modulo: "Módulo 3 Confección", 
                  faltas: rebalanceoAplicado ? 0 : 4, 
                  cobertura: rebalanceoAplicado ? "100% Protegido" : "Crítico (Cerradora Codo)", 
                  estatus: rebalanceoAplicado ? "Resuelto con Suplentes" : "Riesgo de Cuello de Botella", 
                  col: rebalanceoAplicado ? "text-emerald-600" : "text-rose-600 font-black", 
                  bg: rebalanceoAplicado ? "bg-emerald-500/10 border-emerald-300" : "bg-rose-500/10 border-rose-400" 
                },
                { modulo: "Módulo 4 Confección", faltas: 3, cobertura: "115%", estatus: "Alerta Moderada", col: "text-amber-600", bg: "bg-amber-500/10 border-amber-300" },
              ].map((m, idx) => (
                <div key={idx} className={`p-4 rounded-xl border ${m.bg} space-y-2`}>
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-xs text-[var(--text-primary)]">{m.modulo}</span>
                    <span className={`text-[11px] font-mono font-bold ${m.col}`}>
                      {m.faltas} faltas est.
                    </span>
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Cobertura: <strong className="text-[var(--text-primary)]">{m.cobertura}</strong>
                  </div>
                  <div className="text-[10px] text-[var(--text-secondary)]">
                    {m.estatus}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* LISTA DE ALERTA TEMPRANA DE FUGA (PREVENCIÓN DE ROTACIÓN) */}
          <div className="rh-card p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="border-b border-[var(--border)] pb-3 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
              <div>
                <h3 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <AlertTriangle size={18} className="text-amber-500" />
                  <span>Alerta Temprana de Fuga • Colaboradores en Zona de Riesgo (Próximos 30 Días)</span>
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Factores explicables de retención (sin discriminación): distancia de traslado, horas extra acumuladas y curva de aprendizaje
                </p>
              </div>
              <span className="text-xs font-mono font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 px-3 py-1 rounded-full border border-amber-300 self-start sm:self-auto">
                4 Casos con Intervención Sugerida
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[var(--text-secondary)] bg-[var(--bg-app)]">
                    <th className="py-2.5 px-3 font-semibold">Colaborador</th>
                    <th className="py-2.5 px-3 font-semibold">Puesto & Módulo</th>
                    <th className="py-2.5 px-3 font-semibold">Antigüedad</th>
                    <th className="py-2.5 px-3 font-semibold">Factores de Riesgo Detectados</th>
                    <th className="py-2.5 px-3 font-semibold text-center">Nivel de Riesgo</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Acción Preventiva de RH</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {[
                    {
                      id: "EMP-041",
                      nombre: "Brenda Juárez Morales",
                      puesto: "Costurera Overlock",
                      modulo: "Módulo 3 Confección",
                      antiguedad: "45 días (Curva)",
                      factores: "Traslado > 50 min + 2 retardos consecutivos los lunes",
                      riesgo: "Alto (78%)",
                      colorRiesgo: "bg-rose-100 text-rose-800",
                      accion: "Ajuste de ruta transporte HERA"
                    },
                    {
                      id: "EMP-088",
                      nombre: "Víctor Manuel Soto",
                      puesto: "Operario de Teñido",
                      modulo: "Planta Tejido y Teñido",
                      antiguedad: "6 meses",
                      factores: "14 hrs extra acumuladas en 2 semanas (Fatiga)",
                      riesgo: "Medio (54%)",
                      colorRiesgo: "bg-amber-100 text-amber-800",
                      accion: "Rotación de turno con suplente"
                    },
                    {
                      id: "EMP-102",
                      nombre: "Karina Estrada Ríos",
                      puesto: "Costurera Recta",
                      modulo: "Módulo 2 Confección",
                      antiguedad: "80 días",
                      factores: "Baja de 12% en piezas producidas semana 3",
                      riesgo: "Medio (48%)",
                      colorRiesgo: "bg-amber-100 text-amber-800",
                      accion: "Sesión de refuerzo técnico DC-3"
                    },
                    {
                      id: "EMP-145",
                      nombre: "Ignacio Cruz Bautista",
                      puesto: "Mecánico de Mantenimiento",
                      modulo: "Mantenimiento Industrial",
                      antiguedad: "1 año, 2 meses",
                      factores: "Sin ajuste de tabulador tras 12 meses",
                      riesgo: "Bajo (32%)",
                      colorRiesgo: "bg-yellow-100 text-yellow-800",
                      accion: "Revisión de escalafón nivel 3"
                    }
                  ].map((item) => (
                    <tr key={item.id} className="hover:bg-[var(--bg-hover)] transition-colors">
                      <td className="py-2.5 px-3 font-bold text-[var(--text-primary)]">
                        {item.nombre}
                        <span className="block text-[10px] font-mono text-[var(--text-secondary)] font-normal">{item.id}</span>
                      </td>
                      <td className="py-2.5 px-3 text-[var(--text-secondary)]">
                        <div>{item.puesto}</div>
                        <div className="text-[10px] text-[#002B49] dark:text-navy-300 font-semibold">{item.modulo}</div>
                      </td>
                      <td className="py-2.5 px-3 text-[var(--text-secondary)] font-mono">
                        {item.antiguedad}
                      </td>
                      <td className="py-2.5 px-3 text-[var(--text-primary)]">
                        {item.factores}
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${item.colorRiesgo}`}>
                          {item.riesgo}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => alert(`Acción programada para Sandra Sánchez (RH): "${item.accion}" con ${item.nombre}.`)}
                          className="px-3 py-1 bg-[#002B49] hover:bg-slate-900 text-white rounded-lg text-[11px] font-bold shadow-sm transition-colors"
                        >
                          {item.accion}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
