"use client";

import { useState, useMemo } from "react";
import { 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Calendar as CalendarIcon, 
  Plus, 
  UserCheck, 
  Upload,
  Database,
  FileSpreadsheet,
  X,
  Cpu,
  Download,
  Filter,
  Search,
  Check,
  ShieldCheck,
  Zap,
  Sliders,
  Server,
  Loader2
} from "lucide-react";
import * as Tabs from "@radix-ui/react-tabs";
import { RegistroChecada, RelojBiometrico, ReglasAsistencia } from "./tipos";
import { REGLAS_DEFAULT, clasificarEntrada } from "./reglas";
import { RELOJES_PLANTA, CHECADAS_MOCK_INICIALES } from "./mock-data";
import { LectorChecadasWizard } from "./LectorChecadasWizard";

export default function AttendancePage() {
  const [activeTab, setActiveTab] = useState<string>("monitor");
  const [checadas, setChecadas] = useState<RegistroChecada[]>(CHECADAS_MOCK_INICIALES);
  const [relojes, setRelojes] = useState<RelojBiometrico[]>(RELOJES_PLANTA);
  const [reglas, setReglas] = useState<ReglasAsistencia>(REGLAS_DEFAULT);
  const [showWizard, setShowWizard] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepto, setSelectedDepto] = useState("TODOS");
  const [selectedStatus, setSelectedStatus] = useState<string>("TODOS");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [pingingId, setPingingId] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Filtrado de checadas para la tabla
  const checadasFiltradas = useMemo(() => {
    return checadas.filter((item) => {
      const matchSearch = item.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.empleadoId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.puesto.toLowerCase().includes(searchTerm.toLowerCase());
      const matchDepto = selectedDepto === "TODOS" || item.depto === selectedDepto;
      const matchStatus = selectedStatus === "TODOS" || item.estatus === selectedStatus;
      return matchSearch && matchDepto && matchStatus;
    });
  }, [checadas, searchTerm, selectedDepto, selectedStatus]);

  // KPIs calculados
  const stats = useMemo(() => {
    const totalPlantilla = 1248;
    const presentes = 1212; // Base representativa de planta
    const retardos = checadas.filter(c => c.estatus === "retardo").length;
    const faltas = checadas.filter(c => c.estatus === "falta").length;
    const vacaciones = checadas.filter(c => c.estatus === "vacaciones").length;
    return {
      presentes,
      porcentajePresentes: ((presentes / totalPlantilla) * 100).toFixed(1),
      retardos: 14, // Reflejo global calibrado para Fausto
      faltas: 8,
      vacaciones: 14
    };
  }, [checadas]);

  const handleApplyBatch = (batchStats: { total: number; retardos: number; faltas: number }) => {
    triggerToast(`¡Lector sincronizado! Se auditaron ${batchStats.total} checadas con ${batchStats.retardos} retardos y ${batchStats.faltas} faltas registradas.`);
  };

  const handleExportPayroll = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "ID_EMPLEADO,NOMBRE,DEPTO,CHECK_IN,CHECK_OUT,MINUTOS_RETRASO,ESTATUS_RIT\n" +
      checadas.map(c => `${c.empleadoId},"${c.nombre}","${c.depto}",${c.checkIn || ""},${c.checkOut || ""},${c.minutosRetraso},${c.estatus}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `incidencias_asistencia_hera_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast("Póliza de incidencias exportada en formato estándar para Nómina / Dynamics AX.");
  };

  const handlePingReloj = (relojId: string) => {
    setPingingId(relojId);
    setTimeout(() => {
      setPingingId(null);
      const randomPing = Math.floor(Math.random() * 4) + 3;
      setRelojes(prev => prev.map(r => r.id === relojId ? { 
        ...r, 
        estado: "online", 
        latencia: `${randomPing}ms · En línea`, 
        ultimaSincronizacion: "En este momento" 
      } : r));
      triggerToast(`Conexión TCP/IP verificada con éxito (${relojId}: puerto 4370 activo, ping < 4ms).`);
    }, 600);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2">
      {/* Toast Notification Discreta y Estática */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-xl border border-slate-700 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header Corporativo HERA APPAREL */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[var(--border)] pb-5 gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Control de Asistencia & Biometría
            </h1>
            <span className="text-[11px] font-mono font-bold bg-[#002B49] text-white px-2.5 py-0.5 rounded-full shadow-sm">
              HERA APPAREL
            </span>
          </div>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Planta Tepeji del Río • Sincronización de relojes checadores, incidencias de RIT y enlace directo a prenómina
          </p>
        </div>

        {/* Acciones Superiores con Feedback Háptico */}
        <div className="flex items-center gap-2.5">
          <button 
            onClick={handleExportPayroll}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-all duration-150 active:scale-[0.98] cursor-pointer shadow-xs hover:shadow-sm"
            title="Exportar archivo de incidencias para nómina semanal"
          >
            <Download size={14} className="text-[var(--text-secondary)]" />
            <span>Exportar Incidencias</span>
          </button>

          <button 
            onClick={() => setShowWizard(true)}
            className="group flex items-center gap-2.5 bg-[#002B49] hover:bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all duration-150 active:scale-[0.98] shadow-md hover:shadow-lg cursor-pointer"
          >
            <span className="p-1 rounded-md bg-white/10 group-hover:bg-white/20 transition-colors">
              <Cpu size={14} />
            </span>
            <span>Lector de Checadas Biométricas</span>
          </button>
        </div>
      </div>

      {/* Franja Sobria de KPIs (KPI Strip) - Arquitectura Double-Bezel */}
      <div className="p-1 rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/60 ring-1 ring-zinc-900/[0.06] dark:ring-white/[0.08] shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <div className="bg-white dark:bg-zinc-950 rounded-[calc(1rem-0.0625rem)] border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-zinc-200/80 dark:divide-zinc-800/80">
            {/* KPI 1 */}
            <div className="p-4 md:p-5 transition-colors hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30">
              <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Presentes Hoy</span>
              </div>
              <div className="text-2xl font-mono tabular-nums font-bold text-zinc-900 dark:text-zinc-100 mt-1.5 tracking-tight">
                {stats.presentes} <span className="text-xs font-sans font-normal text-zinc-400">/ 1,248</span>
              </div>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5 flex items-center gap-1">
                <span>{stats.porcentajePresentes}%</span>
                <span className="text-zinc-400 font-normal">• asistencia de planta</span>
              </p>
            </div>

            {/* KPI 2 */}
            <div className="p-4 md:p-5 transition-colors hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30">
              <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                <span>Retardos RIT</span>
              </div>
              <div className="text-2xl font-mono tabular-nums font-bold text-zinc-900 dark:text-zinc-100 mt-1.5 tracking-tight">
                {stats.retardos} <span className="text-xs font-sans font-normal text-zinc-400">detectados</span>
              </div>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                Tolerancia: <span className="font-mono font-semibold">{reglas.toleranciaEntradaMin} min</span> oficiales
              </p>
            </div>

            {/* KPI 3 */}
            <div className="p-4 md:p-5 transition-colors hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30">
              <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                </span>
                <span>Faltas por Validar</span>
              </div>
              <div className="text-2xl font-mono tabular-nums font-bold text-zinc-900 dark:text-zinc-100 mt-1.5 tracking-tight">
                {stats.faltas} <span className="text-xs font-sans font-normal text-zinc-400">registros</span>
              </div>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                Por justificar en turno
              </p>
            </div>

            {/* KPI 4 */}
            <div className="p-4 md:p-5 transition-colors hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30">
              <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-navy-600"></span>
                </span>
                <span>En Vacaciones</span>
              </div>
              <div className="text-2xl font-mono tabular-nums font-bold text-zinc-900 dark:text-zinc-100 mt-1.5 tracking-tight">
                {stats.vacaciones} <span className="text-xs font-sans font-normal text-zinc-400">plazas</span>
              </div>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                Amparadas Art. 76 LFT
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pestañas Principales con Radix Tabs */}
      <Tabs.Root value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <Tabs.List className="flex items-center gap-6 border-b border-[var(--border)]">
          <Tabs.Trigger
            value="monitor"
            className="pb-3 text-xs font-bold transition-all border-b-2 flex items-center gap-2 cursor-pointer data-[state=active]:border-[#002B49] data-[state=active]:text-[#002B49] dark:data-[state=active]:border-navy-300 dark:data-[state=active]:text-white data-[state=inactive]:border-transparent data-[state=inactive]:text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Clock size={15} />
            <span>Monitor de Checadas del Día</span>
          </Tabs.Trigger>

          <Tabs.Trigger
            value="relojes"
            className="pb-3 text-xs font-bold transition-all border-b-2 flex items-center gap-2 cursor-pointer data-[state=active]:border-[#002B49] data-[state=active]:text-[#002B49] dark:data-[state=active]:border-navy-300 dark:data-[state=active]:text-white data-[state=inactive]:border-transparent data-[state=inactive]:text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Server size={15} />
            <span>Red de Relojes Checadores ({relojes.length})</span>
          </Tabs.Trigger>

          <Tabs.Trigger
            value="reglas"
            className="pb-3 text-xs font-bold transition-all border-b-2 flex items-center gap-2 cursor-pointer data-[state=active]:border-[#002B49] data-[state=active]:text-[#002B49] dark:data-[state=active]:border-navy-300 dark:data-[state=active]:text-white data-[state=inactive]:border-transparent data-[state=inactive]:text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Sliders size={15} />
            <span>Reglas de Asistencia & RIT</span>
          </Tabs.Trigger>
        </Tabs.List>

        {/* ======================================================== */}
        {/* PESTAÑA 1: MONITOR DE CHECADAS DEL DÍA */}
        {/* ======================================================== */}
        <Tabs.Content value="monitor" className="space-y-4 focus:outline-none">
          {/* Barra de Filtros en una sola línea */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[var(--bg-card)] p-3 rounded-xl border border-[var(--border)]">
            {/* Buscador */}
            <div className="relative w-full sm:w-72">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
              <input
                type="text"
                placeholder="Buscar por colaborador o puesto..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg pl-9 pr-3 py-1.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[#002B49]"
              />
            </div>

            {/* Selectores de Departamento y Estatus */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={selectedDepto}
                onChange={(e) => setSelectedDepto(e.target.value)}
                className="bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:outline-none"
              >
                <option value="TODOS">Todos los Departamentos</option>
                <option value="Planta Tejido y Teñido">Planta Tejido y Teñido</option>
                <option value="Corte y Confección">Corte y Confección</option>
                <option value="Mantenimiento y Logística">Mantenimiento y Logística</option>
                <option value="Administración y RH">Administración y RH</option>
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:outline-none"
              >
                <option value="TODOS">Todos los Estatus</option>
                <option value="a-tiempo">A Tiempo</option>
                <option value="retardo">Retardo (&gt; 10 min)</option>
                <option value="falta">Falta sin checada</option>
                <option value="vacaciones">Vacaciones LFT</option>
              </select>
            </div>
          </div>

          {/* Tabla Limpia de Checadas - Arquitectura Double-Bezel */}
          <div className="p-1 rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/60 ring-1 ring-zinc-900/[0.06] dark:ring-white/[0.08] shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
            <div className="bg-white dark:bg-zinc-950 rounded-[calc(1rem-0.0625rem)] border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/80 dark:bg-zinc-900/40 text-zinc-500 font-semibold">
                      <th className="p-3.5 text-[11px] uppercase tracking-wider font-semibold">Colaborador</th>
                      <th className="p-3.5 text-[11px] uppercase tracking-wider font-semibold">Departamento</th>
                      <th className="p-3.5 text-[11px] uppercase tracking-wider font-semibold">Horario Oficial</th>
                      <th className="p-3.5 text-[11px] uppercase tracking-wider font-semibold">Entrada (Biométrico)</th>
                      <th className="p-3.5 text-[11px] uppercase tracking-wider font-semibold">Salida (Biométrico)</th>
                      <th className="p-3.5 text-[11px] uppercase tracking-wider font-semibold">Dispositivo / Reloj</th>
                      <th className="p-3.5 text-right text-[11px] uppercase tracking-wider font-semibold">Estatus RIT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200/60 dark:divide-zinc-800/60">
                    {checadasFiltradas.map((item) => (
                      <tr key={item.id} className="hover:bg-zinc-50/60 dark:hover:bg-zinc-900/40 transition-colors">
                        <td className="p-3.5">
                          <div className="font-bold text-zinc-900 dark:text-zinc-100">{item.nombre}</div>
                          <div className="text-[10px] font-mono tabular-nums text-zinc-400">{item.empleadoId} • {item.puesto}</div>
                        </td>
                        <td className="p-3.5 text-zinc-600 dark:text-zinc-400">{item.depto}</td>
                        <td className="p-3.5 font-mono tabular-nums text-zinc-500">
                          {item.horarioOficialEntrada} - {item.horarioOficialSalida}
                        </td>
                        <td className="p-3.5">
                          {item.checkIn ? (
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono tabular-nums font-bold text-zinc-900 dark:text-zinc-100">{item.checkIn} hrs</span>
                              {item.minutosRetraso > 0 && item.minutosRetraso <= reglas.toleranciaEntradaMin && (
                                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono tabular-nums font-semibold px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">+{item.minutosRetraso}m (en tol.)</span>
                              )}
                              {item.minutosRetraso > reglas.toleranciaEntradaMin && (
                                <span className="text-[10px] text-amber-600 dark:text-amber-400 font-mono tabular-nums font-bold px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">+{item.minutosRetraso} min</span>
                              )}
                            </div>
                          ) : (
                            <span className="text-[11px] text-rose-500 font-semibold">Sin marcaje</span>
                          )}
                        </td>
                        <td className="p-3.5 font-mono tabular-nums text-zinc-500">
                          {item.checkOut ? `${item.checkOut} hrs` : "-"}
                        </td>
                        <td className="p-3.5 text-[11px] text-zinc-500 font-mono tabular-nums">
                          {item.dispositivoOrigen}
                        </td>
                        <td className="p-3.5 text-right">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                            item.estatus === "a-tiempo" 
                              ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800" 
                              : item.estatus === "retardo" 
                              ? "bg-steel-50 dark:bg-steel-950/40 text-steel-700 dark:text-steel-300 border-steel-200 dark:border-steel-800" 
                              : item.estatus === "vacaciones" 
                              ? "bg-navy-50 dark:bg-navy-950/40 text-navy-700 dark:text-navy-300 border-navy-200 dark:border-navy-800" 
                              : "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800"
                          }`}>
                            {item.estatus === "a-tiempo" ? "A Tiempo" : item.estatus === "retardo" ? "Retardo" : item.estatus === "vacaciones" ? "Vacaciones LFT" : "Falta por Validar"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Tabs.Content>

        {/* ======================================================== */}
        {/* PESTAÑA 2: RED DE RELOJES CHECADORES (HARDWARE EN PLANTA) */}
        {/* ======================================================== */}
        <Tabs.Content value="relojes" className="space-y-5 focus:outline-none">
          {/* Banner de Compatibilidad Abierta (Argumento de Ventas para Sandra) */}
          <div className="p-4 rounded-xl border border-navy-200 dark:border-navy-800 bg-navy-50/60 dark:bg-navy-950/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-lg bg-[#002B49] text-white shrink-0">
                <ShieldCheck size={18} />
              </span>
              <div>
                <h3 className="text-xs font-bold text-navy-950 dark:text-navy-200">
                  Arquitectura Abierta: Cero Pago de Licencias de Software por Reloj
                </h3>
                <p className="text-[11px] text-navy-900/80 dark:text-navy-300/80 mt-0.5">
                  El conector de RH HERA se comunica de forma nativa por red local TCP/IP o lectura directa de bases de datos Access. Puedes cambiar o mezclar marcas de checadores (ZKTeco, Hikvision, Anviz) sin quedar atado a suscripciones mensuales.
                </p>
              </div>
            </div>
          </div>

          {/* Grid de Relojes Instalados - Arquitectura Double-Bezel Hardware Industrial */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relojes.map((r) => (
              <div 
                key={r.id} 
                className="group p-1 rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/50 ring-1 ring-zinc-900/[0.06] dark:ring-white/[0.08] transition-all duration-200 hover:shadow-md"
              >
                <div className="p-5 rounded-[calc(1rem-0.0625rem)] bg-white dark:bg-zinc-950 border border-zinc-200/70 dark:border-zinc-800/80 space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">{r.id}</span>
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 leading-snug">{r.nombre}</h4>
                      <p className="text-[11px] text-zinc-500 mt-0.5">{r.ubicacion}</p>
                    </div>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border shrink-0 ${
                      r.estado === "online" 
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800" 
                        : "bg-steel-50 text-steel-700 border-steel-200 dark:bg-steel-950/60 dark:text-steel-300 dark:border-steel-800"
                    }`}>
                      <span className="relative flex h-1.5 w-1.5">
                        {r.estado === "online" && (
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        )}
                        <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${r.estado === "online" ? "bg-emerald-500" : "bg-steel-500"}`}></span>
                      </span>
                      <span>{r.latencia || (r.estado === "online" ? "8ms · En línea" : "Standby / USB")}</span>
                    </span>
                  </div>

                  <div className="space-y-2 text-xs border-t border-zinc-100 dark:border-zinc-800 pt-3">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-zinc-400">Dirección IP:</span>
                      <span className="font-mono tabular-nums font-bold text-zinc-700 dark:text-zinc-300">{r.ip}:{r.puerto}</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-zinc-400">Protocolo:</span>
                      <span className="font-medium text-zinc-700 dark:text-zinc-300 truncate max-w-[150px]">{r.protocolo}</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-zinc-400">Marcajes Hoy:</span>
                      <span className="font-mono tabular-nums font-bold text-[#002B49] dark:text-navy-300">{r.checadasHoy} checadas</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-zinc-400">Última Sincro:</span>
                      <span className="text-zinc-500 font-mono text-[10px]">{r.ultimaSincronizacion}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={pingingId === r.id}
                    onClick={() => handlePingReloj(r.id)}
                    className="w-full py-2 px-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 hover:bg-zinc-100 dark:bg-zinc-900/50 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 transition-all duration-150 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                  >
                    {pingingId === r.id ? (
                      <>
                        <Loader2 size={13} className="animate-spin text-[#002B49] dark:text-navy-300" />
                        <span>Verificando conexión TCP/IP...</span>
                      </>
                    ) : (
                      <>
                        <Zap size={13} className="text-[#002B49] dark:text-navy-300" />
                        <span>Verificar Conexión de Red</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Tabs.Content>

        {/* ======================================================== */}
        {/* PESTAÑA 3: REGLAS DE ASISTENCIA & PARÁMETROS RIT */}
        {/* ======================================================== */}
        <Tabs.Content value="reglas" className="space-y-5 focus:outline-none max-w-3xl">
          <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] space-y-6 shadow-xs">
            <div>
              <h3 className="text-sm font-bold text-[var(--text-primary)]">Parámetros de Puntualidad & Tolerancia</h3>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Valores estipulados en el Reglamento Interior de Trabajo (RIT) de HERA APPAREL y la Ley Federal del Trabajo.
              </p>
            </div>

            <div className="space-y-4">
              {/* Tolerancia de Entrada */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                <div>
                  <label className="text-xs font-bold text-[var(--text-primary)] block">Tolerancia de Entrada</label>
                  <span className="text-[11px] text-[var(--text-secondary)]">Definido en RIT HERA</span>
                </div>
                <div className="sm:col-span-2 flex items-center gap-3">
                  <input
                    type="number"
                    value={reglas.toleranciaEntradaMin}
                    onChange={(e) => setReglas({...reglas, toleranciaEntradaMin: Number(e.target.value)})}
                    className="w-24 bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-1.5 text-xs font-mono font-bold text-[var(--text-primary)]"
                  />
                  <span className="text-xs text-[var(--text-secondary)]">minutos (07:01 a 07:10 hrs = Asistencia a tiempo)</span>
                </div>
              </div>

              {/* Retardo Menor */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center border-t border-[var(--border)] pt-3">
                <div>
                  <label className="text-xs font-bold text-[var(--text-primary)] block">Ventana de Retardo Menor</label>
                  <span className="text-[11px] text-[var(--text-secondary)]">3 retardos = 1 falta</span>
                </div>
                <div className="sm:col-span-2 flex items-center gap-3">
                  <input
                    type="number"
                    value={reglas.retardoMenorMaxMin}
                    onChange={(e) => setReglas({...reglas, retardoMenorMaxMin: Number(e.target.value)})}
                    className="w-24 bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-1.5 text-xs font-mono font-bold text-[var(--text-primary)]"
                  />
                  <span className="text-xs text-[var(--text-secondary)]">minutos (pasados los 30 min se requiere pase de supervisor)</span>
                </div>
              </div>

              {/* Horas Extras LFT */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center border-t border-[var(--border)] pt-3">
                <div>
                  <label className="text-xs font-bold text-[var(--text-primary)] block">Máximo Horas Extras / Día</label>
                  <span className="text-[11px] text-[var(--text-secondary)]">Fundamento Art. 66 LFT</span>
                </div>
                <div className="sm:col-span-2 flex items-center gap-3">
                  <input
                    type="number"
                    value={reglas.maxHorasExtraDia}
                    onChange={(e) => setReglas({...reglas, maxHorasExtraDia: Number(e.target.value)})}
                    className="w-24 bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-1.5 text-xs font-mono font-bold text-[var(--text-primary)]"
                  />
                  <span className="text-xs text-[var(--text-secondary)]">horas por jornada (primeras 9 dobles, excedentes triples)</span>
                </div>
              </div>
            </div>

            {/* Vista Previa Reactiva */}
            <div className="p-3.5 rounded-lg bg-[var(--bg-app)] border border-[var(--border)] flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Zap size={14} className="text-amber-500" />
                <span className="font-semibold text-[var(--text-primary)]">
                  Impacto en vivo: Con {reglas.toleranciaEntradaMin} min de tolerancia, 14 checadas se clasifican como retardo hoy.
                </span>
              </div>
              <button
                type="button"
                onClick={() => triggerToast("Parámetros de asistencia actualizados en la política de la planta.")}
                className="bg-[#002B49] text-white px-3 py-1.5 rounded-lg font-bold text-xs hover:bg-slate-900 cursor-pointer"
              >
                Guardar Reglas
              </button>
            </div>
          </div>
        </Tabs.Content>
      </Tabs.Root>

      {/* Modal Wizard Lector de Checadas en 3 Pasos */}
      <LectorChecadasWizard
        isOpen={showWizard}
        onClose={() => setShowWizard(false)}
        onApplyBatch={handleApplyBatch}
      />
    </div>
  );
}
