"use client";

import { useState, useMemo } from "react";
import { useHeraStore, EmpleadoHera } from "@/lib/store/hera-store";
import { 
  QrCode, 
  Smartphone, 
  FileText, 
  Calendar, 
  Award, 
  Clock, 
  Download, 
  Send, 
  CheckCircle2, 
  ArrowLeft, 
  Printer, 
  ShieldCheck, 
  Sparkles, 
  AlertCircle, 
  ChevronRight, 
  UserCheck, 
  Users, 
  X,
  Volume2,
  RefreshCw,
  ExternalLink,
  Zap
} from "lucide-react";

interface MockEmployee {
  id: string;
  name: string;
  puesto: string;
  depto: string;
  turno: string;
  nss: string;
  rfc: string;
  curp: string;
  antiguedad: string;
  salarioDiario: number;
  diasVacacionesTotales: number;
  diasVacacionesTomados: number;
  bonoAsistenciaEstatus: "Calificado" | "En Riesgo" | "No Aplica";
  foto: string;
}

function empleadoHeraToMock(e: EmpleadoHera): MockEmployee {
  return {
    id: e.id,
    name: e.name,
    puesto: e.puesto,
    depto: e.depto,
    turno: e.turno,
    nss: e.nss,
    rfc: e.rfc,
    curp: e.curp,
    antiguedad: e.hireDate ? `Ingreso: ${e.hireDate}` : "2 años, 4 meses",
    salarioDiario: Number(e.salarioDiario) || 480,
    diasVacacionesTotales: e.diasVacacionesTotales || 14,
    diasVacacionesTomados: e.diasVacacionesTomados || 4,
    bonoAsistenciaEstatus: e.bonoAsistenciaEstatus || "Calificado",
    foto: e.photoUrl || "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250"
  };
}

const DEMO_EMPLOYEES: MockEmployee[] = [
  {
    id: "EMP-004",
    name: "María Elena Torres Vega",
    puesto: "Costurera Overlock 5 Hilos",
    depto: "Corte y Confección (Módulo 3)",
    turno: "Matutino (06:00 - 14:00 hrs)",
    nss: "73645102938",
    rfc: "TORM940722P10",
    curp: "TORM940722MDFRRN02",
    antiguedad: "2 años, 4 meses",
    salarioDiario: 480,
    diasVacacionesTotales: 14,
    diasVacacionesTomados: 4,
    bonoAsistenciaEstatus: "Calificado",
    foto: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250"
  },
  {
    id: "EMP-001",
    name: "Carlos Mendoza Silva",
    puesto: "Técnico Químico de Teñido",
    depto: "Planta Tejido y Teñido",
    turno: "Matutino (07:00 - 15:00 hrs)",
    nss: "12948201923",
    rfc: "MESC920412H89",
    curp: "MESC920412HDFLVL09",
    antiguedad: "4 años, 1 mes",
    salarioDiario: 580,
    diasVacacionesTotales: 18,
    diasVacacionesTomados: 6,
    bonoAsistenciaEstatus: "Calificado",
    foto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
  },
  {
    id: "EMP-003",
    name: "Roberto Hernández Ríos",
    puesto: "Operario Polivalente Recta y Overlock",
    depto: "Corte y Confección (Módulo 2)",
    turno: "Vespertino (14:00 - 21:30 hrs)",
    nss: "83746201928",
    rfc: "HERR900115K44",
    curp: "HERR900115HDFRNS04",
    antiguedad: "5 años, 8 meses",
    salarioDiario: 750,
    diasVacacionesTotales: 20,
    diasVacacionesTomados: 8,
    bonoAsistenciaEstatus: "En Riesgo",
    foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250"
  }
];

export default function KioscoPage() {
  const { empleados, modo: modoDatos } = useHeraStore();
  const [modo, setModo] = useState<"kiosco" | "whatsapp">("kiosco");

  const listaEmpleados = useMemo(() => {
    if (empleados && empleados.length > 0) {
      return empleados.map(empleadoHeraToMock);
    }
    return DEMO_EMPLOYEES;
  }, [empleados]);

  const [selectedEmpId, setSelectedEmpId] = useState<string>("");
  const selectedEmp = useMemo(() => {
    return listaEmpleados.find((e) => e.id === selectedEmpId) || listaEmpleados[0] || DEMO_EMPLOYEES[0];
  }, [listaEmpleados, selectedEmpId]);

  // Cálculos dinámicos del recibo CFDI según el colaborador seleccionado
  const desgloseNomina = useMemo(() => {
    const sDiario = Number(selectedEmp.salarioDiario) || 480;
    const sueldoBase = sDiario * 6;
    const septimoDia = sDiario;
    const bonoAsistencia = 500;
    const premioPuntualidad = 350;
    const totalPercepciones = sueldoBase + septimoDia + bonoAsistencia + premioPuntualidad;

    // Deducciones estándar y proporcionales
    let imss = 124.50;
    let isr = 315.50;
    let sindicato = 33.60;

    if (Math.abs(sDiario - 480) > 1) {
      const factor = sDiario / 480;
      imss = Number((124.50 * factor).toFixed(2));
      const baseGravable = sueldoBase + septimoDia;
      if (baseGravable > 10000) {
        isr = Number((baseGravable * 0.16).toFixed(2));
      } else {
        isr = Number((315.50 * factor).toFixed(2));
      }
      sindicato = Number((sueldoBase * 0.01).toFixed(2));
    }

    const totalDeducciones = imss + isr + sindicato;
    const neto = totalPercepciones - totalDeducciones;

    return {
      sueldoBase,
      septimoDia,
      bonoAsistencia,
      premioPuntualidad,
      totalPercepciones,
      imss,
      isr,
      sindicato,
      totalDeducciones,
      neto
    };
  }, [selectedEmp]);

  const [activeModal, setActiveModal] = useState<"recibo" | "vacaciones" | "constancia" | "bono" | "dc3" | null>(null);

  // Estado del chat de WhatsApp
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "bot"; text: string; time: string; attachment?: string }>>([
    {
      sender: "bot",
      text: "👋 ¡Hola, María Elena! Bienvenido(a) al Asistente RH de HERA APPAREL.\n\nElige una opción escribiendo el número:\n\n1️⃣ Recibo de nómina semanal\n2️⃣ Saldo de vacaciones\n3️⃣ Estatus de mi Bono de Asistencia ($500)\n4️⃣ Constancia laboral IMSS\n5️⃣ Solicitar cambio de turno",
      time: "10:14"
    }
  ]);
  const [isBotTyping, setIsBotTyping] = useState(false);

  const handleWhatsAppAction = (opcion: number) => {
    let userText = "";
    let botReply = "";
    let attachment: string | undefined = undefined;

    switch (opcion) {
      case 1:
        userText = "1. Ver recibo de nómina";
        botReply = `📄 Aquí tienes tu recibo timbrado de la Semana 44 (28 Oct - 03 Nov 2026):\n\n💰 Sueldo Base (6 días): $${desgloseNomina.sueldoBase.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n📅 Séptimo Día: $${desgloseNomina.septimoDia.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n✨ Bono Asistencia: $500.00\n⏱️ Puntualidad: $350.00\n🔻 Retenciones IMSS/ISR: -$${desgloseNomina.totalDeducciones.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n💵 **Neto a Pagar: $${desgloseNomina.neto.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN**\n\nDispersado en tu cuenta BBVA terminación 1029.`;
        attachment = `Recibo_Nomina_Sem44_${selectedEmp.name.split(" ")[0]}.pdf`;
        break;
      case 2:
        userText = "2. Saldo de vacaciones";
        botReply = "🏖️ Tu saldo actual de **Vacaciones Dignas (LFT 2026)**:\n\n• Antigüedad: 2 años, 4 meses\n• Días correspondientes: 14 días\n• Días disfrutados: 4 días\n• **Días disponibles: 10 días hábiles**\n\n¿Deseas solicitar días? Escribe 'Solicitar' y las fechas.";
        break;
      case 3:
        userText = "3. Estatus de Bono de Asistencia";
        botReply = "🎯 **Estatus de Bono Quincenal ($500 MXN)**:\n\n✅ Días laborados: 10 / 10\n✅ Retardos: 0\n✅ Incidencias: 0\n\n🎉 ¡Felicidades! Tienes tu bono asegurado para la nómina de este viernes.";
        break;
      case 4:
        userText = "4. Constancia laboral";
        botReply = "📑 He generado tu **Constancia Laboral Oficial con Código QR y Sello Digital** para trámites de guardería IMSS, banco o crédito FONACOT.";
        attachment = "Constancia_Laboral_HERA_MariaElena.pdf";
        break;
      case 5:
        userText = "5. Cambio de turno";
        botReply = "🔄 Para cambio de turno, recuerda que tu compañero de relevo debe tener acreditación en la máquina Overlock 5 Hilos. Tu solicitud fue enviada a la supervisora Ana Luisa para validación.";
        break;
    }

    const time = new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });

    setChatMessages(prev => [...prev, { sender: "user", text: userText, time }]);
    setIsBotTyping(true);

    setTimeout(() => {
      setChatMessages(prev => [
        ...prev, 
        { sender: "bot", text: botReply, time, attachment }
      ]);
      setIsBotTyping(false);
    }, 700);
  };

  return (
    <div className="max-w-7xl mx-auto py-2">
      <div className="space-y-6 no-print">
        {/* Header General del Módulo */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[var(--border)] pb-6 gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Portal del Operario Deskless & Kiosco QR
            </h1>
            <span className="text-[11px] font-mono font-bold bg-emerald-600 text-white px-2.5 py-0.5 rounded-full shadow-sm">
              Cero Filas en RH
            </span>
          </div>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Autoservicio para 1,248 operarios de planta: Terminal táctil en comedor y bot de WhatsApp 24/7 sin descargar apps
          </p>
        </div>

        {/* Selector de Modo: Kiosco Táctil vs WhatsApp */}
        <div className="flex items-center p-1 rounded-xl bg-[var(--bg-app)] border border-[var(--border)] shadow-sm">
          <button
            onClick={() => setModo("kiosco")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              modo === "kiosco"
                ? "bg-[#002B49] text-white shadow-md"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <QrCode size={15} />
            <span>Terminal Kiosco Táctil</span>
          </button>

          <button
            onClick={() => setModo("whatsapp")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              modo === "whatsapp"
                ? "bg-emerald-600 text-white shadow-md"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Smartphone size={15} />
            <span>Simulador WhatsApp Móvil</span>
          </button>
        </div>
      </div>

      {/* Selector Rápido de Colaborador Demo */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[var(--bg-app)] p-3 rounded-2xl border border-[var(--border)]">
        <div className="flex items-center gap-2">
          <UserCheck size={16} className="text-[#002B49] dark:text-navy-300" />
          <span className="text-xs font-bold text-[var(--text-primary)]">
            Simular Escaneo de Gafete PVC:
          </span>
          {modoDatos === "muestreo" && (
            <span className="flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-navy-50 text-[#002B49] dark:bg-navy-950 dark:text-navy-300 border border-navy-200 dark:border-navy-800">
              <Zap size={10} /> Muestreo ({listaEmpleados.length})
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {listaEmpleados.slice(0, 6).map((emp) => (
            <button
              key={emp.id}
              onClick={() => setSelectedEmpId(emp.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                selectedEmp.id === emp.id
                  ? "bg-[#002B49] text-white shadow-md ring-2 ring-navy-400"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <img src={emp.foto} alt={emp.name} className="w-5 h-5 rounded-full object-cover" />
              <span>{emp.name.split(" ")[0]} ({emp.id})</span>
            </button>
          ))}
        </div>
      </div>

      {/* ======================================================== */}
      {/* VISTA A: TERMINAL KIOSCO TÁCTIL (PANTALLA DE COMEDOR) */}
      {/* ======================================================== */}
      {modo === "kiosco" && (
        <div className="bg-white text-[#002B49] rounded-3xl border border-[#E2E8F0] shadow-[0_1px_2px_rgba(0,43,73,0.04),0_12px_32px_-12px_rgba(0,43,73,0.12)] overflow-hidden">

          {/* Franja de marca superior */}
          <div className="h-1.5 bg-[#002B49]" />

          <div className="p-6 md:p-8 space-y-8">

            {/* Cabecera del Colaborador */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 pb-6 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-4 min-w-0">
                <div className="relative shrink-0">
                  <img
                    src={selectedEmp.foto}
                    alt={selectedEmp.name}
                    className="w-16 h-16 rounded-2xl object-cover ring-2 ring-[#002B49]/10 shadow-[0_4px_12px_-4px_rgba(0,43,73,0.15)]"
                  />
                  <span className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#002B49] text-white flex items-center justify-center ring-[3px] ring-white shadow-xs">
                    <ShieldCheck size={12} />
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-bold block">
                    Colaborador identificado por gafete QR
                  </span>
                  <h2 className="text-xl md:text-2xl font-black tracking-tight text-[#002B49] truncate">
                    {selectedEmp.name}
                  </h2>
                  <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#002B49]/[0.08] text-[#002B49]">
                      {selectedEmp.id}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md border border-[#E2E8F0] text-slate-700 bg-slate-50">
                      {selectedEmp.puesto}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md border border-[#E2E8F0] text-slate-700 bg-slate-50">
                      {selectedEmp.depto}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-4 py-2.5 rounded-2xl bg-slate-50/80 border border-[#E2E8F0] shadow-xs text-right self-end sm:self-auto shrink-0">
                <span className="text-[10px] text-slate-500 block uppercase tracking-[0.14em] font-bold">
                  Terminal activa
                </span>
                <span className="text-xs font-bold text-[#002B49] flex items-center gap-1.5 justify-end mt-0.5">
                  <span className="relative flex w-2 h-2">
                    <span className="absolute inset-0 rounded-full bg-[#002B49]/40 animate-ping" />
                    <span className="relative w-2 h-2 rounded-full bg-[#002B49]" />
                  </span>
                  Kiosco Comedor Planta 1
                </span>
              </div>
            </div>

            {/* 6 Tarjetas Táctiles Principales de Autoservicio */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {([
                { modal: "recibo" as const, icon: FileText, badge: "Semana 44 lista", title: "Recibos de Nómina CFDI", desc: "Consulta tu desglose semanal, timbrado del SAT y descarga en PDF o envía a tu WhatsApp.", cta: "Ver mi recibo" },
                { modal: "vacaciones" as const, icon: Calendar, badge: `${selectedEmp.diasVacacionesTotales - selectedEmp.diasVacacionesTomados} días disponibles`, title: "Saldo de Vacaciones LFT", desc: "Reforma de Vacaciones Dignas: consulta días acumulados por antigüedad y solicita fechas.", cta: "Consultar y solicitar" },
                { modal: "bono" as const, icon: Sparkles, badge: "$500 quincenal", title: "Bono de Asistencia Perfecta", desc: "Monitorea tus checadas sin retardo para asegurar tu incentivo de puntualidad de la quincena.", cta: "Ver mi progreso" },
                { modal: "constancia" as const, icon: Printer, badge: "Firma digital", title: "Constancia Laboral IMSS", desc: "Genera al instante tu carta membretada para trámites de guardería IMSS, banco o Infonavit.", cta: "Imprimir / descargar" },
                { modal: "dc3" as const, icon: Award, badge: "Acreditación STPS", title: "Mis Certificados STPS (DC-3)", desc: "Consulta tus constancias de habilidades laborales oficiales para tu escalafón y currículum.", cta: "Ver mis constancias" },
              ]).map(({ modal, icon: Icon, badge, title, desc, cta }) => (
                <button
                  key={modal}
                  onClick={() => setActiveModal(modal)}
                  className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs hover:border-[#002B49] hover:shadow-lg transition-all duration-200 active:scale-[0.98] text-left group flex flex-col justify-between space-y-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002B49]"
                >
                  <div className="flex justify-between items-start gap-3 w-full">
                    <div className="w-12 h-12 rounded-xl bg-[#002B49]/[0.06] text-[#002B49] ring-1 ring-inset ring-[#002B49]/10 flex items-center justify-center transition-colors duration-200 group-hover:bg-[#002B49] group-hover:text-white">
                      <Icon size={22} strokeWidth={1.75} />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-50 border border-[#E2E8F0] text-[#002B49] whitespace-nowrap">
                      {badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold tracking-tight text-[#002B49] group-hover:text-[#003456]">
                      {title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-slate-600 mt-1.5">
                      {desc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E2E8F0] text-xs font-bold text-[#002B49] flex items-center gap-1 w-full">
                    <span>{cta}</span>
                    <ChevronRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </button>
              ))}

              {/* Opción 6: Intercambio de Turnos (requiere supervisor) */}
              <div className="p-6 rounded-2xl bg-slate-50/60 border border-dashed border-[#CBD5E1] flex flex-col justify-between space-y-5">
                <div className="flex justify-between items-start gap-3 w-full">
                  <div className="w-12 h-12 rounded-xl bg-white text-slate-400 ring-1 ring-inset ring-[#E2E8F0] flex items-center justify-center">
                    <Clock size={22} strokeWidth={1.75} />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-[#E2E8F0] text-slate-500 whitespace-nowrap">
                    Módulo 3 Confección
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-bold tracking-tight text-slate-800">
                    Intercambio de Turno
                  </h3>
                  <p className="text-[13px] leading-relaxed text-slate-500 mt-1.5">
                    Solicita relevo con un compañero certificado en Overlock 5 Hilos para no perder tu bono.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E2E8F0] text-xs font-semibold text-slate-500 flex items-center gap-1.5 w-full">
                  <UserCheck size={14} className="text-[#002B49]" />
                  <span>Requiere autorización de supervisor</span>
                </div>
              </div>
            </div>

            {/* Pie de Pantalla del Kiosco */}
            <div className="pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row justify-between items-center text-xs text-slate-600 gap-2">
              <span>Para soporte o aclaraciones, el departamento de RH atiende de 08:00 a 17:00 hrs.</span>
              <span className="font-bold tracking-wide text-[#002B49]">HERA APPAREL · Tepeji del Río, Hgo.</span>
            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* VISTA B: SIMULADOR DE WHATSAPP BUSINESS API (MÓVIL) */}
      {/* ======================================================== */}
      {modo === "whatsapp" && (
        <div className="max-w-md mx-auto bg-slate-900 rounded-[40px] p-4 shadow-2xl border-4 border-slate-800">
          
          {/* Pantalla del Teléfono */}
          <div className="bg-[#0b141a] rounded-[32px] overflow-hidden flex flex-col h-[650px] shadow-inner border border-slate-800">
            
            {/* Header de WhatsApp */}
            <div className="bg-[#202c33] text-white p-3.5 flex items-center justify-between border-b border-slate-700/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#002B49] border border-white/20 flex items-center justify-center font-black text-xs text-white">
                  HA
                </div>
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-sm">
                    <span>RH HERA APPAREL</span>
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[9px] font-black">✓</span>
                  </div>
                  <span className="text-[11px] text-emerald-400">Cuenta de empresa oficial</span>
                </div>
              </div>
            </div>

            {/* Cuerpo de Mensajes */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[radial-gradient(#1f2c34_1px,transparent_1px)] [background-size:16px_16px] text-xs">
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl whitespace-pre-line ${
                      msg.sender === "user"
                        ? "bg-[#005c4b] text-white rounded-tr-none"
                        : "bg-[#202c33] text-slate-100 rounded-tl-none border border-slate-700/40"
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>

                    {/* Archivo adjunto simulado */}
                    {msg.attachment && (
                      <div className="mt-2.5 p-2 rounded-xl bg-black/30 border border-white/10 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 overflow-hidden">
                          <FileText size={16} className="text-rose-400 shrink-0" />
                          <span className="font-mono text-[10px] text-white truncate">{msg.attachment}</span>
                        </div>
                        <button className="bg-emerald-600 hover:bg-emerald-500 text-white p-1 rounded-lg shrink-0">
                          <Download size={12} />
                        </button>
                      </div>
                    )}

                    <span className="text-[9px] text-slate-400 block text-right mt-1">
                      {msg.time} {msg.sender === "user" && "✓✓"}
                    </span>
                  </div>
                </div>
              ))}

              {isBotTyping && (
                <div className="flex items-center gap-1.5 text-slate-400 text-xs italic bg-[#202c33] px-3 py-1.5 rounded-xl w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce delay-100"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce delay-200"></span>
                  <span>Escribiendo...</span>
                </div>
              )}
            </div>

            {/* Botones de Respuesta Rápida */}
            <div className="p-2.5 bg-[#202c33] border-t border-slate-700/50 space-y-1.5">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold block text-center">
                Respuestas Rápidas Disponibles
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => handleWhatsAppAction(1)}
                  className="bg-[#111b21] hover:bg-[#222e35] text-slate-200 p-2 rounded-xl text-[11px] font-bold text-left flex items-center gap-1.5 border border-slate-700"
                >
                  <span>1️⃣</span> Recibo de Nómina
                </button>
                <button
                  onClick={() => handleWhatsAppAction(2)}
                  className="bg-[#111b21] hover:bg-[#222e35] text-slate-200 p-2 rounded-xl text-[11px] font-bold text-left flex items-center gap-1.5 border border-slate-700"
                >
                  <span>2️⃣</span> Vacaciones
                </button>
                <button
                  onClick={() => handleWhatsAppAction(3)}
                  className="bg-[#111b21] hover:bg-[#222e35] text-slate-200 p-2 rounded-xl text-[11px] font-bold text-left flex items-center gap-1.5 border border-slate-700"
                >
                  <span>3️⃣</span> Bono Asistencia ($500)
                </button>
                <button
                  onClick={() => handleWhatsAppAction(4)}
                  className="bg-[#111b21] hover:bg-[#222e35] text-slate-200 p-2 rounded-xl text-[11px] font-bold text-left flex items-center gap-1.5 border border-slate-700"
                >
                  <span>4️⃣</span> Constancia IMSS
                </button>
              </div>
            </div>

          </div>

        </div>
      )}
      </div>

      {/* ======================================================== */}
      {/* MODALES TÁCTILES DEL KIOSCO */}
      {/* ======================================================== */}
      
      {/* MODAL 1: RECIBO DE NÓMINA CFDI */}
      {activeModal === "recibo" && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 print-modal-container">
          <div 
            id="recibo-cfdi-print"
            className="bg-white text-slate-900 rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in duration-200"
          >
            {/* Header del Recibo CFDI */}
            <div className="flex justify-between items-start border-b border-slate-200 pb-4">
              <div className="flex items-center gap-3">
                <img 
                  src="/logo-hera-clean.png" 
                  alt="Hera Apparel Logo" 
                  className="w-12 h-12 object-contain rounded-xl p-1 border border-slate-200 bg-white shrink-0 shadow-sm" 
                />
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    Recibo de Nómina Semanal • CFDI 4.0
                  </h3>
                  <p className="text-xs text-slate-500 font-mono">
                    HERA APPAREL S.A. DE C.V. • RFC: HAP980415XYZ • Tepeji del Río, Hgo.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 no-print"
              >
                <X size={20} />
              </button>
            </div>

            {/* Datos del Trabajador */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 bg-slate-50 rounded-xl text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-500 block">Empleado:</span>
                <strong className="text-slate-900">{selectedEmp.name}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">NSS:</span>
                <strong className="text-slate-900">{selectedEmp.nss}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Periodo:</span>
                <strong className="text-slate-900">Sem 44 / 2026</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Puesto:</span>
                <strong className="text-slate-900">{selectedEmp.puesto}</strong>
              </div>
            </div>

            {/* Desglose Percepciones vs Deducciones */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2 border border-slate-200 p-3 rounded-xl bg-white">
                <span className="font-bold text-slate-800 uppercase tracking-wider text-[11px] block border-b border-slate-100 pb-1 text-emerald-600">
                  Percepciones (+)
                </span>
                <div className="flex justify-between">
                  <span>Sueldo Base (6 días)</span>
                  <strong className="font-mono tabular-nums font-bold text-slate-900">
                    ${desgloseNomina.sueldoBase.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Séptimo Día Proporcional</span>
                  <strong className="font-mono tabular-nums font-bold text-slate-900">
                    ${desgloseNomina.septimoDia.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </strong>
                </div>
                <div className="flex justify-between text-emerald-600">
                  <span>Bono Asistencia Perfecta</span>
                  <strong className="font-mono tabular-nums font-bold">
                    +${desgloseNomina.bonoAsistencia.toFixed(2)}
                  </strong>
                </div>
                <div className="flex justify-between text-emerald-600">
                  <span>Premio de Puntualidad</span>
                  <strong className="font-mono tabular-nums font-bold">
                    +${desgloseNomina.premioPuntualidad.toFixed(2)}
                  </strong>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-1 text-slate-700 font-bold">
                  <span>Total Percepciones</span>
                  <strong className="font-mono tabular-nums">
                    ${desgloseNomina.totalPercepciones.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </strong>
                </div>
              </div>

              <div className="space-y-2 border border-slate-200 p-3 rounded-xl bg-white">
                <span className="font-bold text-slate-800 uppercase tracking-wider text-[11px] block border-b border-slate-100 pb-1 text-rose-600">
                  Deducciones (-)
                </span>
                <div className="flex justify-between">
                  <span>IMSS Cuota Obrera</span>
                  <strong className="font-mono tabular-nums text-slate-900">
                    -${desgloseNomina.imss.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>ISR Retención LISR</span>
                  <strong className="font-mono tabular-nums text-slate-900">
                    -${desgloseNomina.isr.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Cuota Sindical (1%)</span>
                  <strong className="font-mono tabular-nums text-slate-900">
                    -${desgloseNomina.sindicato.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </strong>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-1 text-slate-700 font-bold">
                  <span>Total Retenciones</span>
                  <strong className="font-mono tabular-nums text-rose-600">
                    -${desgloseNomina.totalDeducciones.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </strong>
                </div>
              </div>
            </div>

            {/* Total Neto */}
            <div className="p-4 rounded-xl bg-[#002B49] text-white flex justify-between items-center shadow-sm">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-200 block font-semibold">Neto Depositado en Cuenta</span>
                <span className="text-2xl font-black font-mono tabular-nums text-white">
                  ${desgloseNomina.neto.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN
                </span>
              </div>
              <div className="text-right">
                <span className="text-[11px] font-mono text-white bg-white/15 px-3 py-1 rounded-lg block font-semibold border border-white/20">
                  UUID: 8F4B-912A-44C1-90F2
                </span>
                <span className="text-[9px] text-slate-400 font-mono mt-0.5 block">
                  Dispersión BBVA • Cuenta terminación 1029
                </span>
              </div>
            </div>

            {/* Timbre Fiscal Digital para Impresión Oficial */}
            <div className="border-t border-slate-200 pt-3 flex items-center justify-between text-[10px] text-slate-500 font-mono">
              <div className="space-y-0.5">
                <div><strong>Certificado SAT:</strong> 00001000000508934211 • <strong>Fecha Timbrado:</strong> 2026-11-04T12:00:00</div>
                <div className="truncate max-w-md"><strong>Sello Digital CFDI:</strong> MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA3f7w8K</div>
              </div>
              <div className="text-right font-bold text-slate-700">
                CFDI Nómina 1.2 SAT
              </div>
            </div>

            {/* Botones de Acción */}
            <div className="flex justify-end gap-3 pt-2 no-print">
              <button
                onClick={() => {
                  alert("Enviando recibo al WhatsApp del colaborador registrado...");
                  setActiveModal(null);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] transition-all text-white flex items-center gap-2 cursor-pointer shadow-sm hover:shadow"
              >
                <Smartphone size={15} />
                <span>Enviar a mi WhatsApp</span>
              </button>
              <button
                onClick={() => {
                  window.print();
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#002B49] hover:bg-slate-900 active:scale-[0.98] transition-all text-white flex items-center gap-2 cursor-pointer shadow-sm hover:shadow"
              >
                <Printer size={15} />
                <span>Imprimir Recibo</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: VACACIONES DIGNAS */}
      {activeModal === "vacaciones" && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in duration-200">
            <div className="flex justify-between items-start border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-black text-slate-900">
                  Saldo de Vacaciones Dignas (LFT)
                </h3>
                <p className="text-xs text-slate-500">
                  {selectedEmp.name} • Antigüedad: {selectedEmp.antiguedad}
                </p>
              </div>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Por Ley</span>
                <span className="text-2xl font-black font-mono text-slate-900">{selectedEmp.diasVacacionesTotales}</span>
                <span className="text-[10px] text-slate-400 block">Días anuales</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Disfrutados</span>
                <span className="text-2xl font-black font-mono text-rose-600">{selectedEmp.diasVacacionesTomados}</span>
                <span className="text-[10px] text-slate-400 block">Días tomados</span>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300">
                <span className="text-[10px] text-emerald-700 uppercase font-bold block">Disponibles</span>
                <span className="text-2xl font-black font-mono text-emerald-600">
                  {selectedEmp.diasVacacionesTotales - selectedEmp.diasVacacionesTomados}
                </span>
                <span className="text-[10px] text-emerald-700 block">Días hábiles</span>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <label className="font-bold text-slate-700 block">Solicitar Días de Descanso:</label>
              <div className="grid grid-cols-2 gap-2">
                <input type="date" className="p-2 border border-slate-300 rounded-lg text-xs" />
                <input type="date" className="p-2 border border-slate-300 rounded-lg text-xs" />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button 
                onClick={() => {
                  alert("Solicitud de vacaciones enviada a Sandra Sánchez (RH) y al supervisor de línea.");
                  setActiveModal(null);
                }}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-[#002B49] text-white"
              >
                Enviar Solicitud a RH
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: BONO DE ASISTENCIA */}
      {activeModal === "bono" && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in duration-200">
            <div className="flex justify-between items-start border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Sparkles size={18} className="text-amber-500" />
                  <span>Bono de Asistencia Perfecta</span>
                </h3>
                <p className="text-xs text-slate-500">Incentivo quincenal de $500.00 MXN en efectivo</p>
              </div>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-center space-y-1">
              <span className="text-xs text-emerald-800 font-bold uppercase">Estado de la Quincena Actual</span>
              <div className="text-3xl font-black text-emerald-600 font-mono">CALIFICADO ✓</div>
              <p className="text-xs text-emerald-700">
                Cumples con 10/10 días laborados sin retardos en checador biométrico.
              </p>
            </div>

            <div className="text-xs space-y-2 text-slate-600">
              <div className="flex justify-between border-b border-slate-100 pb-1">
                <span>Fecha de corte de checador:</span>
                <strong className="text-slate-900">Jueves 05 Nov 2026</strong>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1">
                <span>Dispersión en nómina:</span>
                <strong className="text-slate-900">Viernes 06 Nov 2026</strong>
              </div>
            </div>

            <button 
              onClick={() => setActiveModal(null)}
              className="w-full py-2.5 rounded-xl text-xs font-bold bg-[#002B49] text-white"
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      {/* MODAL 4: CONSTANCIA LABORAL */}
      {activeModal === "constancia" && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in duration-200">
            <div className="flex justify-between items-start border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-black text-slate-900">
                  Constancia Laboral Membretada
                </h3>
                <p className="text-xs text-slate-500">Documento con código QR de verificación y firma de RH</p>
              </div>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2 text-slate-700">
              <p>
                <strong>A QUIEN CORRESPONDA:</strong>
              </p>
              <p>
                Por medio de la presente se hace constar que el/la C. <strong>{selectedEmp.name}</strong>, con RFC <strong>{selectedEmp.rfc}</strong> y NSS <strong>{selectedEmp.nss}</strong>, labora en <strong>HERA APPAREL S.A. DE C.V.</strong> desempeñando el puesto de <strong>{selectedEmp.puesto}</strong> con contrato por tiempo indeterminado desde hace {selectedEmp.antiguedad}, percibiendo un salario diario de ${selectedEmp.salarioDiario.toFixed(2)} MXN.
              </p>
              <p className="text-[11px] text-slate-500 pt-2 font-mono">
                Folio Digital: CL-2026-{selectedEmp.id}-9912 • Válida para IMSS, INFONAVIT y Bancos.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  alert("Constancia enviada al WhatsApp del trabajador en PDF.");
                  setActiveModal(null);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white flex items-center gap-1.5"
              >
                <Smartphone size={14} />
                Enviar a WhatsApp
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#002B49] text-white flex items-center gap-1.5"
              >
                <Printer size={14} />
                Imprimir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: CONSTANCIAS STPS DC-3 */}
      {activeModal === "dc3" && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in duration-200">
            <div className="flex justify-between items-start border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-black text-slate-900">
                  Constancias de Competencias Laborales (Formato DC-3)
                </h3>
                <p className="text-xs text-slate-500">Acreditadas ante la Secretaría del Trabajo y Previsión Social</p>
              </div>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-2.5">
              {[
                { curso: "Seguridad en Maquinaria de Confección (NOM-004-STPS)", horas: 16, folio: "DC3-2025-NOM004-0192", fecha: "15/11/2025" },
                { curso: "Operación de Overlock 5 Hilos en Tejido Pesado", horas: 32, folio: "DC3-2026-OVL-0041", fecha: "20/03/2026" },
                { curso: "Control de Calidad Textil & Tolerancia AQL 2.5", horas: 20, folio: "DC3-2026-AQL-0088", fecha: "10/08/2026" }
              ].map((c, i) => (
                <div key={i} className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex justify-between items-center text-xs">
                  <div>
                    <strong className="text-slate-900 block">{c.curso}</strong>
                    <span className="text-[10px] text-slate-500 font-mono">Folio: {c.folio} • {c.horas} hrs</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                    Acreditado ✓
                  </span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setActiveModal(null)}
              className="w-full py-2.5 rounded-xl text-xs font-bold bg-[#002B49] text-white"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
