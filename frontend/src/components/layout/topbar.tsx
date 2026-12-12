"use client";

import { useState } from "react";
import { Bell, Search, CheckCircle2, Sun, Moon, Sparkles } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { useHeraStore } from "@/lib/store/hera-store";
import { ModalImportadorExpress } from "@/components/muestreo/ModalImportadorExpress";

export function TopBar() {
  const { theme, toggleTheme } = useTheme();
  const { modo, empleados } = useHeraStore();
  const [modalMuestreoOpen, setModalMuestreoOpen] = useState(false);

  return (
    <header className="h-16 border-b border-[var(--border)] rh-surface px-8 flex items-center justify-between sticky top-0 z-30 transition-colors">
      {/* Search Input */}
      <div className="relative w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={16} />
        <input 
          type="text" 
          placeholder="Buscar empleado, RFC, departamento..." 
          className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg pl-9 pr-10 py-2 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[#002B49] focus:ring-1 focus:ring-[#002B49] transition-colors"
        />
        <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-mono text-[var(--text-secondary)] bg-[var(--bg-hover)] px-2 py-0.5 rounded border border-[var(--border)]">
          ⌘K
        </kbd>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Botón de Carga de Muestreo en Junta */}
        <button
          onClick={() => setModalMuestreoOpen(true)}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
            modo === "muestreo"
              ? "bg-[#003456] hover:bg-[#002B49] text-white border border-navy-400"
              : "bg-[#002B49] hover:bg-[#003456] text-white"
          }`}
        >
          <Sparkles size={14} />
          <span>{modo === "muestreo" ? `Muestreo Activo (${empleados.length})` : "⚡ Cargar Muestreo en Vivo"}</span>
        </button>

        {/* Dynamics AX Sync Status Pill */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-hover)] border border-[var(--border)] text-xs text-[var(--text-secondary)]">
          <CheckCircle2 size={14} className="text-emerald-500" />
          <span>Dynamics AX: <strong className="text-[var(--text-primary)] font-semibold">Sincronizado</strong></span>
        </div>

        {/* Theme Toggle Button (Dark / Light) */}
        <button 
          onClick={toggleTheme}
          title={theme === "dark" ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
          className="px-3 py-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] border border-[var(--border)] transition-all flex items-center gap-2 text-xs font-semibold"
        >
          {theme === "dark" ? (
            <>
              <Sun size={16} className="text-[#002B49] dark:text-navy-300" />
              <span className="hidden sm:inline">Modo Claro</span>
            </>
          ) : (
            <>
              <Moon size={16} className="text-[#002B49] dark:text-navy-300" />
              <span className="hidden sm:inline">Modo Oscuro</span>
            </>
          )}
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] border border-[var(--border)] transition-all">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#002B49] dark:bg-navy-400 rounded-full"></span>
        </button>
      </div>

      {/* Modal Express */}
      <ModalImportadorExpress 
        isOpen={modalMuestreoOpen}
        onClose={() => setModalMuestreoOpen(false)}
      />
    </header>
  );
}
