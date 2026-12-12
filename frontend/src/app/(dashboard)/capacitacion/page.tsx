"use client";

import { useState } from "react";
import { 
  Calendar as CalendarIcon, 
  BookOpen, 
  Award, 
  Plus, 
  CheckCircle2, 
  Clock, 
  UserCheck, 
  FileText,
  Download,
  ShieldCheck,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface CourseItem {
  id: string;
  title: string;
  instructor: string;
  depto: string;
  fecha: string;
  hora: string;
  horasTotal: number;
  cupo: string;
  tipoSTPS: string;
  status: "Programado" | "En Curso" | "Concluido";
}

const initialCourses: CourseItem[] = [
  { id: "CAP-101", title: "Seguridad e Higiene Industrial en Planta Textil (NOM-004-STPS)", instructor: "Ing. Marco Aurelio Solares", depto: "Planta Tejido & Corte", fecha: "2026-08-18", hora: "09:00 AM - 01:00 PM", horasTotal: 8, cupo: "25/30 Colaboradores", tipoSTPS: "DC-3 Obligatoria STPS", status: "Programado" },
  { id: "CAP-102", title: "Operación Segura de Maquinaria de Teñido & Control de Calidad (ISO 9001)", instructor: "Téc. Valeria Domínguez", depto: "Teñido y Químicos", fecha: "2026-08-22", hora: "10:00 AM - 02:00 PM", horasTotal: 16, cupo: "15/15 Colaboradores", tipoSTPS: "Calidad ISO 9001", status: "Programado" },
  { id: "CAP-103", title: "Manejo Seguro de Sustancias Químicas y EPP (NOM-018-STPS)", instructor: "Dra. Carmen Salinas", depto: "Planta Tejido y Teñido", fecha: "2026-08-10", hora: "08:00 AM - 12:00 PM", horasTotal: 6, cupo: "20/20 Colaboradores", tipoSTPS: "DC-3 Obligatoria STPS", status: "Concluido" },
];

export default function CapacitacionPage() {
  const [courses, setCourses] = useState<CourseItem[]>(initialCourses);
  const [showModal, setShowModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    instructor: "Ing. Marco Aurelio Solares",
    depto: "Planta Tejido y Teñido",
    fecha: "2026-08-25",
    hora: "09:00 AM - 01:00 PM",
    horasTotal: 8,
    cupoMax: 25,
    tipoSTPS: "DC-3 Obligatoria STPS"
  });

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    const newCourse: CourseItem = {
      id: `CAP-10${courses.length + 1}`,
      title: formData.title,
      instructor: formData.instructor,
      depto: formData.depto,
      fecha: formData.fecha,
      hora: formData.hora,
      horasTotal: Number(formData.horasTotal),
      cupo: `0/${formData.cupoMax} Colaboradores`,
      tipoSTPS: formData.tipoSTPS,
      status: "Programado"
    };

    setCourses([newCourse, ...courses]);
    setShowModal(false);
    triggerToast(`¡Curso "${newCourse.title}" agendado en el Plan Anual ISO / STPS!`);
  };

  const handleGenerateDC3 = (courseTitle: string) => {
    alert(`Generando Constancias de Competencias Laborales Formato DC-3 (STPS) para los asistentes del curso: "${courseTitle}"...`);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto py-2">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg animate-bounce">
          <CheckCircle2 size={20} />
          <span className="font-semibold text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Plan de Capacitaciones & STPS (DC-3)</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Cumplimiento de DNC, auditorías ISO 9001 (Cláusula 7.2 Competencia) y emisión de constancias STPS
          </p>
        </div>

        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#002B49] hover:bg-[#003456] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md"
        >
          <Plus size={18} />
          <span>Programar Nuevo Curso</span>
        </button>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="rh-card p-5">
          <div className="text-xs text-[var(--text-secondary)] font-semibold">Cursos Impartidos 2026</div>
          <div className="text-3xl font-extrabold text-[var(--text-primary)] mt-1">24 Cursos</div>
          <div className="text-xs text-emerald-500 font-semibold mt-1">100% Plan Anual al Día</div>
        </div>

        <div className="rh-card p-5 border-l-4 border-l-[#002B49]">
          <div className="text-xs text-[var(--text-secondary)] font-semibold">Horas Promedio de Capacitación</div>
          <div className="text-3xl font-extrabold text-[#002B49] dark:text-navy-300 mt-1">18.4 hrs/emp</div>
          <div className="text-xs text-[var(--text-secondary)] mt-1">Meta ISO: 16 hrs anuales</div>
        </div>

        <div className="rh-card p-5 border-l-4 border-l-emerald-500">
          <div className="text-xs text-[var(--text-secondary)] font-semibold">Constancias DC-3 Emitidas</div>
          <div className="text-3xl font-extrabold text-emerald-500 mt-1">980 DC-3</div>
          <div className="text-xs text-emerald-500 font-semibold mt-1">Listas para Auditoría STPS</div>
        </div>

        <div className="rh-card p-5 border-l-4 border-l-amber-500">
          <div className="text-xs text-[var(--text-secondary)] font-semibold">Cumplimiento Competencia ISO</div>
          <div className="text-3xl font-extrabold text-amber-500 mt-1">95.4%</div>
          <div className="text-xs text-[var(--text-secondary)] mt-1">Cláusula 7.2 Certificada</div>
        </div>
      </div>

      {/* Calendario Visual Interactivo */}
      <div className="rh-card p-6 space-y-4">
        <div className="flex justify-between items-center border-b border-[var(--border)] pb-4">
          <div className="flex items-center gap-3">
            <CalendarIcon size={22} className="text-[#002B49] dark:text-navy-300" />
            <h2 className="text-lg font-bold text-[var(--text-primary)]">Calendario de Capacitaciones — Agosto 2026</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--text-secondary)] font-mono">3 Cursos Programados este Mes</span>
          </div>
        </div>

        {/* Lista de Cursos Programados */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          {courses.map((course) => (
            <div key={course.id} className="rh-card p-5 space-y-4 border hover:border-[#002B49] transition-all flex flex-col justify-between bg-[var(--bg-hover)]">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-mono font-bold text-[#002B49] dark:text-navy-300">{course.id}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                    course.status === "Concluido" ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border-emerald-500" :
                    "bg-navy-100 dark:bg-navy-950 text-[#002B49] dark:text-navy-300 border-[#002B49]"
                  }`}>
                    {course.status}
                  </span>
                </div>

                <h3 className="font-bold text-base text-[var(--text-primary)] leading-snug">{course.title}</h3>
                <p className="text-xs text-[var(--text-secondary)]">Instructor: <strong className="text-[var(--text-primary)]">{course.instructor}</strong></p>
                <p className="text-xs text-[var(--text-secondary)]">Para: {course.depto}</p>
              </div>

              <div className="space-y-2 pt-3 border-t border-[var(--border)] text-xs">
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Fecha & Hora:</span>
                  <span className="font-bold text-[var(--text-primary)]">{course.fecha} ({course.hora})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Norma STPS / ISO:</span>
                  <span className="font-semibold text-emerald-500">{course.tipoSTPS}</span>
                </div>

                <button 
                  onClick={() => handleGenerateDC3(course.title)}
                  className="w-full mt-3 py-2 rounded-lg bg-[#002B49] hover:bg-[#003456] text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm"
                >
                  <Download size={14} />
                  <span>Emitir Constancias DC-3 STPS</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Programar Curso */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="rh-card w-full max-w-lg p-6 space-y-5 relative bg-[var(--bg-surface)]">
            <h2 className="text-xl font-bold text-[var(--text-primary)] border-b border-[var(--border)] pb-3">Agendar Capacitación en Plan Anual</h2>

            <form onSubmit={handleCreateCourse} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[var(--text-secondary)]">Nombre del Curso / Taller *</label>
                <input type="text" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="Ej. Seguridad en Maquinaria Textil (NOM-004)" className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)]">Instructor Certificado</label>
                  <input type="text" value={formData.instructor} onChange={(e) => setFormData({...formData, instructor: e.target.value})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)]">Normativa STPS / ISO</label>
                  <select value={formData.tipoSTPS} onChange={(e) => setFormData({...formData, tipoSTPS: e.target.value})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]">
                    <option value="DC-3 Obligatoria STPS">DC-3 Obligatoria STPS</option>
                    <option value="Calidad ISO 9001">Calidad ISO 9001 (Cláusula 7.2)</option>
                    <option value="Ambiental ISO 14001">Ambiental ISO 14001</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)]">Fecha Programada</label>
                  <input type="date" value={formData.fecha} onChange={(e) => setFormData({...formData, fecha: e.target.value})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)]">Duración en Horas</label>
                  <input type="number" value={formData.horasTotal} onChange={(e) => setFormData({...formData, horasTotal: Number(e.target.value)})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-[var(--border)]">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-sm text-[var(--text-secondary)]">Cancelar</button>
                <button type="submit" className="px-5 py-2 text-sm font-semibold bg-[#002B49] text-white rounded-lg">Agendar Curso</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
