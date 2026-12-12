"use client";

import { useState } from "react";
import { useHeraStore, EmpleadoHera } from "@/lib/store/hera-store";
import { 
  Users, 
  Search, 
  Filter, 
  UserPlus, 
  X, 
  CheckCircle2, 
  Building2,
  FileText,
  User,
  Briefcase,
  ShieldCheck,
  CreditCard,
  Download,
  FileCheck,
  Mail,
  Shirt,
  Printer,
  History,
  QrCode,
  Award,
  Calendar,
  Sparkles,
  Zap,
  RotateCcw
} from "lucide-react";

type EmployeeItem = EmpleadoHera;

const initialEmployees: EmployeeItem[] = [
  { 
    id: "EMP-001", 
    name: "Carlos Mendoza Silva", 
    puesto: "Técnico Químico de Teñido", 
    depto: "Planta Tejido y Teñido", 
    rfc: "MESC920412H89", 
    curp: "MESC920412HDFLVL09", 
    nss: "12948201923", 
    salarioDiario: 580, 
    tipoContrato: "01 - Indeterminado", 
    banco: "BBVA México", 
    clabe: "012180015928371029", 
    status: "Activo", 
    hireDate: "15/01/2022",
    email: "carlos.mendoza@textilera.com.mx",
    avatarBg: "bg-[#002B49]",
    tallaCamisa: "Grande (G)",
    tallaCalzado: "27.5 MX",
    entregaEPP: "15/01/2026 (Batas + Botas Casquillo)",
    turno: "Matutino",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
  },
  { 
    id: "EMP-002", 
    name: "Ana Luisa Gómez Pérez", 
    puesto: "Analista de Recursos Humanos", 
    depto: "Administración y RH", 
    rfc: "GOGA881103M21", 
    curp: "GOGA881103MDFMNR01", 
    nss: "92837102938", 
    salarioDiario: 650, 
    tipoContrato: "01 - Indeterminado", 
    banco: "Banorte", 
    clabe: "072180009283710293", 
    status: "Activo", 
    hireDate: "01/03/2021",
    email: "ana.gomez@textilera.com.mx",
    avatarBg: "bg-[#2C6188]",
    tallaCamisa: "Mediana (M)",
    tallaCalzado: "24.0 MX",
    entregaEPP: "N/A (Oficina)",
    turno: "Administrativo",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250"
  },
  { 
    id: "EMP-003", 
    name: "Roberto Hernández Ríos", 
    puesto: "Supervisor de Corte", 
    depto: "Corte y Confección", 
    rfc: "HERR900115K44", 
    curp: "HERR900115HDFRNS04", 
    nss: "83746201928", 
    salarioDiario: 750, 
    tipoContrato: "01 - Indeterminado", 
    banco: "Santander", 
    clabe: "014180083746201928", 
    status: "Activo", 
    hireDate: "10/08/2020",
    email: "roberto.hernandez@textilera.com.mx",
    avatarBg: "bg-sky-600",
    tallaCamisa: "Mediana (M)",
    tallaCalzado: "28.0 MX",
    entregaEPP: "10/01/2026 (Chaleco + Botas)",
    turno: "Matutino",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250"
  },
  { 
    id: "EMP-004", 
    name: "María Elena Torres Vega", 
    puesto: "Costurera Industrial", 
    depto: "Corte y Confección", 
    rfc: "TORM940722P10", 
    curp: "TORM940722MDFRRN02", 
    nss: "73645102938", 
    salarioDiario: 380, 
    tipoContrato: "01 - Indeterminado", 
    banco: "Citibanamex", 
    clabe: "002180073645102938", 
    status: "Activo", 
    hireDate: "20/05/2023",
    email: "maria.torres@textilera.com.mx",
    avatarBg: "bg-emerald-600",
    tallaCamisa: "Chica (CH)",
    tallaCalzado: "23.5 MX",
    entregaEPP: "01/02/2026 (Filipina Textil)",
    turno: "Vespertino",
    photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250"
  },
];

export default function EmployeesPage() {
  const { empleados, agregarEmpleado, modo, restaurarDemo } = useHeraStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepto, setSelectedDepto] = useState("TODOS");
  const [showModal, setShowModal] = useState(false);
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<EmpleadoHera | null>(null);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Formulario Completo
  const [formData, setFormData] = useState({
    nombre: "",
    apellidoPaterno: "",
    apellidoMaterno: "",
    depto: "Planta Tejido y Teñido",
    puesto: "Operador de Tejido",
    tipoContrato: "01 - Tiempo Indeterminado",
    rfc: "",
    curp: "",
    nss: "",
    salarioDiario: 480,
    banco: "BBVA México",
    clabe: "",
    tallaCamisa: "Mediana (M)",
    tallaCalzado: "27.0 MX",
    turno: "Matutino" as "Matutino" | "Vespertino" | "Mixto" | "Administrativo"
  });

  const filteredEmployees = empleados.filter((emp) => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          emp.rfc.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          emp.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepto = selectedDepto === "TODOS" || emp.depto === selectedDepto;
    return matchesSearch && matchesDepto;
  });

  const handleCreateEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nombre || !formData.apellidoPaterno) return;

    const nuevo = agregarEmpleado({
      name: `${formData.nombre} ${formData.apellidoPaterno} ${formData.apellidoMaterno}`.trim(),
      puesto: formData.puesto,
      depto: formData.depto,
      rfc: formData.rfc || "XAXX010101000",
      curp: formData.curp || "AAAA010101HXXXXX00",
      nss: formData.nss || "12345678901",
      salarioDiario: Number(formData.salarioDiario) || 480,
      banco: formData.banco,
      clabe: formData.clabe || "012180015928371029",
      status: "Activo",
      hireDate: new Date().toLocaleDateString("es-MX"),
      email: `${formData.nombre.toLowerCase().replace(/\s+/g, ".")}@hera-apparel.com`,
      avatarBg: "bg-[#002B49]",
      tallaCamisa: formData.tallaCamisa,
      tallaCalzado: formData.tallaCalzado,
      entregaEPP: `${new Date().toLocaleDateString("es-MX")} (Dotación Inicial)`,
      turno: formData.turno,
      photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
    });

    setSelectedEmployee(nuevo);
    setShowModal(false);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 4000);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto py-2">
      {/* Toast Notification */}
      {showSuccessToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg animate-bounce">
          <CheckCircle2 size={20} />
          <span className="font-semibold text-sm">¡Empleado registrado con Historia de Colaborador y sincronizado en Dynamics AX!</span>
        </div>
      )}

      {/* Banner de Modo Muestreo Activo en Vivo */}
      {modo === "muestreo" && (
        <div className="bg-navy-50/70 dark:bg-navy-950/40 border border-navy-200 dark:border-navy-800 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-lg bg-[#002B49] text-white shadow-sm shrink-0">
              <Zap size={18} />
            </span>
            <div>
              <div className="text-xs font-bold text-[#002B49] dark:text-navy-200 flex items-center gap-2">
                <span>Modo Muestreo en Vivo Activo</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-navy-100 dark:bg-navy-900/60 text-[#002B49] dark:text-navy-300 font-extrabold border border-navy-300">
                  {empleados.length} Registros Cargados
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-navy-300/80">
                Visualizando colaboradores reales cargados para la sesión ejecutiva. Se reflejan en Kiosco, Organigrama y ROI Financiero.
              </p>
            </div>
          </div>
          <button
            onClick={() => restaurarDemo()}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-navy-200 dark:border-navy-700 text-[#002B49] dark:text-navy-200 hover:bg-slate-50 transition-colors shrink-0 cursor-pointer shadow-xs"
          >
            <RotateCcw size={13} />
            <span>Volver a Demo Base</span>
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Directorio & Historia del Colaborador</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Expedientes 360°, Gafetes de Planta, Matriz de Uniformes EPP y Cálculo de Prima Vacacional LFT
          </p>
        </div>

        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#002B49] hover:bg-[#003456] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md cursor-pointer"
        >
          <UserPlus size={18} />
          <span>Alta de Empleado Completa</span>
        </button>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-[var(--bg-card)] p-4 rounded-xl border border-[var(--border)]">
        {/* Search */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={18} />
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por Nombre, ID, RFC..."
            className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg pl-10 pr-4 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#002B49]"
          />
        </div>

        {/* Filter */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <Filter size={16} className="text-[var(--text-secondary)]" />
          <select 
            value={selectedDepto}
            onChange={(e) => setSelectedDepto(e.target.value)}
            className="bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-4 py-2 text-sm text-[var(--text-primary)] focus:outline-none"
          >
            <option value="TODOS">Todos los Departamentos</option>
            <option value="Planta Tejido y Teñido">Planta Tejido y Teñido</option>
            <option value="Corte y Confección">Corte y Confección</option>
            <option value="Mantenimiento y Logística">Mantenimiento y Logística</option>
            <option value="Administración y RH">Administración y RH</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="rh-card overflow-hidden">
        <div className="p-4 border-b border-[var(--border)] bg-[var(--bg-hover)] flex justify-between items-center">
          <h3 className="text-base font-bold text-[var(--text-primary)]">Lista de Colaboradores ({filteredEmployees.length})</h3>
          <span className="text-xs text-[var(--text-secondary)] font-semibold">🔍 Haz clic en cualquier fila para ver la Historia del Colaborador 360°</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--bg-hover)] text-[var(--text-secondary)]">
                <th className="p-4 font-semibold">Colaborador (Foto)</th>
                <th className="p-4 font-semibold">Puesto & Depto</th>
                <th className="p-4 font-semibold">RFC & CURP / NSS</th>
                <th className="p-4 font-semibold">Salario Diario / SDI</th>
                <th className="p-4 font-semibold">Tallas EPP / Uniforme</th>
                <th className="p-4 font-semibold text-right">Estatus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filteredEmployees.map((emp) => (
                <tr 
                  key={emp.id} 
                  onClick={() => setSelectedEmployee(emp)}
                  className="hover:bg-[var(--bg-hover)] transition-all cursor-pointer group"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={emp.photoUrl} 
                        alt={emp.name} 
                        className="w-10 h-10 rounded-full object-cover border-2 border-[#002B49] shadow-sm group-hover:scale-105 transition-transform" 
                      />
                      <div>
                        <div className="font-bold text-[var(--text-primary)] group-hover:text-[#002B49] dark:text-navy-300 transition-colors flex items-center gap-1.5">
                          <span>{emp.name}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono">
                            {emp.turno}
                          </span>
                        </div>
                        <div className="text-xs font-mono text-[#002B49] dark:text-navy-300">{emp.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-semibold text-[var(--text-primary)]">{emp.puesto}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{emp.depto}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-mono text-xs text-[var(--text-primary)]">{emp.rfc}</div>
                    <div className="font-mono text-[11px] text-[var(--text-secondary)]">NSS: {emp.nss}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-[var(--text-primary)]">${emp.salarioDiario.toFixed(2)}</div>
                    <div className="font-mono text-xs text-emerald-600 dark:text-emerald-400 font-semibold">SDI: ${(emp.salarioDiario * 1.0493).toFixed(2)}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1.5 text-xs text-[var(--text-primary)] font-semibold">
                      <Shirt size={14} className="text-[#002B49] dark:text-navy-300" />
                      <span>{emp.tallaCamisa}</span>
                    </div>
                    <div className="text-[11px] text-[var(--text-secondary)]">Calzado: {emp.tallaCalzado}</div>
                  </td>
                  <td className="p-4 text-right">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                      {emp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL FICHA DE HISTORIA DEL COLABORADOR + GAFETE CON QR */}
      {selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="rh-card w-full max-w-4xl p-8 space-y-6 shadow-2xl relative bg-[var(--bg-surface)] my-8 rounded-2xl border border-[var(--border)] max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setSelectedEmployee(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <X size={24} />
            </button>

            {/* Header de Ficha */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-[var(--border)] pb-6">
              <div className="flex items-center gap-6">
                <img 
                  src={selectedEmployee.photoUrl} 
                  alt={selectedEmployee.name} 
                  className="w-24 h-24 rounded-2xl object-cover shadow-xl border-4 border-[#002B49]/30 shrink-0" 
                />

                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">{selectedEmployee.name}</h2>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-500">
                      Empleado Activo
                    </span>
                  </div>
                  <p className="text-base font-bold text-[#002B49] dark:text-navy-300">{selectedEmployee.puesto}</p>
                  <p className="text-xs text-[var(--text-secondary)] flex items-center gap-2">
                    <Building2 size={14} /> {selectedEmployee.depto} • <span className="font-mono text-navy-300 font-semibold">ID: {selectedEmployee.id}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setShowBadgeModal(true)}
                  className="flex items-center gap-2 bg-[#002B49] hover:bg-[#003456] text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md"
                >
                  <QrCode size={16} />
                  <span>Imprimir Gafete con QR</span>
                </button>
              </div>
            </div>

            {/* Grid 2 Columnas: Historia del Colaborador & Datos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Columna 1: TIMELINE / HISTORIA DEL COLABORADOR */}
              <div className="space-y-6">
                <div className="rh-card p-6 space-y-4 border-l-4 border-l-[#002B49]">
                  <h3 className="text-sm font-bold text-[var(--text-primary)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
                    <History size={16} className="text-[#002B49] dark:text-navy-300" />
                    <span>Línea del Tiempo — Historia del Colaborador</span>
                  </h3>

                  <div className="space-y-4 relative pl-4 border-l-2 border-[#002B49]/30">
                    <div className="relative pl-4">
                      <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-emerald-500"></div>
                      <span className="text-[11px] font-mono text-emerald-500 font-bold">15 de Enero, 2026</span>
                      <h4 className="text-sm font-bold text-[var(--text-primary)]">Certificación en Capacitación ISO 9001</h4>
                      <p className="text-xs text-[var(--text-secondary)]">Aprobó el curso "Seguridad e Higiene Industrial en Planta Textil" con constancia DC-3.</p>
                    </div>

                    <div className="relative pl-4">
                      <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-navy-500"></div>
                      <span className="text-[11px] font-mono text-[#002B49] dark:text-navy-300 font-bold">01 de Marzo, 2024</span>
                      <h4 className="text-sm font-bold text-[var(--text-primary)]">Promoción de Puesto & Incremento Salarial</h4>
                      <p className="text-xs text-[var(--text-secondary)]">Promovido a Técnico Químico de Teñido con ajuste de tabulador nivel 2.</p>
                    </div>

                    <div className="relative pl-4">
                      <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-amber-500"></div>
                      <span className="text-[11px] font-mono text-amber-500 font-bold">15 de Enero, 2022</span>
                      <h4 className="text-sm font-bold text-[var(--text-primary)]">Contratación Inicial en Planta Tepeji</h4>
                      <p className="text-xs text-[var(--text-secondary)]">Ingreso con Contrato a Tiempo Indeterminado en Planta Tejido.</p>
                    </div>
                  </div>
                </div>

                {/* Cálculo Prima Vacacional */}
                <div className="rh-card p-6 space-y-3 bg-[var(--bg-hover)]">
                  <h3 className="text-sm font-bold text-[var(--text-primary)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
                    <Sparkles size={16} className="text-amber-500" />
                    <span>Cálculo Prima Vacacional LFT (25%+)</span>
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[var(--text-secondary)] block">Días Vacaciones Ley (Año 4)</span>
                      <span className="font-bold text-[var(--text-primary)] text-sm">18 Días por Ley</span>
                    </div>
                    <div>
                      <span className="text-[var(--text-secondary)] block">Monto Prima Vacacional (25%)</span>
                      <span className="font-mono font-extrabold text-emerald-500 text-sm">${(selectedEmployee.salarioDiario * 18 * 0.25).toFixed(2)} MXN</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Columna 2: Identificación Fiscal, Banco & EPP */}
              <div className="space-y-6">
                <div className="rh-card p-6 space-y-4">
                  <h3 className="text-sm font-bold text-[var(--text-primary)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
                    <ShieldCheck size={16} className="text-emerald-500" />
                    <span>Identificación Fiscal SAT / IMSS</span>
                  </h3>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between border-b border-[var(--border)] pb-2">
                      <span className="text-[var(--text-secondary)]">RFC con Homoclave</span>
                      <span className="font-mono font-bold text-[var(--text-primary)]">{selectedEmployee.rfc}</span>
                    </div>
                    <div className="flex justify-between border-b border-[var(--border)] pb-2">
                      <span className="text-[var(--text-secondary)]">CURP</span>
                      <span className="font-mono font-bold text-[var(--text-primary)]">{selectedEmployee.curp}</span>
                    </div>
                    <div className="flex justify-between border-b border-[var(--border)] pb-2">
                      <span className="text-[var(--text-secondary)]">NSS IMSS</span>
                      <span className="font-mono font-bold text-[var(--text-primary)]">{selectedEmployee.nss}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--text-secondary)]">Cuenta CLABE ({selectedEmployee.banco})</span>
                      <span className="font-mono font-bold text-[#002B49] dark:text-navy-300">{selectedEmployee.clabe}</span>
                    </div>
                  </div>
                </div>

                <div className="rh-card p-6 space-y-3">
                  <h3 className="text-sm font-bold text-[var(--text-primary)] mb-2 flex items-center gap-2">
                    <Shirt size={16} className="text-[#002B49] dark:text-navy-300" />
                    <span>Matriz EPP & Uniforme Textil</span>
                  </h3>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[var(--text-secondary)] block">Talla Filipina</span>
                      <span className="font-bold text-[var(--text-primary)]">{selectedEmployee.tallaCamisa}</span>
                    </div>
                    <div>
                      <span className="text-[var(--text-secondary)] block">Talla Calzado</span>
                      <span className="font-bold text-[var(--text-primary)]">{selectedEmployee.tallaCalzado}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SECCIÓN EXPEDIENTE DIGITAL NOM-151 */}
            <div className="rh-card p-6 space-y-4 border border-slate-200 dark:border-slate-800 bg-[var(--bg-app)] rounded-xl">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-[var(--border)] pb-3">
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
                    <FileCheck size={16} className="text-emerald-500" />
                    <span>Expediente Laboral Digital con Certificación NOM-151-SCFI-2016</span>
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Documentos firmados electrónicamente con sello de tiempo PSC y plena validez probatoria ante Tribunales Laborales (Arts. 836-A/D LFT)
                  </p>
                </div>
                <span className="text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-300">
                  Cero Papel • Resguardo Criptográfico
                </span>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    titulo: "Contrato Individual de Trabajo por Tiempo Indeterminado",
                    fecha: "15/01/2022 10:14:22 hrs",
                    metodo: "Firma Electrónica OTP + Trazo Kiosco",
                    hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
                    psc: "Acreditado Secretaría de Economía • Folio NOM-151: ED-HERA-2022-0914"
                  },
                  {
                    titulo: "Constancia de Entrega y Resguardo de EPP (Batas y Calzado)",
                    fecha: "15/01/2026 08:30:11 hrs",
                    metodo: "Firma Digital en Terminal Kiosco",
                    hash: "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
                    psc: "Acreditado Secretaría de Economía • Folio NOM-151: ED-HERA-2026-4412"
                  },
                  {
                    titulo: "Carta de Consentimiento de Datos Personales (LFPDPPP) & Reglamento",
                    fecha: "15/01/2022 10:20:05 hrs",
                    metodo: "Firma Electrónica Aceptada",
                    hash: "ca978112ca1bbdcafac231b39a23dc4da786eff8147c4e72b9807785afee48bb",
                    psc: "Acreditado Secretaría de Economía • Folio NOM-151: ED-HERA-2022-0916"
                  }
                ].map((doc, i) => (
                  <div key={i} className="p-3.5 rounded-xl border border-[var(--border)] bg-white dark:bg-slate-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div className="space-y-1 sm:w-2/3">
                      <strong className="text-xs text-[var(--text-primary)] block">{doc.titulo}</strong>
                      <div className="text-[11px] text-[var(--text-secondary)] flex items-center gap-2">
                        <span>{doc.metodo}</span>
                        <span>•</span>
                        <span className="font-mono">{doc.fecha}</span>
                      </div>
                      <div className="font-mono text-[9px] text-slate-400 truncate max-w-md">
                        SHA-256: {doc.hash}
                      </div>
                    </div>

                    <div className="text-right sm:w-1/3 space-y-1">
                      <span className="text-[10px] font-mono font-bold text-emerald-600 block">
                        Válido Tribunal Laboral ✓
                      </span>
                      <span className="text-[9px] text-[var(--text-secondary)] block font-mono">
                        {doc.psc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex justify-end">
              <button 
                onClick={() => setSelectedEmployee(null)}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-[#002B49] hover:bg-[#003456] text-white shadow-md"
              >
                Cerrar Expediente
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL GAFETE DE PLANTA PARA IMPRIMIR CON QR */}
      {showBadgeModal && selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-white text-black p-6 rounded-2xl w-80 shadow-2xl space-y-4 text-center border-4 border-[#002B49] relative">
            <button onClick={() => setShowBadgeModal(false)} className="absolute top-3 right-3 text-gray-500"><X size={20} /></button>
            
            <div className="border-b pb-2 flex flex-col items-center">
              <img src="/logo-hera.png" alt="Hera Apparel" className="h-10 w-auto object-contain mb-1" />
              <h3 className="font-extrabold text-base text-[#002B49] tracking-tight">HERA APPAREL</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Credencial Oficial de Planta</p>
            </div>

            <img src={selectedEmployee.photoUrl} alt={selectedEmployee.name} className="w-28 h-28 rounded-full object-cover mx-auto border-4 border-[#002B49] shadow-md" />

            <div>
              <h4 className="font-extrabold text-base text-gray-900 leading-tight">{selectedEmployee.name}</h4>
              <p className="text-xs font-bold text-[#002B49] mt-0.5">{selectedEmployee.puesto}</p>
              <p className="text-[11px] text-gray-500 font-semibold">{selectedEmployee.depto}</p>
            </div>

            <div className="bg-gray-100 p-3 rounded-xl border border-gray-300 flex flex-col items-center justify-center space-y-1">
              <QrCode size={64} className="text-navy-950" />
              <span className="font-mono text-xs font-bold text-gray-800">ID: {selectedEmployee.id}</span>
              <span className="text-[9px] text-gray-500">NSS: {selectedEmployee.nss}</span>
            </div>

            <button onClick={() => window.print()} className="w-full py-2 bg-[#002B49] hover:bg-[#003456] text-white font-bold text-xs rounded-lg shadow-md flex items-center justify-center gap-2">
              <Printer size={14} /> Imprimir Gafete PVC
            </button>
          </div>
        </div>
      )}

      {/* Modal Alta Extensa */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="rh-card w-full max-w-3xl p-8 space-y-6 shadow-2xl relative bg-[var(--bg-surface)] rounded-2xl border border-[var(--border)] my-8">
            <button onClick={() => setShowModal(false)} className="absolute top-6 right-6 text-[var(--text-secondary)]"><X size={24} /></button>
            <h2 className="text-2xl font-extrabold text-[var(--text-primary)] border-b border-[var(--border)] pb-3">Alta Completa de Expediente de Empleado</h2>

            <form onSubmit={handleCreateEmployee} className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)]">Nombre(s) *</label>
                  <input type="text" required value={formData.nombre} onChange={(e) => setFormData({...formData, nombre: e.target.value})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)]">Apellido Paterno *</label>
                  <input type="text" required value={formData.apellidoPaterno} onChange={(e) => setFormData({...formData, apellidoPaterno: e.target.value})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)]">Apellido Materno</label>
                  <input type="text" value={formData.apellidoMaterno} onChange={(e) => setFormData({...formData, apellidoMaterno: e.target.value})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-[var(--border)]">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg text-sm text-[var(--text-secondary)]">Cancelar</button>
                <button type="submit" className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-[#002B49] text-white">Guardar Expediente</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
