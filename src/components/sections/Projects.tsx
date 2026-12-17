"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Lightbulb, Wrench, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useLang, useLocalizedData } from "@/lib/i18n";

// SVG mockups de tela de app para cada tipo
function AppMockup({ type, color }: { type: string; color: string }) {
  const mockups: Record<string, React.ReactNode> = {
    fintech: (
      <svg viewBox="0 0 200 360" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Phone frame */}
        <rect x="2" y="2" width="196" height="356" rx="20" fill="#0f0f1a" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
        {/* Status bar */}
        <rect x="70" y="10" width="60" height="6" rx="3" fill="rgba(255,255,255,0.1)"/>
        {/* Header */}
        <text x="20" y="50" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="system-ui">Nomad</text>
        <text x="20" y="68" fill="white" fontSize="13" fontWeight="bold" fontFamily="system-ui">Meu portfólio</text>
        {/* Balance card */}
        <rect x="14" y="80" width="172" height="80" rx="14" fill={color} fillOpacity="0.2"/>
        <rect x="14" y="80" width="172" height="80" rx="14" stroke={color} strokeOpacity="0.3" strokeWidth="1"/>
        <text x="28" y="100" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">Saldo total (USD)</text>
        <text x="28" y="120" fill="white" fontSize="18" fontWeight="bold" fontFamily="system-ui">$ 4,230.00</text>
        <text x="28" y="136" fill="#4ade80" fontSize="8" fontFamily="system-ui">▲ +2.4% hoje</text>
        {/* Widget preview */}
        <rect x="130" y="88" width="46" height="66" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <text x="153" y="108" fill="rgba(255,255,255,0.4)" fontSize="6" textAnchor="middle" fontFamily="system-ui">Widget</text>
        <rect x="136" y="112" width="34" height="2" rx="1" fill={color} fillOpacity="0.6"/>
        <rect x="136" y="117" width="24" height="2" rx="1" fill="rgba(255,255,255,0.15)"/>
        <rect x="136" y="122" width="30" height="2" rx="1" fill="rgba(255,255,255,0.1)"/>
        <rect x="136" y="127" width="20" height="2" rx="1" fill="rgba(255,255,255,0.1)"/>
        <rect x="136" y="140" width="34" height="8" rx="4" fill={color} fillOpacity="0.3"/>
        <text x="153" y="146" fill="rgba(255,255,255,0.7)" fontSize="5" textAnchor="middle" fontFamily="system-ui">Tela inicial</text>
        {/* Asset list */}
        {[
          { name: "S&P 500", val: "+1.2%", pos: true },
          { name: "Apple", val: "+0.8%", pos: true },
          { name: "Tesla", val: "-0.4%", pos: false },
          { name: "Bitcoin", val: "+3.1%", pos: true },
        ].map((item, i) => (
          <g key={item.name}>
            <rect x="14" y={175 + i * 36} width="172" height="30" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
            <circle cx="30" cy={190 + i * 36} r="8" fill={color} fillOpacity="0.3"/>
            <text x="44" y={188 + i * 36} fill="rgba(255,255,255,0.8)" fontSize="8" fontWeight="500" fontFamily="system-ui">{item.name}</text>
            <text x="44" y={198 + i * 36} fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="system-ui">Ação</text>
            <text x="174" y={193 + i * 36} fill={item.pos ? "#4ade80" : "#f87171"} fontSize="8" textAnchor="end" fontFamily="system-ui">{item.val}</text>
          </g>
        ))}
      </svg>
    ),
    govtech: (
      <svg viewBox="0 0 200 360" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="196" height="356" rx="20" fill="#0f0f1a" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
        <rect x="70" y="10" width="60" height="6" rx="3" fill="rgba(255,255,255,0.1)"/>
        {/* Offline badge */}
        <rect x="14" y="22" width="172" height="22" rx="6" fill="rgba(239,68,68,0.15)" stroke="rgba(239,68,68,0.3)" strokeWidth="1"/>
        <circle cx="26" cy="33" r="4" fill="#ef4444"/>
        <text x="34" y="37" fill="#fca5a5" fontSize="8" fontFamily="system-ui">Modo offline ativo — 3 registros na fila</text>
        {/* Map placeholder */}
        <rect x="14" y="52" width="172" height="100" rx="12" fill="rgba(14,165,233,0.08)" stroke="rgba(14,165,233,0.2)" strokeWidth="1"/>
        {/* Roads */}
        <line x1="14" y1="102" x2="186" y2="102" stroke="rgba(255,255,255,0.1)" strokeWidth="2"/>
        <line x1="100" y1="52" x2="100" y2="152" stroke="rgba(255,255,255,0.1)" strokeWidth="2"/>
        {/* Location pins */}
        <circle cx="80" cy="88" r="6" fill={color} fillOpacity="0.8"/>
        <circle cx="80" cy="88" r="10" fill={color} fillOpacity="0.15"/>
        <circle cx="130" cy="118" r="6" fill="#ef4444" fillOpacity="0.8"/>
        <circle cx="130" cy="118" r="10" fill="#ef4444" fillOpacity="0.15"/>
        <text x="100" y="165" fill="rgba(255,255,255,0.3)" fontSize="7" textAnchor="middle" fontFamily="system-ui">Mapa de operação</text>
        {/* Form */}
        <rect x="14" y="162" width="172" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <text x="22" y="178" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="system-ui">Placa do veículo</text>
        <rect x="14" y="192" width="172" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <text x="22" y="208" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="system-ui">Infração</text>
        <rect x="14" y="222" width="172" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <text x="22" y="238" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="system-ui">Art. 162 — Parado em faixa</text>
        {/* Sync status */}
        <rect x="14" y="258" width="172" height="40" rx="10" fill="rgba(14,165,233,0.1)" stroke="rgba(14,165,233,0.25)" strokeWidth="1"/>
        <text x="22" y="275" fill={color} fontSize="8" fontWeight="500" fontFamily="system-ui">📡 Fila de sincronização</text>
        <text x="22" y="288" fill="rgba(255,255,255,0.4)" fontSize="7" fontFamily="system-ui">3 registros aguardando conexão...</text>
        {/* CTA */}
        <rect x="14" y="308" width="172" height="30" rx="10" fill={color} fillOpacity="0.9"/>
        <text x="100" y="327" fill="white" fontSize="9" textAnchor="middle" fontWeight="bold" fontFamily="system-ui">Registrar infração</text>
      </svg>
    ),
    mobile: (
      <svg viewBox="0 0 200 360" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="196" height="356" rx="20" fill="#0f0f1a" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
        <rect x="70" y="10" width="60" height="6" rx="3" fill="rgba(255,255,255,0.1)"/>
        <text x="20" y="50" fill="white" fontSize="12" fontWeight="bold" fontFamily="system-ui">React Native</text>
        <text x="20" y="64" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="system-ui">New Architecture · Fabric</text>
        {/* Architecture diagram */}
        <rect x="14" y="76" width="172" height="120" rx="12" fill="rgba(168,85,247,0.06)" stroke="rgba(168,85,247,0.15)" strokeWidth="1"/>
        {/* JS Thread */}
        <rect x="22" y="86" width="72" height="40" rx="8" fill="rgba(168,85,247,0.2)" stroke="rgba(168,85,247,0.4)" strokeWidth="1"/>
        <text x="58" y="104" fill="white" fontSize="7" textAnchor="middle" fontFamily="system-ui">JS Thread</text>
        <text x="58" y="116" fill="rgba(255,255,255,0.5)" fontSize="6" textAnchor="middle" fontFamily="system-ui">React / TypeScript</text>
        {/* Arrow */}
        <path d="M94 106 L106 106" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" markerEnd="url(#arrow)"/>
        {/* Native Thread */}
        <rect x="106" y="86" width="72" height="40" rx="8" fill="rgba(14,165,233,0.2)" stroke="rgba(14,165,233,0.4)" strokeWidth="1"/>
        <text x="142" y="104" fill="white" fontSize="7" textAnchor="middle" fontFamily="system-ui">Native</text>
        <text x="142" y="116" fill="rgba(255,255,255,0.5)" fontSize="6" textAnchor="middle" fontFamily="system-ui">Android / iOS</text>
        {/* New bridge */}
        <rect x="52" y="138" width="96" height="20" rx="6" fill="rgba(168,85,247,0.15)" stroke="rgba(168,85,247,0.3)" strokeWidth="1"/>
        <text x="100" y="151" fill={color} fontSize="7" textAnchor="middle" fontFamily="system-ui">JSI Bridge (Fabric)</text>
        {/* Perf stats */}
        {[
          { label: "Tempo de boot", before: "4.2s", after: "1.8s", w: 120 },
          { label: "JS Bundle size", before: "12.4mb", after: "7.1mb", w: 90 },
          { label: "Frame drops", before: "18%", after: "2%", w: 60 },
        ].map((s, i) => (
          <g key={s.label}>
            <text x="22" y={218 + i * 36} fill="rgba(255,255,255,0.4)" fontSize="7" fontFamily="system-ui">{s.label}</text>
            <rect x="22" y={224 + i * 36} width={s.w * 1.3} height="4" rx="2" fill="rgba(239,68,68,0.3)"/>
            <rect x="22" y={224 + i * 36} width={s.w} height="4" rx="2" fill="#ef4444" fillOpacity="0.6"/>
            <text x={22 + s.w * 1.3 + 4} y={229 + i * 36} fill="#fca5a5" fontSize="7" fontFamily="system-ui">{s.before}</text>
            <rect x="22" y={232 + i * 36} width={s.w * 0.5} height="4" rx="2" fill={color} fillOpacity="0.8"/>
            <text x={22 + s.w * 0.5 + 4} y={237 + i * 36} fill={color} fontSize="7" fontFamily="system-ui">{s.after}</text>
          </g>
        ))}
        <text x="22" y="334" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="system-ui">Antes → Depois da migração</text>
      </svg>
    ),
    logistics: (
      <svg viewBox="0 0 200 360" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="196" height="356" rx="20" fill="#0f0f1a" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
        <rect x="70" y="10" width="60" height="6" rx="3" fill="rgba(255,255,255,0.1)"/>
        {/* Map */}
        <rect x="14" y="22" width="172" height="140" rx="12" fill="rgba(16,185,129,0.06)" stroke="rgba(16,185,129,0.15)" strokeWidth="1"/>
        {/* Roads */}
        <path d="M20 100 Q60 80 100 90 Q140 100 180 85" stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none"/>
        <path d="M14 130 Q60 110 100 120 Q150 130 186 115" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" fill="none"/>
        {/* Truck route */}
        <path d="M30 120 Q70 95 110 100 Q150 105 170 90" stroke={color} strokeWidth="2" fill="none" strokeDasharray="4 2" opacity="0.6"/>
        {/* Truck icon */}
        <circle cx="110" cy="100" r="8" fill={color} fillOpacity="0.9"/>
        <circle cx="110" cy="100" r="12" fill={color} fillOpacity="0.15"/>
        {/* Origin / dest */}
        <circle cx="30" cy="120" r="5" fill="#34d399"/>
        <circle cx="170" cy="90" r="5" fill="#f59e0b"/>
        <text x="100" y="155" fill="rgba(255,255,255,0.3)" fontSize="7" textAnchor="middle" fontFamily="system-ui">Rastreamento em tempo real</text>
        {/* Stats */}
        <rect x="14" y="170" width="80" height="50" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
        <text x="54" y="190" fill="rgba(255,255,255,0.4)" fontSize="7" textAnchor="middle" fontFamily="system-ui">Distância</text>
        <text x="54" y="206" fill="white" fontSize="13" textAnchor="middle" fontWeight="bold" fontFamily="system-ui">342km</text>
        <text x="54" y="216" fill={color} fontSize="7" textAnchor="middle" fontFamily="system-ui">em rota</text>
        <rect x="102" y="170" width="84" height="50" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
        <text x="144" y="190" fill="rgba(255,255,255,0.4)" fontSize="7" textAnchor="middle" fontFamily="system-ui">Previsão</text>
        <text x="144" y="206" fill="white" fontSize="13" textAnchor="middle" fontWeight="bold" fontFamily="system-ui">16:40</text>
        <text x="144" y="216" fill="rgba(255,255,255,0.4)" fontSize="7" textAnchor="middle" fontFamily="system-ui">chegada</text>
        {/* Offline queue */}
        <rect x="14" y="230" width="172" height="30" rx="8" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.2)" strokeWidth="1"/>
        <text x="22" y="247" fill={color} fontSize="8" fontFamily="system-ui">✓ Online — última sync há 2min</text>
        {/* Log entries */}
        {["13:20 — Saiu de Belém", "14:15 — Parada em Marituba", "15:50 — Em trânsito"].map((log, i) => (
          <g key={log}>
            <circle cx="22" cy={277 + i * 22} r="3" fill={i === 2 ? color : "rgba(255,255,255,0.15)"}/>
            <text x="30" y={281 + i * 22} fill={i === 2 ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.3)"} fontSize="8" fontFamily="system-ui">{log}</text>
          </g>
        ))}
      </svg>
    ),
    accessibility: (
      <svg viewBox="0 0 200 360" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="196" height="356" rx="20" fill="#0f0f1a" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
        <rect x="70" y="10" width="60" height="6" rx="3" fill="rgba(255,255,255,0.1)"/>
        {/* Screen reader bar */}
        <rect x="14" y="22" width="172" height="22" rx="6" fill="rgba(245,158,11,0.15)" stroke="rgba(245,158,11,0.3)" strokeWidth="1"/>
        <text x="22" y="37" fill="#fbbf24" fontSize="8" fontFamily="system-ui">♿ Leitor de tela ativo</text>
        <text x="20" y="62" fill="white" fontSize="12" fontWeight="bold" fontFamily="system-ui">Gráfico de Dados</text>
        <text x="20" y="76" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="system-ui">Modo de acessibilidade</text>
        {/* Bar chart (visual) */}
        <rect x="14" y="86" width="172" height="100" rx="12" fill="rgba(245,158,11,0.05)" stroke="rgba(245,158,11,0.15)" strokeWidth="1"/>
        {[60, 85, 45, 70, 55, 90, 40].map((h, i) => (
          <g key={i}>
            <rect x={22 + i * 22} y={170 - h} width="14" height={h} rx="3"
              fill={color} fillOpacity={i === 5 ? 1 : 0.4}/>
            {i === 5 && <rect x={22 + i * 22} y={170 - h - 2} width="14" height="2" rx="1" fill={color}/>}
          </g>
        ))}
        <text x="100" y="100" fill="rgba(255,255,255,0.3)" fontSize="6" textAnchor="middle" fontFamily="system-ui">Janeiro — Julho</text>
        {/* Audio description */}
        <rect x="14" y="196" width="172" height="60" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
        <circle cx="28" cy="214" r="8" fill={color} fillOpacity="0.3"/>
        <text x="28" y="218" fill={color} fontSize="10" textAnchor="middle" fontFamily="system-ui">▶</text>
        <text x="42" y="210" fill="rgba(255,255,255,0.7)" fontSize="8" fontFamily="system-ui">Narração automática</text>
        <text x="22" y="224" fill="rgba(255,255,255,0.4)" fontSize="7" fontFamily="system-ui">"Julho teve o maior valor,</text>
        <text x="22" y="234" fill="rgba(255,255,255,0.4)" fontSize="7" fontFamily="system-ui">90 unidades, 50% acima da média"</text>
        <text x="22" y="244" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="system-ui">···</text>
        {/* Haptic */}
        <rect x="14" y="264" width="80" height="40" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
        <text x="54" y="282" fill="rgba(255,255,255,0.5)" fontSize="7" textAnchor="middle" fontFamily="system-ui">Háptico</text>
        <text x="54" y="296" fill={color} fontSize="7" textAnchor="middle" fontFamily="system-ui">vibração por valor</text>
        <rect x="102" y="264" width="84" height="40" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
        <text x="144" y="282" fill="rgba(255,255,255,0.5)" fontSize="7" textAnchor="middle" fontFamily="system-ui">Comparação</text>
        <text x="144" y="296" fill={color} fontSize="7" textAnchor="middle" fontFamily="system-ui">por categorias</text>
        {/* Award badge */}
        <rect x="14" y="316" width="172" height="28" rx="8" fill="rgba(245,158,11,0.15)" stroke="rgba(245,158,11,0.3)" strokeWidth="1"/>
        <text x="100" y="334" fill="#fbbf24" fontSize="8" textAnchor="middle" fontWeight="500" fontFamily="system-ui">🥇 1º Lugar — Enc. Nac. Mulheres na Ciência</text>
      </svg>
    ),
  };

  return (
    <div className="w-full max-w-[180px] mx-auto drop-shadow-2xl">
      {mockups[type] ?? mockups["mobile"]}
    </div>
  );
}

export function Projects() {
  const [activeId, setActiveId] = useState<number>(1);
  const { tr } = useLang();
  const { experiences } = useLocalizedData();
  const active = experiences.find((e) => e.id === activeId)!;

  return (
    <section id="projetos" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-violet-600/5 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-brand-500/5 blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label={tr.projects.label}
          title={tr.projects.title}
          highlight={tr.projects.highlight}
          description={tr.projects.description}
        />

        <div className="mt-14 flex flex-col lg:flex-row gap-6">
          {/* Selector sidebar */}
          <div className="flex flex-row lg:flex-col gap-2 lg:w-56 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 flex-shrink-0">
            {experiences.map((exp) => (
              <button
                key={exp.id}
                onClick={() => setActiveId(exp.id)}
                className={[
                  "flex-shrink-0 text-left px-4 py-3 rounded-xl border transition-all duration-200 group",
                  activeId === exp.id
                    ? "bg-white/8 border-white/20 text-white"
                    : "border-transparent text-slate-500 hover:text-slate-300 hover:bg-white/5",
                ].join(" ")}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: exp.color }}
                  />
                  <span className="text-sm font-medium leading-tight">{exp.company}</span>
                  {exp.current && (
                    <span className="text-xs text-emerald-400 hidden lg:block">●</span>
                  )}
                </div>
                <p className="text-xs text-slate-600 mt-0.5 pl-4 hidden lg:block">
                  {exp.period.split("–")[0].trim()}
                </p>
              </button>
            ))}
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-5 gap-6"
              >
                {/* Info (3 cols) */}
                <div className="lg:col-span-3 flex flex-col gap-4">
                  {/* Header */}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{
                          background: active.color + "22",
                          color: active.color,
                          border: `1px solid ${active.color}44`,
                        }}
                      >
                        {active.sector}
                      </span>
                      {active.current && <Badge variant="green">{tr.projects.current}</Badge>}
                    </div>
                    <h3 className="text-xl font-bold text-white mt-2">{active.company}</h3>
                    <p className="text-sm text-slate-400">{active.role} · {active.period}</p>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed">{active.description}</p>

                  {/* Case Study */}
                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] overflow-hidden">
                    <div className="px-5 py-3 border-b border-white/8 flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        {tr.projects.caseStudy}
                      </span>
                    </div>
                    <div className="flex flex-col divide-y divide-white/5">
                      <div className="flex gap-3 px-5 py-4">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{ background: active.color + "22" }}
                        >
                          <Lightbulb size={13} style={{ color: active.color }} />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-400 mb-1">{tr.projects.challenge}</p>
                          <p className="text-sm text-slate-300 leading-relaxed">
                            {active.caseStudy.challenge}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-3 px-5 py-4">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{ background: active.color + "22" }}
                        >
                          <Wrench size={13} style={{ color: active.color }} />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-400 mb-1">{tr.projects.solution}</p>
                          <p className="text-sm text-slate-300 leading-relaxed">
                            {active.caseStudy.solution}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-3 px-5 py-4">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{ background: active.color + "22" }}
                        >
                          <TrendingUp size={13} style={{ color: active.color }} />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-400 mb-1">{tr.projects.result}</p>
                          <p className="text-sm text-slate-300 leading-relaxed">
                            {active.caseStudy.result}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {active.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-lg border"
                        style={{
                          background: active.color + "15",
                          color: active.color,
                          borderColor: active.color + "30",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Phone mockup (2 cols) */}
                <div className="lg:col-span-2 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="relative"
                  >
                    {/* Glow behind phone */}
                    <div
                      className="absolute inset-0 rounded-3xl blur-3xl scale-75 opacity-30"
                      style={{ background: active.color }}
                    />
                    <div className="relative">
                      <AppMockup type={active.appType} color={active.color} />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation between projects */}
            <div className="flex items-center justify-between mt-6 pt-5 border-t border-white/8">
              <button
                onClick={() =>
                  setActiveId(experiences[Math.max(0, experiences.findIndex((e) => e.id === activeId) - 1)].id)
                }
                disabled={activeId === experiences[0].id}
                className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-200 transition-colors disabled:opacity-25 disabled:cursor-not-allowed"
              >
                <ChevronRight size={14} className="rotate-180" />
                Anterior
              </button>
              <span className="text-xs text-slate-600">
                {experiences.findIndex((e) => e.id === activeId) + 1} / {experiences.length}
              </span>
              <button
                onClick={() =>
                  setActiveId(experiences[Math.min(experiences.length - 1, experiences.findIndex((e) => e.id === activeId) + 1)].id)
                }
                disabled={activeId === experiences[experiences.length - 1].id}
                className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-200 transition-colors disabled:opacity-25 disabled:cursor-not-allowed"
              >
                Próximo
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
