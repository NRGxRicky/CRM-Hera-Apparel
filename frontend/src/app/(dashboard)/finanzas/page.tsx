"use client";

import { useState } from "react";
import { DollarSign, Plus, CheckCircle2, XCircle, FileText, Check, X } from "lucide-react";

interface ExpenseItem {
  id: string;
  empleado: string;
  concepto: string;
  monto: number;
  fecha: string;
  status: "Pendiente" | "Aprobado" | "Rechazado";
}

const initialExpenses: ExpenseItem[] = [
  { id: "EXP-101", empleado: "Carlos Mendoza Silva", concepto: "Viáticos a Planta Tepeji (Gasolina)", monto: 1250.00, fecha: "10/08/2026", status: "Pendiente" },
  { id: "EXP-102", empleado: "Ana Luisa Gómez Pérez", concepto: "Material de Oficina y Licencias", monto: 3400.00, fecha: "08/08/2026", status: "Aprobado" },
  { id: "EXP-103", empleado: "Roberto Hernández Ríos", concepto: "Mantenimiento Preventivo Máquina Corte", monto: 5800.00, fecha: "05/08/2026", status: "Aprobado" },
];

export default function FinancePage() {
  const [expenses, setExpenses] = useState<ExpenseItem[]>(initialExpenses);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    empleado: "Carlos Mendoza Silva",
    concepto: "",
    monto: 850
  });

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.concepto) return;

    const newExp: ExpenseItem = {
      id: `EXP-10${expenses.length + 1}`,
      empleado: formData.empleado,
      concepto: formData.concepto,
      monto: Number(formData.monto),
      fecha: new Date().toLocaleDateString("es-MX"),
      status: "Pendiente"
    };

    setExpenses([newExp, ...expenses]);
    setShowAddModal(false);
    setToastMessage(`¡Solicitud de reembolso por $${newExp.monto} enviada a revisión!`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const updateStatus = (id: string, newStatus: "Aprobado" | "Rechazado") => {
    setExpenses(expenses.map(exp => exp.id === id ? { ...exp, status: newStatus } : exp));
    setToastMessage(`Gasto ${id} marcado como ${newStatus}`);
    setTimeout(() => setToastMessage(null), 3000);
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
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Control de Gastos y Presupuestos</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Gestión de comprobantes, viáticos, reembolsos e integración con la póliza contable
          </p>
        </div>

        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-[#002B49] hover:bg-[#003456] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md"
        >
          <Plus size={18} />
          <span>Solicitar Reembolso</span>
        </button>
      </div>

      {/* Table */}
      <div className="rh-card overflow-hidden">
        <div className="p-4 border-b border-[var(--border)] bg-[var(--bg-hover)] flex justify-between items-center">
          <h3 className="text-base font-bold text-[var(--text-primary)]">Solicitudes de Gastos ({expenses.length})</h3>
          <span className="text-xs text-[var(--text-secondary)]">Usa los botones para Aprobar o Rechazar gastos en tiempo real</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--text-secondary)]">
                <th className="p-4 font-semibold">ID / Empleado</th>
                <th className="p-4 font-semibold">Concepto de Gasto</th>
                <th className="p-4 font-semibold">Fecha</th>
                <th className="p-4 font-semibold">Monto (MXN)</th>
                <th className="p-4 font-semibold text-right">Estatus & Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {expenses.map((exp) => (
                <tr key={exp.id} className="hover:bg-[var(--bg-hover)] transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-[var(--text-primary)]">{exp.empleado}</div>
                    <div className="text-xs font-mono text-[#002B49] dark:text-navy-300">{exp.id}</div>
                  </td>
                  <td className="p-4 font-semibold text-[var(--text-primary)]">{exp.concepto}</td>
                  <td className="p-4 font-mono text-xs text-[var(--text-secondary)]">{exp.fecha}</td>
                  <td className="p-4 font-bold text-[var(--text-primary)]">${exp.monto.toFixed(2)}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                        exp.status === "Aprobado" ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800" :
                        exp.status === "Pendiente" ? "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800" :
                        "bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800"
                      }`}>
                        {exp.status}
                      </span>

                      {exp.status === "Pendiente" && (
                        <div className="flex items-center gap-1 ml-2">
                          <button onClick={() => updateStatus(exp.id, "Aprobado")} title="Aprobar" className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700">
                            <Check size={14} />
                          </button>
                          <button onClick={() => updateStatus(exp.id, "Rechazado")} title="Rechazar" className="p-1.5 rounded-lg bg-rose-600 text-white hover:bg-rose-700">
                            <X size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Reembolso */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="rh-card w-full max-w-md p-6 space-y-4 relative">
            <button onClick={() => setShowAddModal(false)} className="absolute top-4 right-4 text-[var(--text-secondary)]"><X size={20} /></button>
            <h2 className="text-lg font-bold text-[var(--text-primary)] border-b border-[var(--border)] pb-2">Nueva Solicitud de Gasto</h2>

            <form onSubmit={handleAddExpense} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[var(--text-secondary)]">Empleado Colaborador</label>
                <select value={formData.empleado} onChange={(e) => setFormData({...formData, empleado: e.target.value})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]">
                  <option value="Carlos Mendoza Silva">Carlos Mendoza Silva</option>
                  <option value="Ana Luisa Gómez Pérez">Ana Luisa Gómez Pérez</option>
                  <option value="Roberto Hernández Ríos">Roberto Hernández Ríos</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[var(--text-secondary)]">Concepto del Gasto</label>
                <input type="text" required placeholder="Ej. Viáticos viaje de supervisión" value={formData.concepto} onChange={(e) => setFormData({...formData, concepto: e.target.value})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
              </div>

              <div>
                <label className="text-xs font-semibold text-[var(--text-secondary)]">Monto Solicitado (MXN)</label>
                <input type="number" required value={formData.monto} onChange={(e) => setFormData({...formData, monto: Number(e.target.value)})} className="w-full font-bold bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
              </div>

              <div className="pt-3 flex justify-end gap-3 border-t border-[var(--border)]">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 text-sm text-[var(--text-secondary)]">Cancelar</button>
                <button type="submit" className="px-5 py-2 text-sm font-semibold bg-[#002B49] text-white rounded-lg">Enviar a Revisión</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
