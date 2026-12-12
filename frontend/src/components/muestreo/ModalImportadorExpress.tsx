"use client";

import { useState, useRef } from "react";
import { 
  Upload, 
  FileSpreadsheet, 
  UserPlus, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle, 
  X, 
  Download, 
  Sparkles, 
  Users, 
  Building2, 
  DollarSign, 
  Clock 
} from "lucide-react";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import { 
  useHeraStore, 
  EmpleadoHera, 
  mapearFilaAEmpleado, 
  TurnoEmpleado 
} from "@/lib/store/hera-store";

interface ModalImportadorExpressProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ModalImportadorExpress({ isOpen, onClose }: ModalImportadorExpressProps) {
  const { empleados, modo, agregarEmpleado, importarMuestreo, restaurarDemo } = useHeraStore();

  const [activeTab, setActiveTab] = useState<"formulario" | "excel">("formulario");
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Estado del Formulario Rápido
  const [formNombre, setFormNombre] = useState("");
  const [formPuesto, setFormPuesto] = useState("Costurera Overlock 5 Hilos");
  const [formDepto, setFormDepto] = useState("Corte y Confección");
  const [formSalario, setFormSalario] = useState("480");
  const [formTurno, setFormTurno] = useState<TurnoEmpleado>("Matutino");

  // Estado de la Carga de Archivos
  const [previewFilas, setPreviewFilas] = useState<EmpleadoHera[]>([]);
  const [errorArchivo, setErrorArchivo] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  // Manejo de Formulario Rápido
  const handleGuardarFormulario = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNombre.trim()) return;

    agregarEmpleado({
      name: formNombre.trim(),
      puesto: formPuesto.trim(),
      depto: formDepto,
      salarioDiario: Number(formSalario) || 480,
      turno: formTurno
    });

    setFormNombre("");
    showToast(`¡Colaborador agregado al muestreo en vivo!`);
  };

  // Manejo de Procesamiento de Archivo (Excel o CSV)
  const handleArchivoCargado = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorArchivo(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const nombre = file.name.toLowerCase();

    if (nombre.endsWith(".csv")) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          procesarFilasCrudas(results.data as Record<string, any>[]);
        },
        error: (err) => {
          setErrorArchivo(`Error al leer CSV: ${err.message}`);
        }
      });
    } else if (nombre.endsWith(".xlsx") || nombre.endsWith(".xls")) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const data = new Uint8Array(evt.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: "array" });
          const firstSheet = workbook.SheetNames[0];
          const rawRows = XLSX.utils.sheet_to_json<Record<string, any>>(workbook.Sheets[firstSheet]);
          procesarFilasCrudas(rawRows);
        } catch (err: any) {
          setErrorArchivo(`Error al procesar Excel: ${err.message}`);
        }
      };
      reader.readAsArrayBuffer(file);
    } else {
      setErrorArchivo("Formato no soportado. Por favor sube un archivo .xlsx, .xls o .csv");
    }
  };

  const procesarFilasCrudas = (rawRows: Record<string, any>[]) => {
    const empleadosMapeados: EmpleadoHera[] = [];

    rawRows.forEach((row, i) => {
      const mapeado = mapearFilaAEmpleado(row, i);
      if (mapeado) {
        empleadosMapeados.push(mapeado);
      }
    });

    if (empleadosMapeados.length === 0) {
      setErrorArchivo("No se pudieron identificar colaboradores válidos. Verifica que el archivo tenga una columna de 'Nombre'.");
    } else {
      setPreviewFilas(empleadosMapeados);
    }
  };

  const handleAplicarMuestreoExcel = () => {
    if (previewFilas.length === 0) return;
    importarMuestreo(previewFilas, { reemplazar: true });
    setPreviewFilas([]);
    showToast(`¡Muestreo de ${previewFilas.length} colaboradores aplicado en todo el sistema!`);
    onClose();
  };

  // Descarga de Plantilla CSV
  const handleDescargarPlantilla = () => {
    const plantilla = "Nombre,Puesto,Departamento,Salario Diario,Turno\n" +
      "Juana Martínez Rosas,Costurera Overlock 5 Hilos,Corte y Confección,480.00,Matutino\n" +
      "Pedro Almonte Cruz,Técnico Químico de Teñido,Planta Tejido y Teñido,580.00,Matutino\n" +
      "Verónica Ortiz Mena,Operario Recta Pesada,Corte y Confección,450.00,Vespertino\n" +
      "Guadalupe Sánchez Vega,Monitor de Calidad Textil,Acabados y Planchado,650.00,Administrativo\n";

    const blob = new Blob([plantilla], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "Plantilla_Muestreo_HERA_APPAREL.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-6 relative my-8 max-h-[90vh] overflow-y-auto">
        
        {/* Toast Notificación */}
        {successToast && (
          <div className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-xl animate-in fade-in slide-in-from-top-4">
            <CheckCircle2 size={18} />
            <span className="font-bold text-xs">{successToast}</span>
          </div>
        )}

        {/* Header Modal */}
        <div className="flex justify-between items-start border-b border-[var(--border)] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#002B49] text-white flex items-center justify-center font-black shadow-md">
              <Sparkles size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-[var(--text-primary)]">
                  Carga Rápida de Muestreo en Vivo
                </h2>
                <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                  modo === "muestreo" 
                    ? "bg-navy-50 text-[#002B49] dark:bg-navy-950 dark:text-navy-300 border border-navy-200 dark:border-navy-800"
                    : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300"
                }`}>
                  Modo: {modo === "muestreo" ? `Muestreo Real (${empleados.length} en junta)` : "Demo Oficial HERA"}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Carga de 3 a 10 empleados reales durante la junta con Sandra y Fausto para que vean su propia operación
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-white p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Pestañas: Captura en 30 seg vs Subir Excel */}
        <div className="flex border-b border-[var(--border)] gap-6 text-xs font-bold">
          <button
            onClick={() => setActiveTab("formulario")}
            className={`pb-3 flex items-center gap-2 transition-colors border-b-2 ${
              activeTab === "formulario"
                ? "border-[#002B49] text-[#002B49] dark:border-navy-400 dark:text-navy-300"
                : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <UserPlus size={16} />
            <span>Opción A: Captura Rápida a Mano (30 segundos)</span>
          </button>

          <button
            onClick={() => setActiveTab("excel")}
            className={`pb-3 flex items-center gap-2 transition-colors border-b-2 ${
              activeTab === "excel"
                ? "border-[#002B49] text-[#002B49] dark:border-navy-400 dark:text-navy-300"
                : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <FileSpreadsheet size={16} />
            <span>Opción B: Arrastrar Excel o CSV de Nómina</span>
          </button>
        </div>

        {/* ======================================================== */}
        {/* PESTAÑA 1: FORMULARIO RÁPIDO A MANO */}
        {/* ======================================================== */}
        {activeTab === "formulario" && (
          <form onSubmit={handleGuardarFormulario} className="space-y-4">
            <div className="p-4 rounded-2xl bg-navy-50/50 dark:bg-navy-950/20 border border-navy-200 dark:border-navy-800/50 text-xs text-navy-900 dark:text-navy-300">
              💡 <strong>Estrategia de Junta:</strong> Pídele a Sandra los datos de 2 o 3 personas reales: <em>"Sandra, dime el nombre de tu mejor costurera y su salario real"</em>. Al guardarlo, verás cómo se actualizan el Organigrama, el Kiosco y el P&L al instante.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1 sm:col-span-2">
                <label className="font-bold text-[var(--text-primary)]">Nombre Completo del Colaborador *</label>
                <input 
                  type="text"
                  required
                  placeholder="Ej. Juana Martínez Rosas"
                  value={formNombre}
                  onChange={(e) => setFormNombre(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[var(--border)] bg-white dark:bg-slate-900 font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[var(--text-primary)]">Puesto Textil</label>
                <input 
                  type="text"
                  value={formPuesto}
                  onChange={(e) => setFormPuesto(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[var(--border)] bg-white dark:bg-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[var(--text-primary)]">Departamento / Área</label>
                <select
                  value={formDepto}
                  onChange={(e) => setFormDepto(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[var(--border)] bg-white dark:bg-slate-900"
                >
                  <option value="Corte y Confección">Corte y Confección</option>
                  <option value="Planta Tejido y Teñido">Planta Tejido y Teñido</option>
                  <option value="Acabados y Planchado">Acabados y Planchado</option>
                  <option value="Mantenimiento Industrial">Mantenimiento Industrial</option>
                  <option value="Administración y RH">Administración y RH</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[var(--text-primary)]">Salario Diario Cuota ($ MXN)</label>
                <input 
                  type="number"
                  step="10"
                  value={formSalario}
                  onChange={(e) => setFormSalario(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[var(--border)] bg-white dark:bg-slate-900 font-mono font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[var(--text-primary)]">Turno de Planta</label>
                <select
                  value={formTurno}
                  onChange={(e) => setFormTurno(e.target.value as TurnoEmpleado)}
                  className="w-full p-2.5 rounded-xl border border-[var(--border)] bg-white dark:bg-slate-900"
                >
                  <option value="Matutino">Matutino (06:00 - 14:00 hrs)</option>
                  <option value="Vespertino">Vespertino (14:00 - 21:30 hrs)</option>
                  <option value="Mixto">Mixto</option>
                  <option value="Administrativo">Administrativo</option>
                </select>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-[11px] text-[var(--text-secondary)]">
                Actualmente hay <strong>{empleados.length}</strong> colaboradores activos en el store.
              </span>
              <button
                type="submit"
                className="bg-[#002B49] hover:bg-[#003456] text-white font-bold py-2.5 px-6 rounded-xl text-xs flex items-center gap-2 shadow-lg transition-all"
              >
                <UserPlus size={16} />
                <span>+ Agregar y Sincronizar en Vivo</span>
              </button>
            </div>
          </form>
        )}

        {/* ======================================================== */}
        {/* PESTAÑA 2: ARRASTRAR EXCEL / CSV */}
        {/* ======================================================== */}
        {activeTab === "excel" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs text-[var(--text-secondary)]">
                El sistema detecta automáticamente columnas: <em>Nombre, Puesto, Salario, Depto, Turno</em>.
              </span>
              <button
                onClick={handleDescargarPlantilla}
                className="text-xs font-bold text-[#002B49] dark:text-navy-300 hover:underline flex items-center gap-1.5"
              >
                <Download size={14} />
                <span>Descargar Plantilla CSV</span>
              </button>
            </div>

            {/* Zona Dropzone */}
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-[#002B49] rounded-3xl p-8 text-center cursor-pointer transition-colors bg-slate-50 dark:bg-slate-900/50 space-y-3"
            >
              <input 
                ref={fileInputRef}
                type="file" 
                accept=".xlsx, .xls, .csv" 
                className="hidden" 
                onChange={handleArchivoCargado}
              />
              <div className="w-14 h-14 rounded-2xl bg-navy-100 dark:bg-navy-950 text-[#002B49] mx-auto flex items-center justify-center">
                <Upload size={28} />
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  Haz clic para seleccionar o arrastra el archivo de nómina aquí
                </p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  Archivos compatibles: Excel (.xlsx, .xls) o valores separados por coma (.csv)
                </p>
              </div>
            </div>

            {errorArchivo && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
                <AlertCircle size={16} />
                <span>{errorArchivo}</span>
              </div>
            )}

            {/* Vista Previa de Filas Parseadas */}
            {previewFilas.length > 0 && (
              <div className="space-y-3 p-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-app)]">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-[var(--text-primary)]">
                    Vista Previa: {previewFilas.length} Colaboradores Detectados
                  </span>
                  <button
                    onClick={handleAplicarMuestreoExcel}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-1.5 px-4 rounded-xl text-xs flex items-center gap-1.5 shadow-md"
                  >
                    <CheckCircle2 size={14} />
                    <span>Aplicar en Todo el Sistema</span>
                  </button>
                </div>

                <div className="overflow-x-auto max-h-48 overflow-y-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--border)] text-[var(--text-secondary)]">
                        <th className="py-1 px-2 font-semibold">Nombre</th>
                        <th className="py-1 px-2 font-semibold">Puesto</th>
                        <th className="py-1 px-2 font-semibold">Depto</th>
                        <th className="py-1 px-2 font-semibold">Salario Día</th>
                        <th className="py-1 px-2 font-semibold">Turno</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {previewFilas.map((f, i) => (
                        <tr key={i}>
                          <td className="py-1 px-2 font-bold text-[var(--text-primary)]">{f.name}</td>
                          <td className="py-1 px-2 text-[var(--text-secondary)]">{f.puesto}</td>
                          <td className="py-1 px-2 text-[var(--text-secondary)]">{f.depto}</td>
                          <td className="py-1 px-2 font-mono">${f.salarioDiario}</td>
                          <td className="py-1 px-2 font-mono">{f.turno}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer con Red de Seguridad */}
        <div className="pt-4 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Persistencia en local activa: los datos no se borran al recargar.</span>
          </div>

          <button
            onClick={() => {
              restaurarDemo();
              showToast("Se restablecieron los datos de demo de fábrica (HERA APPAREL).");
            }}
            className="text-xs font-semibold text-slate-500 hover:text-rose-600 flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
          >
            <RotateCcw size={14} />
            <span>Restablecer Datos Demo de Fábrica</span>
          </button>
        </div>

      </div>
    </div>
  );
}
