"use client";

import { useState } from "react";
import { Laptop, Plus, CheckCircle2, UserCheck, ShieldCheck, HardDrive, X } from "lucide-react";

interface DeviceItem {
  id: string;
  tipo: string;
  marca: string;
  modelo: string;
  serie: string;
  asignadoA: string;
  status: "Disponible" | "Asignado" | "Mantenimiento";
}

const initialDevices: DeviceItem[] = [
  { id: "DEV-001", tipo: "Laptop", marca: "Dell", modelo: "Latitude 5420", serie: "DL-92831", asignadoA: "Carlos Mendoza Silva", status: "Asignado" },
  { id: "DEV-002", tipo: "Laptop", marca: "Lenovo", modelo: "ThinkPad E14", serie: "LN-83719", asignadoA: "Ana Luisa Gómez Pérez", status: "Asignado" },
  { id: "DEV-003", tipo: "Tablet Industrial", marca: "Zebra", modelo: "TC26", serie: "ZB-10293", asignadoA: "Sin Asignar", status: "Disponible" },
  { id: "DEV-004", tipo: "Monitor", marca: "HP", modelo: "P24v G4 24\"", serie: "HP-55410", asignadoA: "Roberto Hernández Ríos", status: "Asignado" },
];

export default function ITPage() {
  const [devices, setDevices] = useState<DeviceItem[]>(initialDevices);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    tipo: "Laptop",
    marca: "Dell",
    modelo: "Vostro 15",
    serie: "DL-10029",
    asignadoA: "Sin Asignar",
    status: "Disponible" as const
  });

  const handleAddDevice = (e: React.FormEvent) => {
    e.preventDefault();
    const newDev: DeviceItem = {
      id: `DEV-00${devices.length + 1}`,
      ...formData
    };

    setDevices([newDev, ...devices]);
    setShowAddModal(false);
    setToastMessage(`¡Equipo ${newDev.marca} ${newDev.modelo} registrado con éxito!`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const toggleStatus = (id: string) => {
    setDevices(devices.map(dev => {
      if (dev.id === id) {
        const nextStatus = dev.status === "Disponible" ? "Asignado" : dev.status === "Asignado" ? "Mantenimiento" : "Disponible";
        return { ...dev, status: nextStatus };
      }
      return dev;
    }));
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
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Gestión de Equipos e Inventario IT</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Control de computadoras, tablets de planta textil, licencias y asignación a empleados
          </p>
        </div>

        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-[#002B49] hover:bg-[#003456] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md"
        >
          <Plus size={18} />
          <span>Registrar Nuevo Equipo</span>
        </button>
      </div>

      {/* Table */}
      <div className="rh-card overflow-hidden">
        <div className="p-4 border-b border-[var(--border)] bg-[var(--bg-hover)] flex justify-between items-center">
          <h3 className="text-base font-bold text-[var(--text-primary)]">Inventario Activo ({devices.length} equipos)</h3>
          <span className="text-xs text-[var(--text-secondary)]">Haz clic en el estatus para cambiarlo de forma interactiva</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--text-secondary)]">
                <th className="p-4 font-semibold">ID / Equipo</th>
                <th className="p-4 font-semibold">Marca & Modelo</th>
                <th className="p-4 font-semibold">Número de Serie</th>
                <th className="p-4 font-semibold">Asignado a</th>
                <th className="p-4 font-semibold text-right">Estatus (Clic para cambiar)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {devices.map((dev) => (
                <tr key={dev.id} className="hover:bg-[var(--bg-hover)] transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-[var(--text-primary)]">{dev.tipo}</div>
                    <div className="text-xs font-mono text-[#002B49] dark:text-navy-300">{dev.id}</div>
                  </td>
                  <td className="p-4 font-semibold text-[var(--text-primary)]">{dev.marca} {dev.modelo}</td>
                  <td className="p-4 font-mono text-xs text-[var(--text-secondary)]">{dev.serie}</td>
                  <td className="p-4 font-semibold text-[var(--text-primary)]">{dev.asignadoA}</td>
                  <td className="p-4 text-right">
                    <button 
                      onClick={() => toggleStatus(dev.id)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                        dev.status === "Asignado" ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800" :
                        dev.status === "Disponible" ? "bg-navy-100 dark:bg-navy-950 text-[#002B49] dark:text-navy-300 border-navy-300 dark:border-navy-800" :
                        "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800"
                      }`}
                    >
                      {dev.status} ⚙️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Agregar */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="rh-card w-full max-w-md p-6 space-y-4 relative">
            <button onClick={() => setShowAddModal(false)} className="absolute top-4 right-4 text-[var(--text-secondary)]"><X size={20} /></button>
            <h2 className="text-lg font-bold text-[var(--text-primary)] border-b border-[var(--border)] pb-2">Registrar Nuevo Equipo IT</h2>

            <form onSubmit={handleAddDevice} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[var(--text-secondary)]">Tipo de Dispositivo</label>
                <select value={formData.tipo} onChange={(e) => setFormData({...formData, tipo: e.target.value})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]">
                  <option value="Laptop">Laptop</option>
                  <option value="Tablet Industrial">Tablet Industrial</option>
                  <option value="Monitor">Monitor</option>
                  <option value="Impresora de Etiquetas">Impresora de Etiquetas</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)]">Marca</label>
                  <input type="text" value={formData.marca} onChange={(e) => setFormData({...formData, marca: e.target.value})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)]">Modelo</label>
                  <input type="text" value={formData.modelo} onChange={(e) => setFormData({...formData, modelo: e.target.value})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[var(--text-secondary)]">Número de Serie</label>
                <input type="text" value={formData.serie} onChange={(e) => setFormData({...formData, serie: e.target.value})} className="w-full font-mono bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
              </div>

              <div className="pt-3 flex justify-end gap-3 border-t border-[var(--border)]">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 text-sm text-[var(--text-secondary)]">Cancelar</button>
                <button type="submit" className="px-5 py-2 text-sm font-semibold bg-[#002B49] text-white rounded-lg">Guardar Equipo</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
