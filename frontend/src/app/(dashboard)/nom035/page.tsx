"use client";

import { useState } from "react";
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  FileCheck, 
  Download, 
  Volume2, 
  Users, 
  HeartHandshake, 
  Building2, 
  Calendar, 
  Sparkles, 
  ChevronRight, 
  HelpCircle,
  Clock,
  Printer,
  FileText,
  X
} from "lucide-react";

export default function Nom035Page() {
  const [activeTab, setActiveTab] = useState<"tablero" | "evaluacion" | "acciones">("tablero");
  const [showCarpetaModal, setShowCarpetaModal] = useState(false);
  const [simuladorPregunta, setSimuladorPregunta] = useState(0);
  const [audioActivo, setAudioActivo] = useState(false);
  const [respuestasSimulador, setRespuestasSimulador] = useState<number[]>([]);

  const preguntasDemo = [
    {
      id: 1,
      texto: "Mi trabajo me exige hacer mucho esfuerzo físico para cumplir con la meta de costura.",
      dimension: "Carga de Trabajo"
    },
    {
      id: 2,
      texto: "En mi turno de trabajo me dan el tiempo necesario para descansar y tomar mis alimentos.",
      dimension: "Jornada y Turnos"
    },
    {
      id: 3,
      texto: "Mi supervisor o líder de módulo me trata con respeto y resuelve las dudas sobre mi máquina.",
      dimension: "Liderazgo en Piso"
    },
    {
      id: 4,
      texto: "Cuento con los protectores de aguja y equipo de protección (EPP) necesario para operar seguro.",
      dimension: "Ambiente de Trabajo"
    }
  ];

  const handleAudioSimulado = () => {
    setAudioActivo(true);
    // Simula síntesis de voz en el navegador
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(preguntasDemo[simuladorPregunta].texto);
      utterance.lang = "es-MX";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
      utterance.onend = () => setAudioActivo(false);
    } else {
      setTimeout(() => setAudioActivo(false), 3000);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2">
      {/* Header Oficial NOM-035 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[var(--border)] pb-6 gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Módulo Oficial NOM-035-STPS-2018
            </h1>
            <span className="text-[11px] font-mono font-bold bg-[#002B49] text-white px-2.5 py-0.5 rounded-full shadow-sm">
              Auditoría STPS Vigente
            </span>
          </div>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Factores de Riesgo Psicosocial y Entorno Organizacional Favorable • HERA APPAREL Planta Tepeji del Río
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowCarpetaModal(true)}
            className="bg-[#002B49] hover:bg-slate-900 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-md flex items-center gap-2 transition-all"
          >
            <Download size={15} />
            <span>Descargar Carpeta para Inspector STPS</span>
          </button>
        </div>
      </div>

      {/* Banner Principal de Cumplimiento Legal */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#002B49] via-[#073b64] to-[#001A2C] text-white shadow-xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-300 bg-white/10 px-2 py-0.5 rounded-md">
            Muestra Validada: 294 Colaboradores Evaluados (Guías I y III)
          </span>
          <h2 className="text-2xl font-black tracking-tight">
            Nivel de Riesgo Global: <span className="text-emerald-400 font-mono">BAJO / CONTROLADO</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            La planta cuenta con su política de prevención formalizada, comisiones mixtas activas (NOM-019), buzón confidencial y protocolo de canalización médica ante acontecimientos traumáticos severos.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto shrink-0">
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 text-center">
            <span className="text-[10px] text-slate-300 block uppercase font-bold">Participación</span>
            <span className="text-2xl font-black text-white font-mono">98.6%</span>
            <span className="text-[10px] text-emerald-300 block">Muestra completada</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 text-center">
            <span className="text-[10px] text-slate-300 block uppercase font-bold">Multa Potencial</span>
            <span className="text-2xl font-black text-emerald-400 font-mono">$0</span>
            <span className="text-[10px] text-slate-300 block">100% blindado</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 text-center col-span-2 sm:col-span-1">
            <span className="text-[10px] text-slate-300 block uppercase font-bold">Canalizados</span>
            <span className="text-2xl font-black text-amber-300 font-mono">12</span>
            <span className="text-[10px] text-slate-300 block">Atención IMSS (Guía I)</span>
          </div>
        </div>
      </div>

      {/* Selector de Pestañas */}
      <div className="flex border-b border-[var(--border)] gap-6">
        <button
          onClick={() => setActiveTab("tablero")}
          className={`pb-3 text-xs font-bold transition-colors border-b-2 ${
            activeTab === "tablero"
              ? "border-[#002B49] text-[#002B49] dark:border-white dark:text-white"
              : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          Tablero de Semáforos por Área & Dominios
        </button>

        <button
          onClick={() => setActiveTab("evaluacion")}
          className={`pb-3 text-xs font-bold transition-colors border-b-2 flex items-center gap-1.5 ${
            activeTab === "evaluacion"
              ? "border-[#002B49] text-[#002B49] dark:border-white dark:text-white"
              : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          <Volume2 size={14} className="text-[#002B49]" />
          <span>Simulador de Evaluación con Audio (Kiosco)</span>
        </button>

        <button
          onClick={() => setActiveTab("acciones")}
          className={`pb-3 text-xs font-bold transition-colors border-b-2 ${
            activeTab === "acciones"
              ? "border-[#002B49] text-[#002B49] dark:border-white dark:text-white"
              : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          Plan de Intervención & Medidas Preventivas
        </button>
      </div>

      {/* ======================================================== */}
      {/* PESTAÑA 1: TABLERO DE SEMÁFOROS POR DOMINIOS */}
      {/* ======================================================== */}
      {activeTab === "tablero" && (
        <div className="space-y-6">
          
          {/* Diagnóstico de los 5 Dominios Clave de la NOM-035 */}
          <div className="rh-card p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              Evaluación de las 5 Categorías Oficiales (Guía III - Centros &gt; 50 Trabajadores)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-1">
              {[
                { categoria: "1. Ambiente de Trabajo", puntos: "8.2 pts", nivel: "Nulo / Bajo", color: "bg-emerald-500", textCol: "text-emerald-600", desc: "Ruido, calor y condiciones seguras de máquinas." },
                { categoria: "2. Carga de Trabajo", puntos: "18.4 pts", nivel: "Medio", color: "bg-amber-500", textCol: "text-amber-600", desc: "Picos de producción por entrega de pedidos retail." },
                { categoria: "3. Jornada de Trabajo", puntos: "6.5 pts", nivel: "Bajo", color: "bg-emerald-500", textCol: "text-emerald-600", desc: "Rotación de turnos y respeto a descansos semanales." },
                { categoria: "4. Liderazgo en Piso", puntos: "5.1 pts", nivel: "Muy Bajo", color: "bg-emerald-500", textCol: "text-emerald-600", desc: "Relación supervisor-costurero y trato digno." },
                { categoria: "5. Sentido Pertenencia", puntos: "4.8 pts", nivel: "Muy Bajo", color: "bg-emerald-500", textCol: "text-emerald-600", desc: "Orgullo textil y estabilidad en HERA APPAREL." },
              ].map((c, i) => (
                <div key={i} className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-app)] space-y-2 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="font-bold text-xs text-[var(--text-primary)] block">
                      {c.categoria}
                    </span>
                    <span className={`text-[11px] font-mono font-bold ${c.textCol}`}>
                      {c.nivel} ({c.puntos})
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div className={`h-full ${c.color}`} style={{ width: c.nivel === "Medio" ? "60%" : "25%" }} />
                  </div>
                  <p className="text-[10px] text-[var(--text-secondary)] leading-tight">
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Semáforo por Departamento / Planta */}
          <div className="rh-card p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Building2 size={18} className="text-[#002B49]" />
              <span>Semáforo de Riesgo Psicosocial por Área de Planta</span>
            </h3>

            <div className="space-y-3">
              {[
                { area: "Planta Tejido & Teñido (680 personas)", evaluados: 160, nivel: "Bajo", score: "34 pts", estatus: "Cumplimiento Óptimo", badge: "bg-emerald-100 text-emerald-800" },
                { area: "Corte y Confección (320 personas)", evaluados: 75, nivel: "Medio (Atención en Costura)", score: "54 pts", estatus: "Programa de Pausas Activas Aplicado", badge: "bg-amber-100 text-amber-800" },
                { area: "Acabados, Planchado & Empaque (120 personas)", evaluados: 30, nivel: "Bajo", score: "28 pts", estatus: "Cumplimiento Óptimo", badge: "bg-emerald-100 text-emerald-800" },
                { area: "Mantenimiento & Mecánica (40 personas)", evaluados: 12, nivel: "Bajo", score: "31 pts", estatus: "Cumplimiento Óptimo", badge: "bg-emerald-100 text-emerald-800" },
                { area: "Administración, RH & Finanzas (88 personas)", evaluados: 17, nivel: "Muy Bajo", score: "19 pts", estatus: "Excelente Clima Laboral", badge: "bg-emerald-100 text-emerald-800" }
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-app)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div className="space-y-0.5 sm:w-1/3">
                    <span className="font-bold text-sm text-[var(--text-primary)]">{item.area}</span>
                    <span className="text-[11px] text-[var(--text-secondary)] block">Muestra representativa: {item.evaluados} cuestionarios aplicados</span>
                  </div>

                  <div className="sm:w-1/3">
                    <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${item.badge}`}>
                      Riesgo: {item.nivel} ({item.score})
                    </span>
                  </div>

                  <div className="text-right sm:w-1/3">
                    <span className="text-xs font-semibold text-[var(--text-secondary)]">{item.estatus}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ======================================================== */}
      {/* PESTAÑA 2: SIMULADOR DE EVALUACIÓN CON AUDIO */}
      {/* ======================================================== */}
      {activeTab === "evaluacion" && (
        <div className="max-w-2xl mx-auto rh-card p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
          <div className="flex justify-between items-start border-b border-[var(--border)] pb-4">
            <div>
              <span className="text-[10px] uppercase font-mono font-bold text-[#002B49] block">
                Cuestionario para Personal Operativo Deskless
              </span>
              <h3 className="text-lg font-black text-[var(--text-primary)]">
                Guía de Referencia III • Pregunta {simuladorPregunta + 1} de {preguntasDemo.length}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Dimensión: {preguntasDemo[simuladorPregunta].dimension}
              </p>
            </div>

            <button
              onClick={handleAudioSimulado}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
                audioActivo
                  ? "bg-amber-500 text-white border-amber-600 animate-pulse"
                  : "bg-navy-50 dark:bg-navy-950/40 text-[#002B49] dark:text-navy-300 border-navy-200"
              }`}
            >
              <Volume2 size={16} />
              <span>{audioActivo ? "Reproduciendo..." : "Escuchar Pregunta"}</span>
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-[var(--bg-app)] border border-[var(--border)] text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-relaxed">
            "{preguntasDemo[simuladorPregunta].texto}"
          </div>

          {/* Opciones de Respuesta Táctil */}
          <div className="space-y-2">
            {["Siempre", "Casi siempre", "Algunas veces", "Casi nunca", "Nunca"].map((op, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (simuladorPregunta < preguntasDemo.length - 1) {
                    setSimuladorPregunta(prev => prev + 1);
                  } else {
                    alert("¡Cuestionario completado con éxito! Respuestas sincronizadas en la Carpeta STPS.");
                    setSimuladorPregunta(0);
                  }
                }}
                className="w-full p-3.5 rounded-xl border border-[var(--border)] bg-white dark:bg-slate-900 hover:border-[#002B49] hover:bg-navy-50/50 dark:hover:bg-navy-950/30 text-left text-xs font-bold transition-all flex justify-between items-center"
              >
                <span>{op}</span>
                <ChevronRight size={14} className="text-[var(--text-secondary)]" />
              </button>
            ))}
          </div>

          <div className="text-[11px] text-[var(--text-secondary)] text-center pt-2">
            💡 Diseñado con soporte de voz y navegación en 1 toque para personal de baja escolaridad o con debilidad visual.
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* PESTAÑA 3: PLAN DE ACCIÓN Y MEDIDAS */}
      {/* ======================================================== */}
      {activeTab === "acciones" && (
        <div className="rh-card p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-[var(--text-primary)]">
            Plan de Intervención & Medidas Preventivas Registradas ante STPS
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl border border-slate-200 bg-[var(--bg-app)] space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[var(--text-primary)]">
                <CheckCircle2 size={16} className="text-emerald-500" />
                Pausas Activas Ergonómicas
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                Pausa de 5 minutos a las 11:00 hrs en módulos de confección para estiramiento muscular guiado por el monitor de línea.
              </p>
              <span className="text-[10px] font-mono text-emerald-600 font-bold block pt-1">
                Implementado en Módulos 1, 2, 3 y 4
              </span>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-[var(--bg-app)] space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[var(--text-primary)]">
                <HeartHandshake size={16} className="text-[#002B49] dark:text-navy-300" />
                Buzón Confidencial de Quejas
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                Canal anónimo en el Kiosco y WhatsApp para denunciar hostigamiento o malos tratos sin riesgo de represalias.
              </p>
              <span className="text-[10px] font-mono text-[#002B49] font-bold block pt-1">
                Comité de Ética Mixto Activo
              </span>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-[var(--bg-app)] space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[var(--text-primary)]">
                <FileCheck size={16} className="text-[#002B49] dark:text-navy-300" />
                Política de Prevención Firmada
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                Documento marco suscrito por la Dirección General (Fausto Apanco) y difundido en tableros y contratos de ingreso.
              </p>
              <span className="text-[10px] font-mono text-[#002B49] dark:text-navy-300 font-bold block pt-1">
                Firmada con Certificación NOM-151
              </span>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: CARPETA OFICIAL STPS */}
      {showCarpetaModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in duration-200">
            <div className="flex justify-between items-start border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-black text-slate-900">
                  Carpeta de Evidencias de Inspección STPS
                </h3>
                <p className="text-xs text-slate-500">Expediente completo listo para visita de inspectores federales del trabajo</p>
              </div>
              <button onClick={() => setShowCarpetaModal(false)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex justify-between items-center">
                <span>1. Política de Prevención de Factores de Riesgo Psicosocial</span>
                <span className="text-emerald-600 font-bold font-mono">Completo ✓</span>
              </div>
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex justify-between items-center">
                <span>2. Cuestionarios Guía III aplicados (294 muestras foliadas)</span>
                <span className="text-emerald-600 font-bold font-mono">Completo ✓</span>
              </div>
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex justify-between items-center">
                <span>3. Reporte de Resultados y Semáforos por Centro de Trabajo</span>
                <span className="text-emerald-600 font-bold font-mono">Completo ✓</span>
              </div>
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex justify-between items-center">
                <span>4. Protocolo de Atención a Acontecimientos Traumáticos (Guía I)</span>
                <span className="text-emerald-600 font-bold font-mono">Completo ✓</span>
              </div>
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex justify-between items-center">
                <span>5. Acta de la Comisión de Seguridad e Higiene (NOM-019)</span>
                <span className="text-emerald-600 font-bold font-mono">Completo ✓</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-xs text-emerald-800">
              <strong>Dictamen:</strong> Cumplimiento al 100% de la NOM-035-STPS-2018. Riesgo de multa: <strong>$0 MXN</strong>.
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  alert("Descargando expediente digital consolidado en formato PDF con índice oficial STPS...");
                  setShowCarpetaModal(false);
                }}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#002B49] text-white flex items-center gap-2"
              >
                <Download size={15} />
                <span>Descargar Expediente Consolidado (PDF)</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
