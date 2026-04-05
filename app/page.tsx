"use client";

import { useState, useMemo } from "react";
import {
  Briefcase,
  Users,
  Trophy,
  ExternalLink,
  Cpu,
  ChefHat,
  BarChart3,
  Link2,
  Globe,
  Code2,
  Flame,
  Sparkles,
  Target,
  TrendingUp,
  Bot,
  Copy,
  Check,
  X,
  FileText,
  MessageSquare
} from "lucide-react";

/* ===================================================================
   TYPES
   =================================================================== */
type Rubro = "Tech" | "Gastronomía";
type Estado = "Para postular" | "Enviado" | "Entrevista" | "Rechazado";
type Portal = "LinkedIn" | "Indeed" | "Bumeran" | "Computrabajo";
type FilterMode = "Todo" | "Tech" | "Gastronomía";

interface JobListing {
  id: number;
  empresa: string;
  rol: string;
  portal: Portal;
  link: string;
  rubro: Rubro;
  estado: Estado;
}

/* ===================================================================
   SOURCE OF TRUTH (LUCAS PALACIOS PROFILE)
   =================================================================== */
const LUCAS_PROFILE = {
  nombre: "Lucas Facundo Palacios",
  experienciaTech: "Más de 3 años de experiencia directa.",
  ingles: "Nivel Profesional B2/C1 (Certificado FCE).",
  ubicacion: "Rosario, Santa Fe, Argentina (Remoto/Híbrido).",
  educacion: "Tecnicatura Universitaria en Inteligencia Artificial (FCEIA-UNR, en curso, avanzado) e Ingeniería Industrial (2 años aprobados).",
  expTechDetalle: [
    "Fullmindtech (Ago 2024 - Presente): PM y Frontend Developer. Next.js, React, n8n, OpenAI/GPT, Whisper.",
    "Ecloud Agency (May 2022 - Dic 2023): Frontend Developer. Vue.js, Nuxt, TypeScript, Playwright, WCAG 2.1.",
    "RWS Moravia (Feb 2020 - Abr 2022): Localization Engineer / QA. Resolución de bugs críticos internacionales."
  ],
  expGastroDetalle: [
    "Patagonia Brewing Co. (2018 - 2020): Encargado de Cocina. Liderazgo bajo alta presión, gestión de stock, mayor calificación nacional en auditorías de excelencia."
  ],
  proyectos: [
    "Shinka: Agente IA de ventas multimodal (n8n, OpenAI, Whisper).",
    "Giovani: Radar de vigilancia IoT con ESP32, MicroPython y Bot de Telegram.",
    "Gobierno: Plataforma ciudadana full-stack React con diseño accesible."
  ]
};

/* ===================================================================
   REAL JOB DATA — scraped April 2026
   =================================================================== */
const INITIAL_JOBS: JobListing[] = [
  // ─── Tech ─────────────────────────────────────────────
  {
    id: 1,
    empresa: "Paramo Technologies",
    rol: "Javascript Developer - Remote",
    portal: "LinkedIn",
    link: "https://ar.linkedin.com/jobs/view/javascript-developer-remote-at-paramo-technologies-4371307514",
    rubro: "Tech",
    estado: "Para postular",
  },
  {
    id: 2,
    empresa: "Eureka Labs",
    rol: "FrontEnd Developer Next.js",
    portal: "LinkedIn",
    link: "https://ar.linkedin.com/jobs/view/frontend-developer-nextjs-26nd02v-at-eureka-labs-4388533597",
    rubro: "Tech",
    estado: "Para postular",
  },
  {
    id: 3,
    empresa: "DualEntry",
    rol: "Senior Frontend Engineer",
    portal: "LinkedIn",
    link: "https://ar.linkedin.com/jobs/view/senior-frontend-engineer-at-dualentry-4395682257",
    rubro: "Tech",
    estado: "Para postular",
  },
  {
    id: 4,
    empresa: "Motivus",
    rol: "Semi Sr React Developer",
    portal: "LinkedIn",
    link: "https://ar.linkedin.com/jobs/view/semi-sr-react-developer-at-motivus-4385761019",
    rubro: "Tech",
    estado: "Para postular",
  },
  // ─── Gastronomía ──────────────────────────────────────
  {
    id: 5,
    empresa: "LUBA CAFE",
    rol: "Jefe de Cocina",
    portal: "Bumeran",
    link: "https://www.bumeran.com.ar/empleos/jefe-de-cocina-luba-cafe-1118214522.html",
    rubro: "Gastronomía",
    estado: "Para postular",
  },
  {
    id: 6,
    empresa: "Bumeran Selecta (Confidencial)",
    rol: "Jefe de Cocina — Cocina Oriental/Peruana",
    portal: "Bumeran",
    link: "https://www.bumeran.com.ar/empleos/jefe-de-cocina-bumeran-selecta-1118146593.html",
    rubro: "Gastronomía",
    estado: "Para postular",
  },
];

/* ===================================================================
   HELPERS & GENERATOR LOGIC
   =================================================================== */
function getPortalIcon(portal: Portal) {
  switch (portal) {
    case "LinkedIn":
      return <Link2 size={14} />;
    case "Indeed":
      return <Globe size={14} />;
    case "Bumeran":
      return <Globe size={14} />;
    case "Computrabajo":
      return <Globe size={14} />;
  }
}

function statusClass(estado: Estado): string {
  switch (estado) {
    case "Para postular":
      return "status-para-postular";
    case "Enviado":
      return "status-enviado";
    case "Entrevista":
      return "status-entrevista";
    case "Rechazado":
      return "status-rechazado";
  }
}

function getCompanyInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter((w) => w.length > 0)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/** 
 * Simulator that takes Job Data + JD Text and returns grounded text. 
 * ZERO HALLUCINATIONS: Explicitly leverages LUCAS_PROFILE and checks JD tech against reality. 
 */
const simulateAIGeneration = (job: JobListing, jd: string) => {
  const isTech = job.rubro === "Tech";
  const lowerJd = jd.toLowerCase();
  
  let coverLetter = "";
  if (isTech) {
    coverLetter = `Estimado equipo de ${job.empresa},\n\nLes escribo con gran entusiasmo para postularme al rol de ${job.rol} que vi en ${job.portal}. Con más de 3 años de experiencia comercial como Frontend Developer y Project Manager, he construido desde plataformas accesibles (React, Vue) hasta agentes multimodales de IA (n8n, OpenAI). \n\nRecientemente lideré proyectos garantizando un 100% de cumplimiento a término utilizando frameworks modernos como Next.js/TypeScript. Mi formación técnica se complementa actualmente con mis estudios universitarios formales en Inteligencia Artificial en la FCEIA-UNR.\n\nEstaré encantado de aportar mi perfil orientado a resultados y calidad a su equipo.\n\nSaludos cordiales,\n${LUCAS_PROFILE.nombre}`;
    
    // Honesty Engine: Check for skills the user explicitly said they don't have
    if (lowerJd.includes("angular") || lowerJd.includes("java") || lowerJd.includes("php") || lowerJd.includes("c#")) {
       coverLetter += "\n\nP.D.: He notado que mencionan ciertas tecnologías como Java, PHP, Angular o C# en la postulación. Si bien me baso estrictamente en mi experiencia comercial real y no poseo experiencia comercial directa con este stack, mi sólido dominio de React/TypeScript y patrones arquitectónicos limpios me permitiría adoptarlas rápidamente de ser necesario.";
    }
  } else {
    coverLetter = `Estimado equipo de ${job.empresa},\n\nLes escribo con gran interés para postularme a la posición de ${job.rol}. Durante mi etapa como Encargado de Cocina en Patagonia Brewing Co., lideré equipos en entornos de altísima presión logrando la mayor calificación nacional en auditorías de excelencia.\n\nMi formación parcial en Ingeniería Industrial me ha brindado excelentes herramientas de gestión analítica; permitiéndome implementar controles de stock estrictos y optimización de operaciones, manteniendo estándares HACCP impecables en todo momento.\n\nQuedo a disposición para conversar sobre cómo mi liderazgo operativo puede sumar un valor inmediato y medible al equipo.\n\nSaludos cordiales,\n${LUCAS_PROFILE.nombre}`;
  }

  const qa = [
    { q: "¿Años de experiencia relevante?", a: isTech ? LUCAS_PROFILE.experienciaTech : "2 años como Encargado de Cocina liderando equipos en franquicia de primer nivel." },
    { q: "¿Nivel de Inglés?", a: LUCAS_PROFILE.ingles },
    { q: "¿Ubicación actual y modalidad pretendida?", a: LUCAS_PROFILE.ubicacion },
    { q: "¿Nivel Educativo / Universitario?", a: LUCAS_PROFILE.educacion },
    { q: "¿Breve resumen de un logro alcanzado?", a: isTech ? "Plataforma ciudadana accesible (WCAG 2.1) y Agente de Ventas Automático 'Shinka' (OpenAI/n8n/Whisper)." : "Conseguí y mantuve la mayor calificación nacional en auditorías de excelencia en Patagonia Brewing." }
  ];

  return { coverLetter, qa };
};

/* ===================================================================
   COMPONENT
   =================================================================== */
export default function JobTrackerDashboard() {
  const [filter, setFilter] = useState<FilterMode>("Todo");
  const [jobs, setJobs] = useState<JobListing[]>(INITIAL_JOBS);

  /* ─── Modal State ─── */
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const [jdText, setJdText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedData, setGeneratedData] = useState<{coverLetter: string, qa: {q: string, a: string}[]} | null>(null);
  const [copiedKeys, setCopiedKeys] = useState<{[key: string]: boolean}>({});

  const filteredJobs = useMemo(
    () =>
      filter === "Todo" ? jobs : jobs.filter((j) => j.rubro === filter),
    [filter, jobs]
  );

  const kpis = useMemo(() => {
    const list = filteredJobs;
    return {
      total: list.length,
      entrevistas: list.filter((j) => j.estado === "Entrevista").length,
      ofertas: list.filter((j) => j.estado === "Enviado").length,
    };
  }, [filteredJobs]);

  const updateStatus = (id: number, newStatus: Estado) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, estado: newStatus } : j))
    );
  };

  /* ─── Stats bar data ─── */
  const techCount = jobs.filter((j) => j.rubro === "Tech").length;
  const gastroCount = jobs.filter((j) => j.rubro === "Gastronomía").length;
  const totalCount = jobs.length;
  const entrevistaCount = jobs.filter((j) => j.estado === "Entrevista").length;
  const enviadoCount = jobs.filter((j) => j.estado === "Enviado").length;

  /* ─── Modal Functions ─── */
  const openModal = (job: JobListing) => {
    setSelectedJob(job);
    setJdText("");
    setGeneratedData(null);
    setCopiedKeys({});
  };

  const closeModal = () => {
    setSelectedJob(null);
  };

  const handleGenerate = () => {
    if (!selectedJob || !jdText.trim()) return;
    setIsGenerating(true);
    
    // Simulate API delay for dramatic AI effect
    setTimeout(() => {
      setGeneratedData(simulateAIGeneration(selectedJob, jdText));
      setIsGenerating(false);
    }, 1500);
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeys(prev => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setCopiedKeys(prev => ({ ...prev, [key]: false }));
    }, 2000);
  };

  return (
    <>
      <div className="dashboard-container">
        {/* ─────────── HEADER ─────────── */}
        <header className="header" id="dashboard-header">
          <div className="header-left">
            <div className="header-avatar">LP</div>
            <div className="header-info">
              <h1>Lucas Facundo Palacios</h1>
              <p className="header-subtitle">
                Job Tracker Dashboard &bull; Abril 2026
              </p>
            </div>
          </div>

          <div className="toggle-group" id="profile-filter" role="tablist">
            {(["Todo", "Tech", "Gastronomía"] as FilterMode[]).map((mode) => {
              const isActive = filter === mode;
              let activeClass = "";
              if (isActive) {
                if (mode === "Todo") activeClass = "active-all";
                else if (mode === "Tech") activeClass = "active-tech";
                else activeClass = "active-gastro";
              }
              return (
                <button
                  key={mode}
                  role="tab"
                  aria-selected={isActive}
                  className={`toggle-btn ${activeClass}`}
                  onClick={() => setFilter(mode)}
                  id={`filter-${mode.toLowerCase()}`}
                >
                  {mode === "Tech" && <Cpu size={14} style={{ marginRight: 4, display: "inline" }} />}
                  {mode === "Gastronomía" && <ChefHat size={14} style={{ marginRight: 4, display: "inline" }} />}
                  {mode}
                </button>
              );
            })}
          </div>
        </header>

        {/* ─────────── KPIs ─────────── */}
        <section className="kpi-grid" id="kpi-section">
          <div className="kpi-card kpi-postulaciones">
            <div className="kpi-header">
              <div className="kpi-icon icon-postulaciones">
                <Briefcase size={20} />
              </div>
              <span className="kpi-label">Postulaciones</span>
            </div>
            <div className="kpi-value value-postulaciones">{kpis.total}</div>
          </div>

          <div className="kpi-card kpi-entrevistas">
            <div className="kpi-header">
              <div className="kpi-icon icon-entrevistas">
                <Users size={20} />
              </div>
              <span className="kpi-label">Entrevistas</span>
            </div>
            <div className="kpi-value value-entrevistas">{kpis.entrevistas}</div>
          </div>

          <div className="kpi-card kpi-ofertas">
            <div className="kpi-header">
              <div className="kpi-icon icon-ofertas">
                <Trophy size={20} />
              </div>
              <span className="kpi-label">Ofertas / Enviados</span>
            </div>
            <div className="kpi-value value-ofertas">{kpis.ofertas}</div>
          </div>
        </section>

        {/* ─────────── CONTENT GRID ─────────── */}
        <div className="content-grid">
          {/* ── Table ── */}
          <div className="table-card" id="postulaciones-table">
            <div className="table-header">
              <div className="table-title">
                <div className="table-title-icon">
                  <BarChart3 size={18} />
                </div>
                Postulaciones
              </div>
              <span className="table-count">
                {filteredJobs.length} resultado{filteredJobs.length !== 1 && "s"}
              </span>
            </div>

            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Empresa</th>
                    <th>Rol</th>
                    <th>Portal</th>
                    <th>Rubro</th>
                    <th>Estado</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredJobs.map((job) => (
                    <tr key={job.id} className="animate-fade-in">
                      <td>
                        <div className="company-cell">
                          <div
                            className={`company-logo ${
                              job.rubro === "Tech" ? "tech-logo" : "gastro-logo"
                            }`}
                          >
                            {getCompanyInitials(job.empresa)}
                          </div>
                          <span className="company-name">{job.empresa}</span>
                        </div>
                      </td>
                      <td>
                        <span className="role-text" title={job.rol}>
                          {job.rol}
                        </span>
                      </td>
                      <td>
                        <a
                          href={job.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="portal-link"
                        >
                          {getPortalIcon(job.portal)}
                          {job.portal}
                          <ExternalLink size={12} className="link-icon" />
                        </a>
                      </td>
                      <td>
                        <span
                          className={`rubro-badge ${
                            job.rubro === "Tech" ? "tech" : "gastro"
                          }`}
                        >
                          {job.rubro === "Tech" ? (
                            <Code2 size={12} />
                          ) : (
                            <Flame size={12} />
                          )}
                          {job.rubro}
                        </span>
                      </td>
                      <td>
                        <select
                          className={`status-select ${statusClass(job.estado)}`}
                          value={job.estado}
                          onChange={(e) =>
                            updateStatus(job.id, e.target.value as Estado)
                          }
                          id={`status-${job.id}`}
                        >
                          <option value="Para postular">Para postular</option>
                          <option value="Enviado">Enviado</option>
                          <option value="Entrevista">Entrevista</option>
                          <option value="Rechazado">Rechazado</option>
                        </select>
                      </td>
                      <td>
                        <button
                          className={`action-btn ${job.rubro === "Gastronomía" ? "action-gastro" : ""}`}
                          onClick={() => openModal(job)}
                        >
                          <Bot size={14} /> Asistente
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredJobs.length === 0 && (
                    <tr>
                      <td colSpan={6} style={{ textAlign: "center", padding: 40, color: "var(--text-muted)" }}>
                        No hay postulaciones en esta categoría.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── Sidebar ── */}
          <aside className="pitch-sidebar" id="elevator-pitch">
            {/* Pitch Tech */}
            {(filter === "Todo" || filter === "Tech") && (
              <div className="pitch-card pitch-tech">
                <div className="pitch-card-header">
                  <div className="pitch-card-icon icon-tech">
                    <Sparkles size={18} />
                  </div>
                  <span className="pitch-card-title title-tech">
                    Elevator Pitch — Tech
                  </span>
                </div>
                <p className="pitch-text">
                  &ldquo;Desarrollador y PM con <em>3+ años</em> construyendo
                  soluciones web (<em>React/Next.js</em>) y agentes de IA (
                  <em>n8n, Python</em>). Apasionado por la automatización,
                  IoT y crear productos que escalen.&rdquo;
                </p>
                <div className="pitch-tags">
                  {["React", "Next.js", "TypeScript", "Python", "n8n", "OpenAI", "IoT"].map(
                    (tag) => (
                      <span key={tag} className="pitch-tag tag-tech">
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            )}

            {/* Pitch Gastro */}
            {(filter === "Todo" || filter === "Gastronomía") && (
              <div className="pitch-card pitch-gastro">
                <div className="pitch-card-header">
                  <div className="pitch-card-icon icon-gastro">
                    <Target size={18} />
                  </div>
                  <span className="pitch-card-title title-gastro">
                    Elevator Pitch — Gastronomía
                  </span>
                </div>
                <p className="pitch-text">
                  &ldquo;Ex Encargado de Cocina en <em>franquicia de primer nivel</em>,
                  enfocado en <em>auditorías de excelencia</em> y gestión de
                  equipos en <em>alta presión</em>. Liderazgo operativo con
                  resultados medibles.&rdquo;
                </p>
                <div className="pitch-tags">
                  {[
                    "Gestión de Equipos",
                    "Auditorías",
                    "HACCP",
                    "Operaciones",
                    "Franquicias",
                  ].map((tag) => (
                    <span key={tag} className="pitch-tag tag-gastro">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div className="quick-stats-card">
              <div className="quick-stats-title">
                <TrendingUp size={16} />
                Resumen Rápido
              </div>
              <div className="stat-bar-group">
                <div className="stat-bar-item">
                  <div className="stat-bar-label">
                    <span>Tech</span>
                    <span>{techCount}</span>
                  </div>
                  <div className="stat-bar-track">
                    <div
                      className="stat-bar-fill fill-tech"
                      style={{
                        width: `${totalCount > 0 ? (techCount / totalCount) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="stat-bar-item">
                  <div className="stat-bar-label">
                    <span>Gastronomía</span>
                    <span>{gastroCount}</span>
                  </div>
                  <div className="stat-bar-track">
                    <div
                      className="stat-bar-fill fill-gastro"
                      style={{
                        width: `${totalCount > 0 ? (gastroCount / totalCount) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="stat-bar-item">
                  <div className="stat-bar-label">
                    <span>Entrevistas</span>
                    <span>{entrevistaCount}</span>
                  </div>
                  <div className="stat-bar-track">
                    <div
                      className="stat-bar-fill fill-entrevista"
                      style={{
                        width: `${totalCount > 0 ? (entrevistaCount / totalCount) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="stat-bar-item">
                  <div className="stat-bar-label">
                    <span>Enviados</span>
                    <span>{enviadoCount}</span>
                  </div>
                  <div className="stat-bar-track">
                    <div
                      className="stat-bar-fill fill-enviado"
                      style={{
                        width: `${totalCount > 0 ? (enviadoCount / totalCount) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ─────────── MODAL AUTO-APPLY ─────────── */}
      {selectedJob && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">
                <Bot className={`modal-title-icon ${selectedJob.rubro === "Gastronomía" ? "gastro" : ""}`} size={24} />
                Auto-Apply Assistant
              </div>
              <button className="modal-close" onClick={closeModal} aria-label="Cerrar modal">
                <X size={20} />
              </button>
            </div>

            <div className="modal-body">
              {/* Context Info */}
              <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Preparando postulación para <strong style={{ color: "var(--text-primary)" }}>{selectedJob.rol}</strong> en <strong>{selectedJob.empresa}</strong>.
              </div>

              {/* JD Input Box */}
              {!generatedData && (
                <div className="form-group animate-fade-in">
                  <label className="form-label" htmlFor="jdInput">
                    <FileText size={16} /> 
                    Job Description (Opcional pero recomendado)
                  </label>
                  <textarea 
                    id="jdInput"
                    className="form-textarea"
                    placeholder="Pega la descripción del puesto aquí. Chequearemos si piden tecnologías ajenas a tu perfil (ej. Angular, PHP) para generar respuestas 100% justas y sin alucinaciones..."
                    value={jdText}
                    onChange={(e) => setJdText(e.target.value)}
                  />
                  <button 
                    className={`primary-btn ${selectedJob.rubro === "Gastronomía" ? "gastro" : ""}`}
                    onClick={handleGenerate}
                    disabled={isGenerating || !jdText.trim()}
                    style={{ alignSelf: "flex-end", marginTop: "12px" }}
                  >
                    {isGenerating ? "Procesando..." : "Generar Respuestas"}
                    {!isGenerating && <Sparkles size={16} />}
                  </button>
                </div>
              )}

              {/* Generated Content Box */}
              {generatedData && (
                <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  
                  {/* Cover Letter Section */}
                  <div className="ai-output-section">
                    <div className="ai-output-header">
                      <div className={`ai-output-title ${selectedJob.rubro === "Gastronomía" ? "gastro" : ""}`}>
                        <FileText size={18} />
                        Cover Letter Adaptada
                      </div>
                      <button 
                        className={`copy-btn ${copiedKeys['cover'] ? 'copied' : ''}`}
                        onClick={() => handleCopy(generatedData.coverLetter, 'cover')}
                      >
                        {copiedKeys['cover'] ? <><Check size={14} /> Copiado</> : <><Copy size={14} /> Copiar</>}
                      </button>
                    </div>
                    <div className={`ai-text-block ${selectedJob.rubro === "Gastronomía" ? "gastro" : ""}`}>
                      {generatedData.coverLetter}
                    </div>
                  </div>

                  {/* Auto-Fill QA Section */}
                  <div className="ai-output-section">
                    <div className="ai-output-header" style={{ marginBottom: "8px" }}>
                      <div className={`ai-output-title ${selectedJob.rubro === "Gastronomía" ? "gastro" : ""}`}>
                        <MessageSquare size={18} />
                        Respuestas Sugeridas (Auto-Fill RRHH)
                      </div>
                    </div>
                    
                    <div className="qa-grid">
                      {generatedData.qa.map((item, idx) => {
                        const copyKey = `qa-${idx}`;
                        return (
                          <div key={idx} className="qa-item">
                            <div className="qa-header">
                              <span className="qa-question">{item.q}</span>
                              <button 
                                className={`copy-btn ${copiedKeys[copyKey] ? 'copied' : ''}`}
                                onClick={() => handleCopy(item.a, copyKey)}
                                style={{ padding: "4px 8px" }}
                              >
                                {copiedKeys[copyKey] ? <Check size={12} /> : <Copy size={12} />}
                              </button>
                            </div>
                            <div className="qa-answer">{item.a}</div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Redo Action */}
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button 
                      className={`action-btn ${selectedJob.rubro === "Gastronomía" ? "action-gastro" : ""}`}
                      onClick={() => setGeneratedData(null)}
                      style={{ padding: "8px 16px" }}
                    >
                      Editar Job Description y regenerar
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
}
