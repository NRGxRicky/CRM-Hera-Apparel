"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { 
  Receipt, 
  Play, 
  CheckCircle2, 
  FileText, 
  Download, 
  DollarSign, 
  Calendar,
  AlertCircle,
  Building2,
  ChevronRight
} from "lucide-react";

const HOLD_MS = 1200;

function HoldToConfirmButton({ onConfirm, children }: { onConfirm: () => void; children: ReactNode }) {
  const [holding, setHolding] = useState(false);
  const timer = useRef<number | null>(null);

  const start = () => {
    if (timer.current !== null) return;
    setHolding(true);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setHolding(false);
      onConfirm();
    }, HOLD_MS);
  };

  const cancel = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
    setHolding(false);
  };

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  const content = (
    <>
      <CheckCircle2 size={18} />
      <span>{children}</span>
    </>
  );

  return (
    <button
      type="button"
      aria-label="Mantener presionado 1.2 segundos para timbrar CFDI"
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        start();
      }}
      onPointerUp={cancel}
      onPointerCancel={cancel}
      onLostPointerCapture={cancel}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          start();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") cancel();
      }}
      onBlur={cancel}
      onContextMenu={(e) => e.preventDefault()}
      className="relative overflow-hidden select-none touch-none flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 shadow-md transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
      style={{ WebkitTouchCallout: "none" }}
    >
      {content}
      <span
        aria-hidden
        className="absolute inset-0 flex items-center justify-center gap-2 bg-emerald-600 text-white"
        style={{
          clipPath: holding ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
          transition: holding ? `clip-path ${HOLD_MS}ms linear` : "clip-path 200ms ease-out",
        }}
      >
        {content}
      </span>
    </button>
  );
}

export default function PayrollPage() {
  const [status, setStatus] = useState<"Calculada" | "Timbrada" | "Pagada">("Calculada");
  const [selectedReceipt, setSelectedReceipt] = useState<any | null>(null);

  const receipts = [
    { id: "REC-001", name: "Carlos Mendoza Silva", puesto: "Técnico Químico de Teñido", sueldo: 8700.00, isr: 939.60, imss: 234.90, neto: 7525.50 },
    { id: "REC-002", name: "Ana Luisa Gómez Pérez", puesto: "Analista de Recursos Humanos", sueldo: 9750.00, isr: 1053.00, imss: 263.25, neto: 8433.75 },
    { id: "REC-003", name: "Roberto Hernández Ríos", puesto: "Supervisor de Corte", sueldo: 11250.00, isr: 1215.00, imss: 303.75, neto: 9731.25 },
    { id: "REC-004", name: "María Elena Torres Vega", puesto: "Costurera Industrial", sueldo: 5700.00, isr: 615.60, imss: 153.90, neto: 4930.50 },
  ];

  const handleSimulateCalculation = () => {
    setStatus("Calculada");
    alert("¡Nómina recalculada con éxito con las tablas del Art. 96 LISR 2026!");
  };

  const handleSimulateStamping = () => {
    setStatus("Timbrada");
    alert("¡Nómina timbrada exitosamente con el PAC de pruebas del SAT (CFDI 4.0)! Archivos XML y PDF generados.");
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto py-2">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Módulo de Nómina México</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Gestión de periodos, cálculo de retenciones ISR (Art. 96), cuotas IMSS y timbrado CFDI 4.0
          </p>
        </div>

        <div className="flex items-center gap-3">
          {status === "Calculada" && (
            <HoldToConfirmButton onConfirm={handleSimulateStamping}>
              Mantener presionado para Timbrar CFDI
            </HoldToConfirmButton>
          )}

          <button 
            onClick={handleSimulateCalculation}
            className="flex items-center gap-2 bg-[#002B49] hover:bg-[#003456] active:scale-[0.97] transition-all text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md cursor-pointer"
          >
            <Play size={18} />
            <span>Recalcular Nómina</span>
          </button>
        </div>
      </div>

      {/* Active Period Card */}
      <div className="rh-card p-6 border-l-4 border-l-[#002B49]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-navy-50 dark:bg-navy-950 text-[#002B49] dark:text-navy-300 border border-navy-200 dark:border-navy-800">
                Periodo Activo • Q1 Agosto 2026
              </span>
              <span className="text-xs text-[var(--text-secondary)]">1 al 15 de Agosto, 2026</span>
            </div>
            <h2 className="text-xl font-extrabold text-[var(--text-primary)] mt-2">
              Nómina Quincenal de Planta Textilera
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <span className="text-xs text-[var(--text-secondary)] block">Total Percepciones</span>
              <span className="text-xl font-bold text-[var(--text-primary)]">$35,400.00 MXN</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-[var(--text-secondary)] block">Total Retenciones</span>
              <span className="text-xl font-bold text-rose-500">-$4,779.45 MXN</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-[var(--text-secondary)] block">Neto a Dispersar</span>
              <span className="text-2xl font-extrabold text-emerald-500">$30,620.55 MXN</span>
            </div>
          </div>
        </div>
      </div>

      {/* Receipts Table & Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Receipts List */}
        <div className="lg:col-span-2 rh-card p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
            <h3 className="text-lg font-bold text-[var(--text-primary)]">Recibos de Nómina Calculados ({receipts.length})</h3>
            <span className="text-xs text-[var(--text-secondary)]">Haz clic en un recibo para ver el desglose fiscal</span>
          </div>

          <div className="space-y-3">
            {receipts.map((rec) => (
              <div 
                key={rec.id}
                onClick={() => setSelectedReceipt(rec)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  selectedReceipt?.id === rec.id
                    ? "bg-navy-50/70 dark:bg-navy-950/40 border-[#002B49]"
                    : "bg-[var(--bg-hover)] border-[var(--border)] hover:border-[#002B49]"
                }`}
              >
                <div>
                  <div className="font-bold text-base text-[var(--text-primary)]">{rec.name}</div>
                  <div className="text-xs text-[var(--text-secondary)]">{rec.puesto}</div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-sm font-bold text-[var(--text-primary)]">${rec.neto.toFixed(2)} MXN</div>
                    <div className="text-xs text-[var(--text-secondary)]">Sueldo: ${rec.sueldo.toFixed(2)}</div>
                  </div>
                  <ChevronRight size={18} className="text-[var(--text-secondary)]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Receipt Fiscal Breakdown */}
        <div className="rh-card p-6 space-y-6">
          <h3 className="text-lg font-bold text-[var(--text-primary)] border-b border-[var(--border)] pb-3">
            Desglose Fiscal SAT / IMSS
          </h3>

          {selectedReceipt ? (
            <div className="space-y-5">
              <div>
                <span className="text-xs font-mono text-[#002B49] dark:text-navy-300 font-bold">{selectedReceipt.id}</span>
                <h4 className="text-base font-bold text-[var(--text-primary)]">{selectedReceipt.name}</h4>
                <p className="text-xs text-[var(--text-secondary)]">{selectedReceipt.puesto}</p>
              </div>

              <div className="space-y-2 border-t border-[var(--border)] pt-4">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">Percepciones (+):</span>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">Sueldo Quincenal (15 días)</span>
                  <span className="font-semibold text-[var(--text-primary)]">${selectedReceipt.sueldo.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-2 border-t border-[var(--border)] pt-4">
                <span className="text-xs font-bold text-rose-500 uppercase tracking-wider block">Deducciones Ley (-):</span>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">ISR Retenido Art. 96 LISR</span>
                  <span className="font-mono text-rose-500">-${selectedReceipt.isr.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">IMSS Cuota Obrera</span>
                  <span className="font-mono text-rose-500">-${selectedReceipt.imss.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-[var(--border)] pt-4 flex justify-between items-center">
                <span className="text-sm font-bold text-[var(--text-primary)]">Neto Quincenal:</span>
                <span className="text-xl font-extrabold text-emerald-500">${selectedReceipt.neto.toFixed(2)} MXN</span>
              </div>

              <button className="w-full py-2.5 rounded-xl text-xs font-semibold bg-[var(--bg-hover)] border border-[var(--border)] hover:border-[#002B49] text-[var(--text-primary)] flex items-center justify-center gap-2">
                <Download size={14} />
                <span>Descargar Recibo en PDF / XML</span>
              </button>
            </div>
          ) : (
            <div className="text-center py-12 text-[var(--text-secondary)] text-sm space-y-2">
              <FileText size={32} className="mx-auto opacity-50" />
              <p>Selecciona un colaborador de la lista para ver el cálculo detallado de ISR e IMSS.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
