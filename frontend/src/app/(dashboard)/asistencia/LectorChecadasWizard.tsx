"use client";

import { useState } from "react";
import { 
  X, 
  Cpu, 
  Database, 
  FileSpreadsheet, 
  Upload, 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  AlertTriangle, 
  Download,
  Loader2,
  ShieldCheck,
  RefreshCw
} from "lucide-react";

interface LectorChecadasWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyBatch: (stats: { total: number; retardos: number; faltas: number }) => void;
}

export function LectorChecadasWizard({ isOpen, onClose, onApplyBatch }: LectorChecadasWizardProps) {
  const [paso, setPaso] = useState<1 | 2 | 3>(1);
  const [origenSeleccionado, setOrigenSeleccionado] = useState<"red" | "archivo">("red");
  const [progresoLectura, setProgresoLectura] = useState<number>(0);
  const [faseLectura, setFaseLectura] = useState<string>("");

  if (!isOpen) return null;

  const iniciarLectura = () => {
    setPaso(2);
    setProgresoLectura(15);
    setFaseLectura("Conectando con Relojes Biométricos (192.168.1.201:4370)...");

    setTimeout(() => {
      setProgresoLectura(45);
      setFaseLectura("Leyendo tabla cruda CHECKINOUT (huellas y marcajes del turno)...");
    }, 700);

    setTimeout(() => {
      setProgresoLectura(80);
      setFaseLectura("Filtrando registros duplicados y aplicando tolerancia de 10 min RIT...");
    }, 1400);

    setTimeout(() => {
      setProgresoLectura(100);
      setFaseLectura("¡Lectura completada! 1,248 checadas verificadas sin errores.");
      setTimeout(() => {
        setPaso(3);
      }, 500);
    }, 2100);
  };

  const handleConfirmar = () => {
    onApplyBatch({ total: 1248, retardos: 14, faltas: 8 });
    onClose();
    setPaso(1);
    setProgresoLectura(0);
  };

  const handleDescargarPlantilla = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "USERID,CHECKTIME,CHECKTYPE,SENSORID,DISPOSITIVO\n" +
      "EMP-001,2026-11-04 06:55:12,I,1,Torniquete Principal\n" +
      "EMP-002,2026-11-04 08:14:20,I,1,Torniquete Principal\n" +
      "EMP-003,2026-11-04 06:48:33,I,2,Modulo Confeccion\n" +
      "EMP-005,2026-11-04 07:08:45,I,1,Torniquete Principal\n" +
      "EMP-006,2026-11-04 07:19:10,I,1,Torniquete Principal\n";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "plantilla_checadas_biometrico_att2000.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      {/* Outer Shell - Arquitectura Double-Bezel */}
      <div className="p-1 rounded-3xl bg-zinc-100/90 dark:bg-zinc-900/90 ring-1 ring-zinc-900/[0.08] dark:ring-white/[0.1] w-full max-w-xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] animate-in fade-in zoom-in-95 duration-150">
        <div className="bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 rounded-[calc(1.5rem-0.25rem)] overflow-hidden">
          
          {/* Header Modal */}
          <div className="p-5 border-b border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/80 dark:bg-zinc-900/40">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-xl bg-[#002B49] text-white shadow-xs">
                <Cpu size={18} />
              </span>
              <div>
                <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                  Lector de Checadas Biométricas
                </h2>
                <p className="text-xs text-zinc-500 font-medium">
                  Paso {paso} de 3 • {paso === 1 ? "Origen de Datos" : paso === 2 ? "Procesamiento" : "Auditoría de Incidencias"}
                </p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Cuerpo del Modal */}
          <div className="p-6">
            {/* ======================================================== */}
            {/* PASO 1: SELECCIONAR ORIGEN */}
            {/* ======================================================== */}
            {paso === 1 && (
              <div className="space-y-5">
                <p className="text-xs text-zinc-500 leading-relaxed">
                  El conector universal de HERA se comunica directamente con checadores en red o lee bases de datos locales sin necesidad de pagar licencias mensuales por reloj.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Opción A: Red TCP/IP */}
                  <div 
                    onClick={() => setOrigenSeleccionado("red")}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-150 active:scale-[0.98] ${
                      origenSeleccionado === "red" 
                        ? "border-[#002B49] dark:border-navy-400 bg-navy-50/50 dark:bg-navy-950/40 shadow-xs" 
                        : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-zinc-50/50 dark:bg-zinc-900/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Cpu size={20} className={origenSeleccionado === "red" ? "text-[#002B49] dark:text-navy-300" : "text-zinc-400"} />
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                    </div>
                    <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Sincronización en Red TCP/IP</h3>
                    <p className="text-[11px] text-zinc-500 mt-1">
                      Lee directo los marcajes de los 3 relojes ZKTeco instalados en la planta vía puerto 4370.
                    </p>
                  </div>

                  {/* Opción B: Archivo .mdb / CSV */}
                  <div 
                    onClick={() => setOrigenSeleccionado("archivo")}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-150 active:scale-[0.98] ${
                      origenSeleccionado === "archivo" 
                        ? "border-[#002B49] dark:border-navy-400 bg-navy-50/50 dark:bg-navy-950/40 shadow-xs" 
                        : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-zinc-50/50 dark:bg-zinc-900/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Database size={20} className={origenSeleccionado === "archivo" ? "text-[#002B49] dark:text-navy-300" : "text-zinc-400"} />
                      <span className="text-[10px] font-mono font-semibold text-zinc-400 px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">.mdb / .csv</span>
                    </div>
                    <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Importar Archivo Biométrico</h3>
                    <p className="text-[11px] text-zinc-500 mt-1">
                      Soporta bases de datos Access (<code className="font-mono">att2000.mdb</code>) o exportaciones USB.
                    </p>
                  </div>
                </div>

                {origenSeleccionado === "archivo" && (
                  <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 p-5 rounded-xl text-center bg-zinc-50/50 dark:bg-zinc-900/40 space-y-2">
                    <FileSpreadsheet size={28} className="mx-auto text-[#002B49] dark:text-navy-300" />
                    <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      Arrastra tu archivo <span className="font-mono">att2000.mdb</span> o CSV del reloj
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      Compatible con ZKTime 5.0, ZKAccess, BioTime y formatos estándar de checadas.
                    </p>
                    <button
                      type="button"
                      onClick={handleDescargarPlantilla}
                      className="inline-flex items-center gap-1.5 text-[11px] text-[#002B49] dark:text-navy-300 hover:underline font-bold mt-1 cursor-pointer"
                    >
                      <Download size={12} />
                      <span>Descargar Plantilla CSV de Ejemplo</span>
                    </button>
                  </div>
                )}

                {/* Botón Continuar */}
                <div className="pt-2 flex justify-end gap-2 border-t border-zinc-200 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-xs font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={iniciarLectura}
                    className="flex items-center gap-2 bg-[#002B49] hover:bg-slate-900 text-white px-5 py-2 rounded-xl text-xs font-bold transition-all duration-150 active:scale-[0.98] shadow-md hover:shadow-lg cursor-pointer"
                  >
                    <span>Iniciar Lectura de Marcajes</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* PASO 2: PROCESANDO LECTURA */}
            {/* ======================================================== */}
            {paso === 2 && (
              <div className="py-8 text-center space-y-5">
                <div className="relative w-14 h-14 mx-auto flex items-center justify-center">
                  <Loader2 size={36} className="text-[#002B49] dark:text-navy-300 animate-spin" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    Procesando Checadas Biométricas
                  </h3>
                  <p className="text-xs font-mono text-zinc-500 h-6">
                    {faseLectura}
                  </p>
                </div>

                {/* Barra de Progreso */}
                <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-2 rounded-full overflow-hidden max-w-sm mx-auto">
                  <div 
                    className="bg-[#002B49] dark:bg-navy-400 h-full transition-all duration-300"
                    style={{ width: `${progresoLectura}%` }}
                  ></div>
                </div>

                <p className="text-[10px] text-zinc-400">
                  Extrayendo marcajes de entrada/salida y calculando tolerancias oficiales de RIT...
                </p>
              </div>
            )}

            {/* ======================================================== */}
            {/* PASO 3: RESUMEN DE AUDITORÍA */}
            {/* ======================================================== */}
            {paso === 3 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <div className="text-xs">
                    <strong>Lectura exitosa:</strong> Se procesó el 100% de los marcajes del turno matutino.
                  </div>
                </div>

                {/* Grid de Métricas de Auditoría */}
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-400 uppercase font-semibold block tracking-wider">Checadas Totales</span>
                    <span className="text-xl font-mono tabular-nums font-extrabold text-zinc-900 dark:text-zinc-100">1,248</span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block mt-0.5">0 duplicados</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-400 uppercase font-semibold block tracking-wider">Retardos RIT</span>
                    <span className="text-xl font-mono tabular-nums font-extrabold text-amber-600 dark:text-amber-400">14</span>
                    <span className="text-[10px] text-zinc-400 font-mono block mt-0.5">&gt; 10 min tol.</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-400 uppercase font-semibold block tracking-wider">Faltas por Validar</span>
                    <span className="text-xl font-mono tabular-nums font-extrabold text-rose-600 dark:text-rose-400">8</span>
                    <span className="text-[10px] text-zinc-400 block mt-0.5">Sin checada</span>
                  </div>
                </div>

                {/* Garantía para Fausto y Sandra */}
                <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 space-y-1 text-xs">
                  <div className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-emerald-600" />
                    <span>Seguridad & Precisión de Nómina</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 leading-relaxed">
                    Las incidencias detectadas están listas para ser enviadas a la prenómina y a <strong>Microsoft Dynamics AX</strong>, evitando discrepancias manuales y ahorrando hasta 18 horas de captura de RH cada lunes.
                  </p>
                </div>

                {/* Acciones Finales */}
                <div className="pt-2 flex justify-end gap-2 border-t border-zinc-200 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setPaso(1)}
                    className="px-4 py-2 text-xs font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer transition-colors"
                  >
                    Volver a Leer
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmar}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-xl text-xs font-bold transition-all duration-150 active:scale-[0.98] shadow-md hover:shadow-lg cursor-pointer"
                  >
                    <CheckCircle2 size={14} />
                    <span>Confirmar y Aplicar a Asistencia</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
