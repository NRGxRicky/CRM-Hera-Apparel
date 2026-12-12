"use client";

import { useState, useMemo } from "react";
import { 
  Users, 
  Building2, 
  ChevronDown, 
  ChevronRight, 
  UserCheck, 
  Download,
  Share2,
  Layers,
  Network,
  Search,
  Filter,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Briefcase,
  Clock,
  Mail,
  Phone,
  UserPlus,
  AlertCircle,
  X,
  ExternalLink,
  ChevronUp,
  Zap
} from "lucide-react";
import Link from "next/link";
import { useHeraStore } from "@/lib/store/hera-store";

interface OrgNode {
  id: string;
  name: string;
  puesto: string;
  depto: string;
  turno: "Matutino" | "Vespertino" | "Mixto" | "Administrativo";
  status: "Ocupado" | "Vacante";
  email?: string;
  extension?: string;
  centroCosto: string;
  avatarBg: string;
  photoUrl?: string;
  reportesDirectos: number;
  subordinados?: OrgNode[];
}

const organigramaData: OrgNode = {
  id: "EMP-000",
  name: "Fausto Apanco",
  puesto: "Director General",
  depto: "Dirección General",
  turno: "Administrativo",
  status: "Ocupado",
  email: "f.apanco@hera-apparel.com",
  extension: "Ext. 101",
  centroCosto: "CC-100 Dirección General",
  avatarBg: "bg-[#002B49]",
  reportesDirectos: 3,
  subordinados: [
    {
      id: "EMP-002",
      name: "Lic. Sandra Sánchez Balderas",
      puesto: "Gerente de Recursos Humanos",
      depto: "Administración y RH",
      turno: "Administrativo",
      status: "Ocupado",
      email: "sandra.sanchez@hera-apparel.com",
      extension: "Ext. 201",
      centroCosto: "CC-200 Recursos Humanos",
      avatarBg: "bg-[#002B49]",
      reportesDirectos: 2,
      subordinados: [
        {
          id: "EMP-010",
          name: "Lic. Sofía Ruiz Castro",
          puesto: "Jefa de Reclutamiento, DNC & ISO",
          depto: "Administración y RH",
          turno: "Administrativo",
          status: "Ocupado",
          email: "sofia.ruiz@hera-apparel.com",
          extension: "Ext. 204",
          centroCosto: "CC-200 Recursos Humanos",
          avatarBg: "bg-emerald-600",
          reportesDirectos: 0
        },
        {
          id: "EMP-011",
          name: "CP. Miguel Ángel Ortiz",
          puesto: "Jefe de Nóminas, IMSS & Dynamics AX",
          depto: "Administración y RH",
          turno: "Administrativo",
          status: "Ocupado",
          email: "miguel.ortiz@hera-apparel.com",
          extension: "Ext. 205",
          centroCosto: "CC-200 Recursos Humanos",
          avatarBg: "bg-sky-600",
          reportesDirectos: 0
        }
      ]
    },
    {
      id: "EMP-001",
      name: "Ing. Carlos Mendoza Silva",
      puesto: "Gerente de Planta Tejido & Teñido",
      depto: "Planta Tejido y Teñido",
      turno: "Mixto",
      status: "Ocupado",
      email: "carlos.mendoza@hera-apparel.com",
      extension: "Ext. 301",
      centroCosto: "CC-300 Planta Tejido",
      avatarBg: "bg-[#003456]",
      reportesDirectos: 3,
      subordinados: [
        {
          id: "EMP-005",
          name: "Jorge Luis Ramírez Nava",
          puesto: "Supervisor de Maquinaria y Teñido",
          depto: "Planta Tejido y Teñido",
          turno: "Matutino",
          status: "Ocupado",
          email: "jorge.ramirez@hera-apparel.com",
          extension: "Ext. 312",
          centroCosto: "CC-300 Planta Tejido",
          avatarBg: "bg-navy-500",
          reportesDirectos: 24
        },
        {
          id: "VAC-001",
          name: "Posición Vacante (En Selección)",
          puesto: "Supervisor de Turno Vespertino",
          depto: "Planta Tejido y Teñido",
          turno: "Vespertino",
          status: "Vacante",
          centroCosto: "CC-300 Planta Tejido",
          avatarBg: "bg-amber-600",
          reportesDirectos: 18
        },
        {
          id: "EMP-012",
          name: "Téc. Laura Martínez Solís",
          puesto: "Coordinadora de Calidad Textil (ISO 9001)",
          depto: "Planta Tejido y Teñido",
          turno: "Matutino",
          status: "Ocupado",
          email: "laura.martinez@hera-apparel.com",
          extension: "Ext. 315",
          centroCosto: "CC-300 Planta Tejido",
          avatarBg: "bg-teal-600",
          reportesDirectos: 6
        }
      ]
    },
    {
      id: "EMP-003",
      name: "Ing. Roberto Hernández Ríos",
      puesto: "Gerente de Corte & Confección",
      depto: "Corte y Confección",
      turno: "Mixto",
      status: "Ocupado",
      email: "roberto.hernandez@hera-apparel.com",
      extension: "Ext. 401",
      centroCosto: "CC-400 Corte y Confección",
      avatarBg: "bg-sky-700",
      reportesDirectos: 2,
      subordinados: [
        {
          id: "EMP-004",
          name: "María Elena Torres Vega",
          puesto: "Supervisora de Líneas de Costura",
          depto: "Corte y Confección",
          turno: "Matutino",
          status: "Ocupado",
          email: "maria.torres@hera-apparel.com",
          extension: "Ext. 410",
          centroCosto: "CC-400 Corte y Confección",
          avatarBg: "bg-[#2C6188]",
          reportesDirectos: 32
        },
        {
          id: "EMP-013",
          name: "Patricia Delgado Vega",
          puesto: "Supervisora de Ensamble y Acabados",
          depto: "Corte y Confección",
          turno: "Vespertino",
          status: "Ocupado",
          email: "patricia.delgado@hera-apparel.com",
          extension: "Ext. 414",
          centroCosto: "CC-400 Corte y Confección",
          avatarBg: "bg-blue-600",
          reportesDirectos: 28
        }
      ]
    }
  ]
};

export default function OrganigramaPage() {
  const { empleados, modo } = useHeraStore();
  const [collapsedNodes, setCollapsedNodes] = useState<Record<string, boolean>>({});
  const [selectedNode, setSelectedNode] = useState<OrgNode | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepto, setSelectedDepto] = useState("TODOS");
  const [zoomLevel, setZoomLevel] = useState(1);

  // Generación reactiva del árbol integrando colaboradores de muestreo en vivo
  const treeData = useMemo(() => {
    const root: OrgNode = JSON.parse(JSON.stringify(organigramaData));
    
    // Mapear IDs existentes en la plantilla directiva base
    const existingIds = new Set<string>();
    const collectIds = (node: OrgNode) => {
      existingIds.add(node.id);
      node.subordinados?.forEach(collectIds);
    };
    collectIds(root);

    // Filtrar los colaboradores cargados en tiempo real que no estén ya en la raíz
    const extraEmployees = empleados.filter((e) => !existingIds.has(e.id));
    if (extraEmployees.length > 0 && root.subordinados) {
      extraEmployees.forEach((emp) => {
        // Encontrar la gerencia correspondiente por coincidencia de departamento
        const targetManager = root.subordinados?.find((mgr) => 
          mgr.depto.toLowerCase().includes(emp.depto.toLowerCase()) || 
          emp.depto.toLowerCase().includes(mgr.depto.toLowerCase())
        ) || root.subordinados?.[0];

        if (targetManager) {
          if (!targetManager.subordinados) targetManager.subordinados = [];
          targetManager.subordinados.push({
            id: emp.id,
            name: emp.name,
            puesto: emp.puesto,
            depto: emp.depto,
            turno: emp.turno,
            status: "Ocupado",
            email: emp.email,
            centroCosto: `CC-${emp.depto.slice(0, 3).toUpperCase()}`,
            avatarBg: emp.avatarBg || "bg-[#002B49]",
            photoUrl: emp.photoUrl,
            reportesDirectos: 0
          });
        }
      });
    }
    return root;
  }, [empleados]);

  const toggleNode = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCollapsedNodes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => setCollapsedNodes({});
  const collapseAll = () => {
    setCollapsedNodes({
      "EMP-000": false,
      "EMP-002": true,
      "EMP-001": true,
      "EMP-003": true
    });
  };

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.15, 1.4));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.15, 0.65));
  const handleZoomReset = () => setZoomLevel(1);

  const matchesSearch = (node: OrgNode): boolean => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return node.name.toLowerCase().includes(term) ||
           node.puesto.toLowerCase().includes(term) ||
           node.id.toLowerCase().includes(term);
  };

  const renderTreeNode = (node: OrgNode) => {
    const isCollapsed = collapsedNodes[node.id];
    const hasChildren = node.subordinados && node.subordinados.length > 0;
    const isVacant = node.status === "Vacante";
    const isMatched = searchTerm ? matchesSearch(node) : false;
    const isDeptMatched = selectedDepto === "TODOS" || node.depto === selectedDepto;

    return (
      <div key={node.id} className="flex flex-col items-center">
        {/* Card del Nodo */}
        <div 
          onClick={() => setSelectedNode(node)}
          className={`rh-card p-4 w-80 cursor-pointer transition-all relative border ${
            isVacant 
              ? "border-dashed border-amber-400 bg-amber-50/30 dark:bg-amber-950/20" 
              : "border-[var(--border)] bg-[var(--bg-card)] hover:border-[#002B49] dark:hover:border-[#002B49]"
          } ${isMatched ? "ring-2 ring-navy-400 scale-105 shadow-xl" : "shadow-sm"} ${
            !isDeptMatched && selectedDepto !== "TODOS" ? "opacity-35" : "opacity-100"
          }`}
        >
          {/* Badge de Estatus / Turno */}
          <div className="flex justify-between items-center mb-2.5">
            <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${
              isVacant 
                ? "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-300" 
                : "bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300"
            }`}>
              {isVacant ? "⚠️ En Reclutamiento" : `Turno ${node.turno}`}
            </span>
            <span className="text-[10px] font-mono text-[var(--text-secondary)] font-semibold">
              {node.id}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl ${node.avatarBg} text-white font-bold flex items-center justify-center text-sm shadow-sm shrink-0 border border-white/20`}>
              {isVacant ? <UserPlus size={20} /> : node.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
            </div>

            <div className="overflow-hidden flex-1">
              <h4 className="font-bold text-sm text-[var(--text-primary)] truncate leading-snug">
                {node.name}
              </h4>
              <p className="text-xs font-semibold text-[#002B49] dark:text-navy-300 truncate mt-0.5">
                {node.puesto}
              </p>
              <span className="text-[11px] text-[var(--text-secondary)] block truncate">
                {node.depto}
              </span>
            </div>
          </div>

          {/* Span of Control Footer */}
          <div className="mt-3 pt-2.5 border-t border-[var(--border)] flex justify-between items-center text-[11px] text-[var(--text-secondary)]">
            <span className="flex items-center gap-1 font-medium">
              <Users size={12} className="text-[#002B49]" />
              {node.reportesDirectos > 0 ? `${node.reportesDirectos} a cargo` : "Especialista"}
            </span>
            <span className="text-[10px] font-mono text-slate-400 truncate max-w-[120px]">
              {node.centroCosto.split(" ")[0]}
            </span>
          </div>

          {/* Botón de Colapso */}
          {hasChildren && (
            <button 
              onClick={(e) => toggleNode(node.id, e)}
              className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-[#002B49] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform border border-white"
              title={isCollapsed ? "Expandir reportes" : "Colapsar reportes"}
            >
              {isCollapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
            </button>
          )}
        </div>

        {/* Subordinados / Líneas Jerárquicas */}
        {hasChildren && !isCollapsed && (
          <div className="flex flex-col items-center mt-7">
            <div className="w-0.5 h-6 bg-[var(--border)]"></div>
            <div className="flex gap-8 border-t-2 border-[var(--border)] pt-7 relative">
              {node.subordinados!.map(sub => renderTreeNode(sub))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2">
      {/* Banner de Modo Muestreo Activo en Vivo */}
      {modo === "muestreo" && (
        <div className="bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-[#002B49]/10 border border-amber-300 dark:border-amber-700 p-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-lg bg-amber-500 text-white shadow-sm shrink-0">
              <Zap size={16} />
            </span>
            <div>
              <div className="text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center gap-2">
                <span>Organigrama Sincronizado con Muestreo en Vivo</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-200 dark:bg-amber-900/60 text-amber-900 dark:text-amber-300 font-extrabold">
                  {empleados.length} Colaboradores en Planta
                </span>
              </div>
              <p className="text-[11px] text-amber-800/80 dark:text-amber-300/80">
                Los colaboradores cargados para la sesión ejecutiva se reflejan automáticamente bajo sus gerencias y supervisiones.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Header Corporativo HERA APPAREL */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[var(--border)] pb-6 gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Centro de Mando & Organigrama
            </h1>
            <span className="text-[11px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-0.5 rounded-full border border-slate-300">
              HERA APPAREL
            </span>
          </div>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Estructura de mando, tramos de control operativo (Span of Control) y cobertura por turnos de planta
          </p>
        </div>

        {/* Acciones Superiores */}
        <div className="flex items-center gap-3">
          <button 
            onClick={expandAll}
            className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)]"
          >
            Expandir Todo
          </button>
          <button 
            onClick={collapseAll}
            className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)]"
          >
            Colapsar a Gerencias
          </button>
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-[#002B49] hover:bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md"
          >
            <Download size={14} />
            <span>Exportar Vista PDF</span>
          </button>
        </div>
      </div>

      {/* KPI Stats de Mando Operativo (100% operativos, CERO género) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rh-card p-4 border-l-4 border-l-[#002B49]">
          <div className="flex justify-between items-center text-xs text-[var(--text-secondary)] font-semibold">
            <span>Plantilla en Planta</span>
            <span className="text-emerald-600 font-bold">98.9% Cobertura</span>
          </div>
          <div className="text-2xl font-black text-[var(--text-primary)] mt-1">1,248 Plazas</div>
          <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">Autorizadas en Dynamics AX</p>
        </div>

        <div className="rh-card p-4 border-l-4 border-l-[#002B49]">
          <div className="text-xs text-[var(--text-secondary)] font-semibold">Tramos de Control (Span)</div>
          <div className="text-2xl font-black text-[#002B49] mt-1">1 : 16 Promedio</div>
          <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">Ratio supervisor / operadores</p>
        </div>

        <div className="rh-card p-4 border-l-4 border-l-amber-500">
          <div className="flex justify-between items-center text-xs text-[var(--text-secondary)] font-semibold">
            <span>Vacantes en Reclutamiento</span>
            <span className="text-amber-600 font-bold">Prioridad Alta</span>
          </div>
          <div className="text-2xl font-black text-amber-600 mt-1">14 Puestos</div>
          <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">Turno Vespertino / Corte</p>
        </div>

        <div className="rh-card p-4 border-l-4 border-l-emerald-600">
          <div className="text-xs text-[var(--text-secondary)] font-semibold">Líneas de Producción</div>
          <div className="text-2xl font-black text-emerald-600 mt-1">100% Activas</div>
          <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">Tejido, Teñido, Corte, Confección</p>
        </div>
      </div>

      {/* Barra de Controles: Filtros, Búsqueda y Zoom */}
      <div className="rh-card p-3.5 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Buscador */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={16} />
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por colaborador o puesto..."
            className="w-full bg-[var(--bg-app)] border border-[var(--border)] rounded-lg pl-9 pr-3 py-1.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[#002B49]"
          />
        </div>

        {/* Filtro por Departamento */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter size={14} className="text-[var(--text-secondary)]" />
          <select 
            value={selectedDepto}
            onChange={(e) => setSelectedDepto(e.target.value)}
            className="bg-[var(--bg-app)] border border-[var(--border)] rounded-lg px-3 py-1.5 text-xs text-[var(--text-primary)] focus:outline-none"
          >
            <option value="TODOS">Todos los Departamentos</option>
            <option value="Dirección General">Dirección General</option>
            <option value="Administración y RH">Administración y RH</option>
            <option value="Planta Tejido y Teñido">Planta Tejido y Teñido</option>
            <option value="Corte y Confección">Corte y Confección</option>
          </select>
        </div>

        {/* Controles de Zoom */}
        <div className="flex items-center gap-1.5 self-end md:self-auto border border-[var(--border)] rounded-lg p-1 bg-[var(--bg-app)]">
          <button 
            onClick={handleZoomOut} 
            className="p-1.5 hover:bg-[var(--bg-hover)] rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            title="Alejar"
          >
            <ZoomOut size={16} />
          </button>
          <span className="text-xs font-mono font-bold px-2 text-[var(--text-primary)]">
            {Math.round(zoomLevel * 100)}%
          </span>
          <button 
            onClick={handleZoomIn} 
            className="p-1.5 hover:bg-[var(--bg-hover)] rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            title="Acercar"
          >
            <ZoomIn size={16} />
          </button>
          <button 
            onClick={handleZoomReset} 
            className="p-1.5 hover:bg-[var(--bg-hover)] rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)] ml-1 border-l border-[var(--border)] pl-2"
            title="Restablecer vista"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Contenedor del Lienzo del Organigrama */}
      <div className="rh-card p-10 overflow-x-auto min-h-[620px] flex justify-center items-start bg-[var(--bg-app)] border border-[var(--border)] rounded-2xl relative">
        <div 
          style={{ transform: `scale(${zoomLevel})`, transformOrigin: "top center", transition: "transform 0.15s ease-out" }}
        >
          {renderTreeNode(treeData)}
        </div>
      </div>

      {/* Drawer Lateral: Ficha Rápida del Colaborador */}
      {selectedNode && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-xs p-0">
          <div className="rh-card h-full w-full max-w-md p-6 space-y-6 shadow-2xl overflow-y-auto animate-slideLeft border-l border-[var(--border)] bg-[var(--bg-surface)]">
            
            {/* Header del Drawer */}
            <div className="flex items-start justify-between border-b border-[var(--border)] pb-4">
              <div className="flex items-center gap-3.5">
                <div className={`w-14 h-14 rounded-xl ${selectedNode.avatarBg} text-white font-extrabold text-xl flex items-center justify-center shadow-md border border-white/20`}>
                  {selectedNode.status === "Vacante" ? <UserPlus size={24} /> : selectedNode.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-[var(--text-primary)] leading-snug">
                    {selectedNode.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#002B49] mt-0.5">{selectedNode.puesto}</p>
                  <span className="text-[11px] text-[var(--text-secondary)]">{selectedNode.id}</span>
                </div>
              </div>

              <button 
                onClick={() => setSelectedNode(null)}
                className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Datos Operativos y de Planta */}
            <div className="space-y-4 text-xs">
              <div className="rh-card p-4 space-y-2.5 bg-[var(--bg-hover)]">
                <div className="flex justify-between py-1 border-b border-[var(--border)]">
                  <span className="text-[var(--text-secondary)]">Estatus en Planta:</span>
                  <span className={`font-bold ${selectedNode.status === "Vacante" ? "text-amber-600" : "text-emerald-600"}`}>
                    {selectedNode.status === "Vacante" ? "Vacante en Proceso" : "Puesto Ocupado"}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--border)]">
                  <span className="text-[var(--text-secondary)]">Turno Operativo:</span>
                  <span className="font-bold text-[var(--text-primary)]">Turno {selectedNode.turno}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--border)]">
                  <span className="text-[var(--text-secondary)]">Centro de Costo AX:</span>
                  <span className="font-mono font-bold text-[var(--text-primary)]">{selectedNode.centroCosto}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[var(--text-secondary)]">Tramo de Control:</span>
                  <span className="font-bold text-[#002B49]">
                    {selectedNode.reportesDirectos > 0 ? `${selectedNode.reportesDirectos} colaboradores directos` : "Línea individual"}
                  </span>
                </div>
              </div>

              {/* Contacto Interno */}
              {selectedNode.email && (
                <div className="rh-card p-4 space-y-2">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[10px]">
                    Canales de Comunicación
                  </h4>
                  <div className="flex items-center gap-2 text-[var(--text-secondary)] py-1">
                    <Mail size={14} className="text-[#002B49]" />
                    <span className="font-mono text-slate-700 dark:text-slate-300">{selectedNode.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[var(--text-secondary)] py-1">
                    <Phone size={14} className="text-emerald-600" />
                    <span className="font-mono text-slate-700 dark:text-slate-300">{selectedNode.extension} (Planta Tepeji)</span>
                  </div>
                </div>
              )}

              {/* Botón hacia Expediente Completo */}
              {selectedNode.status !== "Vacante" && (
                <Link
                  href="/empleados"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#002B49] hover:bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all block text-center"
                >
                  <ExternalLink size={14} />
                  <span>Ver Expediente 360° en Directorio</span>
                </Link>
              )}
            </div>

            {/* Footer Cerrar */}
            <div className="pt-2 border-t border-[var(--border)] flex justify-end">
              <button 
                onClick={() => setSelectedNode(null)}
                className="px-4 py-2 text-xs font-semibold rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              >
                Cerrar Panel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
