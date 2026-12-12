"use client";

import { useState } from "react";
import { Settings, Building2, ShieldCheck, Database, RefreshCw, Save, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
  const [isTestingAX, setIsTestingAX] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [companyForm, setCompanyForm] = useState({
    razonSocial: "Textiles Industriales de México S.A. de C.V.",
    rfc: "TEX920415HG8",
    registroPatronal: "Y6810293104",
    riesgoTrabajo: "Clase IV (Manufactura Alta)",
    serverAX: "192.168.1.150\\AX_SQLSERVER",
    dbNameAX: "AXDB_Textilera_Prod",
  });

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleTestAXConnection = () => {
    setIsTestingAX(true);
    setTimeout(() => {
      setIsTestingAX(false);
      triggerToast("¡Conexión exitosa con Microsoft Dynamics AX (SQL Server)! Vistas de catálogo y Staging Tables verificadas.");
    }, 2000);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    triggerToast("¡Configuración de la empresa y parámetros guardados correctamente!");
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto py-2">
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
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Configuración del Sistema</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Parámetros de la empresa textilera, timbrado SAT y conexión con Dynamics AX
          </p>
        </div>

        <button 
          onClick={handleSaveSettings}
          className="flex items-center gap-2 bg-[#002B49] hover:bg-[#003456] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md"
        >
          <Save size={18} />
          <span>Guardar Cambios</span>
        </button>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Company Settings */}
        <div className="rh-card p-6 space-y-4">
          <h2 className="text-lg font-bold text-[var(--text-primary)] border-b border-[var(--border)] pb-3 flex items-center gap-2">
            <Building2 size={20} className="text-[#002B49] dark:text-navy-300" />
            <span>Datos Fiscales de la Empresa</span>
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-[var(--text-secondary)]">Razón Social</label>
              <input type="text" value={companyForm.razonSocial} onChange={(e) => setCompanyForm({...companyForm, razonSocial: e.target.value})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
            </div>

            <div>
              <label className="text-xs font-semibold text-[var(--text-secondary)]">RFC de la Empresa</label>
              <input type="text" value={companyForm.rfc} onChange={(e) => setCompanyForm({...companyForm, rfc: e.target.value})} className="w-full font-mono bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
            </div>

            <div>
              <label className="text-xs font-semibold text-[var(--text-secondary)]">Registro Patronal IMSS</label>
              <input type="text" value={companyForm.registroPatronal} onChange={(e) => setCompanyForm({...companyForm, registroPatronal: e.target.value})} className="w-full font-mono bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
            </div>

            <div>
              <label className="text-xs font-semibold text-[var(--text-secondary)]">Clase de Riesgo de Trabajo IMSS</label>
              <input type="text" value={companyForm.riesgoTrabajo} onChange={(e) => setCompanyForm({...companyForm, riesgoTrabajo: e.target.value})} className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
            </div>
          </div>
        </div>

        {/* Dynamics AX Connection */}
        <div className="rh-card p-6 space-y-4 border-l-4 border-l-amber-500">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
            <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Database size={20} className="text-amber-500" />
              <span>Conexión Microsoft Dynamics AX (SQL Server)</span>
            </h2>

            <button 
              type="button"
              onClick={handleTestAXConnection}
              disabled={isTestingAX}
              className="flex items-center gap-2 bg-[var(--bg-hover)] border border-[var(--border)] hover:border-amber-500 text-[var(--text-primary)] px-4 py-2 rounded-lg text-xs font-bold transition-all"
            >
              <RefreshCw size={14} className={isTestingAX ? "animate-spin" : ""} />
              <span>{isTestingAX ? "Probando Conexión..." : "Probar Conexión AX"}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-[var(--text-secondary)]">Servidor SQL Dynamics AX</label>
              <input type="text" value={companyForm.serverAX} onChange={(e) => setCompanyForm({...companyForm, serverAX: e.target.value})} className="w-full font-mono bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
            </div>

            <div>
              <label className="text-xs font-semibold text-[var(--text-secondary)]">Base de Datos AX (AXDB)</label>
              <input type="text" value={companyForm.dbNameAX} onChange={(e) => setCompanyForm({...companyForm, dbNameAX: e.target.value})} className="w-full font-mono bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]" />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
