"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { works, type WorkItem } from "@/lib/data";
import { SectionTitle } from "@/components/ui/SectionTitle";

// ─── Mockup SVGs ──────────────────────────────────────────────────────────────

function MockupFintech({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 320 580" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <rect x="1" y="1" width="318" height="578" rx="32" fill="#0c0c18" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
      <rect x="120" y="14" width="80" height="8" rx="4" fill="rgba(255,255,255,0.08)"/>
      {/* Nav */}
      <rect x="20" y="36" width="280" height="44" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
      <text x="34" y="62" fill="white" fontSize="13" fontWeight="600" fontFamily="system-ui">Nomad</text>
      <circle cx="284" cy="58" r="12" fill={color} fillOpacity="0.2"/>
      <text x="284" y="62" fill={color} fontSize="10" textAnchor="middle" fontFamily="system-ui">LM</text>
      {/* Balance */}
      <rect x="20" y="92" width="280" height="110" rx="20" fill={color} fillOpacity="0.12" stroke={color} strokeOpacity="0.2" strokeWidth="1"/>
      <text x="36" y="118" fill="rgba(255,255,255,0.45)" fontSize="10" fontFamily="system-ui">Saldo total (USD)</text>
      <text x="36" y="148" fill="white" fontSize="28" fontWeight="700" fontFamily="system-ui">$12,430.00</text>
      <rect x="36" y="162" width="80" height="20" rx="10" fill="rgba(74,222,128,0.15)"/>
      <text x="76" y="176" fill="#4ade80" fontSize="10" textAnchor="middle" fontFamily="system-ui">▲ +3.2% hoje</text>
      <rect x="224" y="102" width="66" height="88" rx="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
      <text x="257" y="122" fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="middle" fontFamily="system-ui">Widget</text>
      <rect x="234" y="130" width="46" height="3" rx="1.5" fill={color} fillOpacity="0.6"/>
      <rect x="234" y="138" width="32" height="3" rx="1.5" fill="rgba(255,255,255,0.12)"/>
      <rect x="234" y="146" width="40" height="3" rx="1.5" fill="rgba(255,255,255,0.08)"/>
      <rect x="234" y="166" width="46" height="14" rx="7" fill={color} fillOpacity="0.25"/>
      <text x="257" y="177" fill={color} fontSize="8" textAnchor="middle" fontFamily="system-ui">Home</text>
      {/* Quick actions */}
      <text x="36" y="230" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="system-ui">Ações rápidas</text>
      {["Comprar", "Vender", "PIX", "Extrato"].map((a, i) => (
        <g key={a}>
          <rect x={20 + i * 72} y="240" width="58" height="56" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
          <circle cx={49 + i * 72} cy="262" r="12" fill={color} fillOpacity="0.15"/>
          <text x={49 + i * 72} y="286" fill="rgba(255,255,255,0.5)" fontSize="8.5" textAnchor="middle" fontFamily="system-ui">{a}</text>
        </g>
      ))}
      {/* Asset list */}
      <text x="36" y="324" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="system-ui">Minha carteira</text>
      {[
        { name: "S&P 500 ETF", sub: "VOO", val: "$4,200", chg: "+1.2%", pos: true },
        { name: "Apple Inc.", sub: "AAPL", val: "$3,100", chg: "+0.8%", pos: true },
        { name: "Tesla", sub: "TSLA", val: "$2,800", chg: "-0.4%", pos: false },
        { name: "Bitcoin", sub: "BTC", val: "$2,330", chg: "+3.1%", pos: true },
      ].map((it, i) => (
        <g key={it.name}>
          <rect x="20" y={334 + i * 52} width="280" height="44" rx="12" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
          <circle cx="42" cy={356 + i * 52} r="12" fill={color} fillOpacity="0.2"/>
          <text x="62" y={354 + i * 52} fill="rgba(255,255,255,0.8)" fontSize="11" fontWeight="500" fontFamily="system-ui">{it.name}</text>
          <text x="62" y={368 + i * 52} fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="system-ui">{it.sub}</text>
          <text x="286" y={354 + i * 52} fill="rgba(255,255,255,0.7)" fontSize="11" textAnchor="end" fontFamily="system-ui">{it.val}</text>
          <text x="286" y={368 + i * 52} fill={it.pos ? "#4ade80" : "#f87171"} fontSize="9" textAnchor="end" fontFamily="system-ui">{it.chg}</text>
        </g>
      ))}
    </svg>
  );
}

function MockupGovtech({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 320 580" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <rect x="1" y="1" width="318" height="578" rx="32" fill="#0c0c18" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
      <rect x="120" y="14" width="80" height="8" rx="4" fill="rgba(255,255,255,0.08)"/>
      {/* Offline warning */}
      <rect x="20" y="36" width="280" height="28" rx="8" fill="rgba(239,68,68,0.12)" stroke="rgba(239,68,68,0.3)" strokeWidth="1"/>
      <circle cx="34" cy="50" r="5" fill="#ef4444"/>
      <text x="44" y="54" fill="#fca5a5" fontSize="9" fontFamily="system-ui">Modo offline — 4 registros na fila de envio</text>
      {/* Map */}
      <rect x="20" y="76" width="280" height="160" rx="16" fill="rgba(14,165,233,0.06)" stroke="rgba(14,165,233,0.15)" strokeWidth="1"/>
      <line x1="20" y1="156" x2="300" y2="156" stroke="rgba(255,255,255,0.07)" strokeWidth="2"/>
      <line x1="160" y1="76" x2="160" y2="236" stroke="rgba(255,255,255,0.07)" strokeWidth="2"/>
      <line x1="20" y1="116" x2="300" y2="116" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
      <line x1="100" y1="76" x2="100" y2="236" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
      <line x1="220" y1="76" x2="220" y2="236" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
      {/* Location pins */}
      <circle cx="120" cy="140" r="10" fill={color} fillOpacity="0.9"/>
      <circle cx="120" cy="140" r="18" fill={color} fillOpacity="0.12"/>
      <circle cx="210" cy="100" r="10" fill="#ef4444" fillOpacity="0.8"/>
      <circle cx="210" cy="100" r="18" fill="#ef4444" fillOpacity="0.1"/>
      <text x="160" y="225" fill="rgba(255,255,255,0.2)" fontSize="8" textAnchor="middle" fontFamily="system-ui">Mapa de operação · DETRAN</text>
      {/* Form */}
      <text x="36" y="264" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="system-ui">Nova infração</text>
      {["Placa do veículo", "Artigo infringido", "Localização GPS"].map((f, i) => (
        <g key={f}>
          <rect x="20" y={274 + i * 44} width="280" height="34" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
          <text x="34" y={296 + i * 44} fill="rgba(255,255,255,0.3)" fontSize="9.5" fontFamily="system-ui">{f}</text>
        </g>
      ))}
      {/* Sync queue */}
      <rect x="20" y="410" width="280" height="52" rx="14" fill="rgba(14,165,233,0.08)" stroke="rgba(14,165,233,0.2)" strokeWidth="1"/>
      <text x="36" y="432" fill={color} fontSize="10" fontWeight="500" fontFamily="system-ui">📡 Fila de sincronização</text>
      <text x="36" y="450" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="system-ui">4 registros aguardando conexão · sincronizará ao reconectar</text>
      {/* CTA */}
      <rect x="20" y="478" width="280" height="48" rx="14" fill={color} fillOpacity="0.9"/>
      <text x="160" y="507" fill="white" fontSize="13" textAnchor="middle" fontWeight="600" fontFamily="system-ui">Registrar infração</text>
    </svg>
  );
}

function MockupLogistics({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 320 580" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <rect x="1" y="1" width="318" height="578" rx="32" fill="#0c0c18" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
      <rect x="120" y="14" width="80" height="8" rx="4" fill="rgba(255,255,255,0.08)"/>
      <text x="34" y="58" fill="white" fontSize="14" fontWeight="600" fontFamily="system-ui">Rastreamento</text>
      <text x="34" y="74" fill="rgba(255,255,255,0.3)" fontSize="10" fontFamily="system-ui">12 veículos ativos</text>
      {/* Map */}
      <rect x="20" y="88" width="280" height="200" rx="16" fill="rgba(16,185,129,0.05)" stroke="rgba(16,185,129,0.15)" strokeWidth="1"/>
      <path d="M40 200 Q90 170 160 180 Q220 190 280 165" stroke="rgba(255,255,255,0.08)" strokeWidth="2" fill="none"/>
      <path d="M40 230 Q100 200 160 210 Q230 220 280 200" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" fill="none"/>
      {/* Route */}
      <path d="M60 230 Q110 200 165 195 Q220 190 270 170" stroke={color} strokeWidth="2.5" fill="none" strokeDasharray="5 3" opacity="0.7"/>
      {/* Trucks */}
      <circle cx="165" cy="195" r="10" fill={color}/>
      <circle cx="165" cy="195" r="18" fill={color} fillOpacity="0.15"/>
      <circle cx="80" cy="220" r="8" fill={color} fillOpacity="0.6"/>
      <circle cx="240" cy="175" r="8" fill={color} fillOpacity="0.6"/>
      {/* Origin / dest */}
      <circle cx="60" cy="230" r="6" fill="#34d399"/>
      <circle cx="270" cy="170" r="6" fill="#f59e0b"/>
      <text x="60" y="248" fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="middle" fontFamily="system-ui">Belém</text>
      <text x="270" y="188" fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="middle" fontFamily="system-ui">Santarém</text>
      {/* Stats */}
      <rect x="20" y="302" width="130" height="68" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
      <text x="85" y="326" fill="rgba(255,255,255,0.35)" fontSize="9" textAnchor="middle" fontFamily="system-ui">Distância</text>
      <text x="85" y="350" fill="white" fontSize="22" textAnchor="middle" fontWeight="700" fontFamily="system-ui">802km</text>
      <text x="85" y="364" fill={color} fontSize="9" textAnchor="middle" fontFamily="system-ui">em rota</text>
      <rect x="162" y="302" width="138" height="68" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
      <text x="231" y="326" fill="rgba(255,255,255,0.35)" fontSize="9" textAnchor="middle" fontFamily="system-ui">Previsão de chegada</text>
      <text x="231" y="350" fill="white" fontSize="22" textAnchor="middle" fontWeight="700" fontFamily="system-ui">18:45</text>
      <text x="231" y="364" fill="rgba(255,255,255,0.3)" fontSize="9" textAnchor="middle" fontFamily="system-ui">hoje</text>
      {/* Sync status */}
      <rect x="20" y="382" width="280" height="34" rx="10" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.2)" strokeWidth="1"/>
      <text x="36" y="404" fill="#34d399" fontSize="9.5" fontFamily="system-ui">✓ Online — última sincronização há 1min</text>
      {/* Timeline */}
      {["08:00  Saiu de Belém", "11:30  Parada em Castanhal", "14:20  Em trânsito · BR-316"].map((e, i) => (
        <g key={e}>
          <circle cx="34" cy={432 + i * 30} r="4" fill={i === 2 ? color : "rgba(255,255,255,0.15)"}/>
          {i < 2 && <line x1="34" y1={436 + i * 30} x2="34" y2={458 + i * 30} stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>}
          <text x="46" y={436 + i * 30} fill={i === 2 ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.3)"} fontSize="9" fontFamily="system-ui">{e}</text>
        </g>
      ))}
    </svg>
  );
}

function MockupAccessibility({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 320 580" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <rect x="1" y="1" width="318" height="578" rx="32" fill="#0c0c18" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
      <rect x="120" y="14" width="80" height="8" rx="4" fill="rgba(255,255,255,0.08)"/>
      {/* Screen reader bar */}
      <rect x="20" y="36" width="280" height="28" rx="8" fill="rgba(245,158,11,0.1)" stroke="rgba(245,158,11,0.3)" strokeWidth="1"/>
      <text x="36" y="54" fill="#fbbf24" fontSize="9" fontFamily="system-ui">♿  Leitor de tela ativo · Modo de acessibilidade</text>
      <text x="36" y="84" fill="white" fontSize="15" fontWeight="600" fontFamily="system-ui">Vendas por Mês</text>
      <text x="36" y="100" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="system-ui">Dados acessíveis para deficientes visuais</text>
      {/* Bar chart */}
      <rect x="20" y="112" width="280" height="160" rx="16" fill="rgba(245,158,11,0.04)" stroke="rgba(245,158,11,0.12)" strokeWidth="1"/>
      {/* Grid lines */}
      {[0, 1, 2, 3].map(i => (
        <line key={i} x1="40" y1={130 + i * 36} x2="290" y2={130 + i * 36} stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
      ))}
      {/* Bars */}
      {[55, 80, 42, 68, 50, 90, 38].map((h, i) => (
        <g key={i}>
          <rect
            x={46 + i * 36} y={254 - h * 1.2}
            width="20" height={h * 1.2}
            rx="4"
            fill={i === 5 ? color : color}
            fillOpacity={i === 5 ? 1 : 0.35}
          />
          {i === 5 && (
            <>
              <rect x={46 + i * 36 - 2} y={250 - h * 1.2} width="24" height="2" rx="1" fill={color}/>
              <rect x={46 + i * 36} y={254 - h * 1.2 - 20} width="20" height="16" rx="4" fill={color}/>
              <text x={56 + i * 36} y={254 - h * 1.2 - 9} fill="white" fontSize="7" textAnchor="middle" fontFamily="system-ui">90</text>
            </>
          )}
        </g>
      ))}
      <text x="40" y="275" fill="rgba(255,255,255,0.2)" fontSize="8" fontFamily="system-ui">Jan  Fev  Mar  Abr  Mai  Jun  Jul</text>
      {/* Audio card */}
      <rect x="20" y="284" width="280" height="80" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
      <circle cx="46" cy="316" r="14" fill={color} fillOpacity="0.2"/>
      <circle cx="46" cy="316" r="14" stroke={color} strokeOpacity="0.4" strokeWidth="1"/>
      <text x="46" y="320" fill={color} fontSize="12" textAnchor="middle" fontFamily="system-ui">▶</text>
      <text x="68" y="308" fill="rgba(255,255,255,0.7)" fontSize="11" fontWeight="500" fontFamily="system-ui">Narração automática</text>
      <text x="68" y="324" fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily="system-ui">"Junho foi o maior mês com 90 vendas,</text>
      <text x="68" y="338" fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily="system-ui">80% acima da média do período."</text>
      {/* Features */}
      <rect x="20" y="378" width="130" height="60" rx="12" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
      <text x="85" y="400" fill="rgba(255,255,255,0.4)" fontSize="9" textAnchor="middle" fontFamily="system-ui">Háptico</text>
      <text x="85" y="416" fill={color} fontSize="9" textAnchor="middle" fontFamily="system-ui">vibração por valor</text>
      <rect x="162" y="378" width="138" height="60" rx="12" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
      <text x="231" y="400" fill="rgba(255,255,255,0.4)" fontSize="9" textAnchor="middle" fontFamily="system-ui">Comparação</text>
      <text x="231" y="416" fill={color} fontSize="9" textAnchor="middle" fontFamily="system-ui">por categorias</text>
      {/* Award */}
      <rect x="20" y="452" width="280" height="44" rx="12" fill="rgba(245,158,11,0.1)" stroke="rgba(245,158,11,0.25)" strokeWidth="1"/>
      <text x="160" y="470" fill="#fbbf24" fontSize="11" textAnchor="middle" fontWeight="500" fontFamily="system-ui">🥇  1º Lugar</text>
      <text x="160" y="486" fill="rgba(251,191,36,0.6)" fontSize="9" textAnchor="middle" fontFamily="system-ui">Enc. Nacional de Mulheres na Ciência</text>
    </svg>
  );
}

function MockupWeb({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <rect x="1" y="1" width="478" height="318" rx="12" fill="#0c0c18" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
      {/* Browser chrome */}
      <rect x="1" y="1" width="478" height="32" rx="12" fill="rgba(255,255,255,0.03)"/>
      <rect x="1" y="20" width="478" height="13" fill="rgba(255,255,255,0.03)"/>
      <circle cx="20" cy="17" r="4" fill="rgba(239,68,68,0.5)"/>
      <circle cx="34" cy="17" r="4" fill="rgba(245,158,11,0.5)"/>
      <circle cx="48" cy="17" r="4" fill="rgba(74,222,128,0.5)"/>
      <rect x="90" y="10" width="260" height="14" rx="7" fill="rgba(255,255,255,0.05)"/>
      <text x="220" y="21" fill="rgba(255,255,255,0.2)" fontSize="8" textAnchor="middle" fontFamily="system-ui">tuiza.dev/dashboard</text>
      {/* Sidebar */}
      <rect x="1" y="33" width="80" height="287" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>
      <rect x="10" y="45" width="60" height="8" rx="4" fill="rgba(255,255,255,0.08)"/>
      {["Overview","Analytics","Reports","AI Insights","Settings"].map((m, i) => (
        <g key={m}>
          <rect x="10" y={62 + i * 28} width="60" height="20" rx="6" fill={i === 1 ? color + "22" : "transparent"} stroke={i === 1 ? color + "44" : "transparent"} strokeWidth="1"/>
          <text x="20" y={76 + i * 28} fill={i === 1 ? color : "rgba(255,255,255,0.3)"} fontSize="8" fontFamily="system-ui">{m}</text>
        </g>
      ))}
      {/* Main area */}
      <text x="96" y="50" fill="white" fontSize="11" fontWeight="600" fontFamily="system-ui">Analytics Dashboard</text>
      {/* KPI cards */}
      {[
        { label: "Usuários", val: "12.4k", chg: "+8%", c: color },
        { label: "Receita", val: "R$ 84k", chg: "+22%", c: "#34d399" },
        { label: "Conversão", val: "4.2%", chg: "+0.6%", c: "#f59e0b" },
      ].map((k, i) => (
        <g key={k.label}>
          <rect x={96 + i * 122} y="58" width="112" height="52" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
          <text x={106 + i * 122} y="76" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="system-ui">{k.label}</text>
          <text x={106 + i * 122} y="96" fill="white" fontSize="14" fontWeight="700" fontFamily="system-ui">{k.val}</text>
          <text x={196 + i * 122} y="96" fill={k.c} fontSize="8" textAnchor="end" fontFamily="system-ui">{k.chg}</text>
        </g>
      ))}
      {/* Chart */}
      <rect x="96" y="120" width="230" height="130" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
      <text x="110" y="138" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="system-ui">Crescimento · últimos 7 dias</text>
      {/* Line chart */}
      <polyline
        points="110,220 142,200 174,208 206,185 238,190 270,165 302,155"
        stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"
      />
      <polygon
        points="110,220 142,200 174,208 206,185 238,190 270,165 302,155 302,235 110,235"
        fill={color} fillOpacity="0.07"
      />
      {[220,200,208,185,190,165,155].map((y, i) => (
        <circle key={i} cx={110 + i * 32} cy={y} r="3" fill={color}/>
      ))}
      {/* AI panel */}
      <rect x="336" y="120" width="132" height="130" rx="10" fill="rgba(168,85,247,0.06)" stroke="rgba(168,85,247,0.15)" strokeWidth="1"/>
      <text x="348" y="138" fill="#a855f7" fontSize="8.5" fontFamily="system-ui">✦ AI Insights</text>
      {["Pico previsto sex.", "Campanha A performou", "3 leads qualificados", "Recomendar ação"].map((t, i) => (
        <g key={t}>
          <rect x="344" y={148 + i * 24} width="8" height="8" rx="2" fill={color} fillOpacity="0.4"/>
          <text x="358" y={157 + i * 24} fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="system-ui">{t}</text>
        </g>
      ))}
      {/* Table */}
      <rect x="96" y="262" width="372" height="46" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
      {["Campanha","Cliques","Conversão","Receita"].map((h, i) => (
        <text key={h} x={110 + i * 90} y="276" fill="rgba(255,255,255,0.25)" fontSize="8" fontFamily="system-ui">{h}</text>
      ))}
      {["Mobile Summer","12.4k","4.2%","R$ 32k"].map((v, i) => (
        <text key={v} x={110 + i * 90} y="296" fill={i === 0 ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.4)"} fontSize="8.5" fontFamily="system-ui">{v}</text>
      ))}
    </svg>
  );
}

function MockupAI({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <rect x="1" y="1" width="478" height="318" rx="12" fill="#0c0c18" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
      <rect x="1" y="1" width="478" height="32" rx="12" fill="rgba(255,255,255,0.03)"/>
      <rect x="1" y="20" width="478" height="13" fill="rgba(255,255,255,0.03)"/>
      <circle cx="20" cy="17" r="4" fill="rgba(239,68,68,0.5)"/>
      <circle cx="34" cy="17" r="4" fill="rgba(245,158,11,0.5)"/>
      <circle cx="48" cy="17" r="4" fill="rgba(74,222,128,0.5)"/>
      <rect x="90" y="10" width="260" height="14" rx="7" fill="rgba(255,255,255,0.05)"/>
      <text x="220" y="21" fill="rgba(255,255,255,0.2)" fontSize="8" textAnchor="middle" fontFamily="system-ui">AI Agent · Tuiza Studio</text>
      {/* Chat area */}
      <rect x="1" y="33" width="300" height="287" fill="rgba(0,0,0,0.2)"/>
      <text x="16" y="52" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="system-ui">Conversa com o agente</text>
      {/* Messages */}
      <rect x="10" y="60" width="180" height="36" rx="10" fill="rgba(255,255,255,0.05)"/>
      <text x="22" y="74" fill="rgba(255,255,255,0.6)" fontSize="8.5" fontFamily="system-ui">Analise as vendas do mês</text>
      <text x="22" y="88" fill="rgba(255,255,255,0.3)" fontSize="7.5" fontFamily="system-ui">e identifique padrões</text>
      <rect x="10" y="104" width="220" height="52" rx="10" fill={color} fillOpacity="0.12" stroke={color} strokeOpacity="0.2" strokeWidth="1"/>
      <text x="22" y="118" fill={color} fontSize="8" fontWeight="500" fontFamily="system-ui">✦ Assistente IA</text>
      <text x="22" y="130" fill="rgba(255,255,255,0.55)" fontSize="8" fontFamily="system-ui">Identifiquei 3 padrões relevantes:</text>
      <text x="22" y="144" fill="rgba(255,255,255,0.4)" fontSize="7.5" fontFamily="system-ui">• Pico às sex./seg. · +34% vs média</text>
      <rect x="10" y="164" width="160" height="30" rx="10" fill="rgba(255,255,255,0.05)"/>
      <text x="22" y="183" fill="rgba(255,255,255,0.5)" fontSize="8.5" fontFamily="system-ui">O que recomenda fazer?</text>
      <rect x="10" y="202" width="250" height="60" rx="10" fill={color} fillOpacity="0.1" stroke={color} strokeOpacity="0.2" strokeWidth="1"/>
      <text x="22" y="216" fill={color} fontSize="8" fontWeight="500" fontFamily="system-ui">✦ Recomendação gerada</text>
      <text x="22" y="230" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">Ativar campanha sexta 10h.</text>
      <text x="22" y="244" fill="rgba(255,255,255,0.4)" fontSize="7.5" fontFamily="system-ui">Histórico: +34% conversão nesse slot.</text>
      <text x="22" y="256" fill={color} fontSize="7.5" fontFamily="system-ui">Confiança: 87%</text>
      {/* Input */}
      <rect x="10" y="278" width="250" height="30" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
      <text x="22" y="297" fill="rgba(255,255,255,0.2)" fontSize="9" fontFamily="system-ui">Pergunte algo ao agente...</text>
      <circle cx="274" cy="293" r="10" fill={color} fillOpacity="0.8"/>
      <text x="274" y="297" fill="white" fontSize="10" textAnchor="middle" fontFamily="system-ui">↑</text>
      {/* Right panel */}
      <rect x="308" y="33" width="171" height="287" fill="rgba(0,0,0,0.1)"/>
      <text x="318" y="52" fill="rgba(255,255,255,0.3)" fontSize="8.5" fontFamily="system-ui">Ferramentas do agente</text>
      {[
        { name: "Busca web", icon: "🔍", status: "idle" },
        { name: "Análise CSV", icon: "📊", status: "running" },
        { name: "SQL Query", icon: "🗄️", status: "done" },
        { name: "Send email", icon: "✉️", status: "idle" },
        { name: "Gerar relatório", icon: "📄", status: "idle" },
      ].map((t, i) => (
        <g key={t.name}>
          <rect x="308" y={62 + i * 46} width="162" height="38" rx="8" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
          <text x="320" y={80 + i * 46} fill="rgba(255,255,255,0.1)" fontSize="13">{t.icon}</text>
          <text x="338" y={79 + i * 46} fill="rgba(255,255,255,0.6)" fontSize="8.5" fontFamily="system-ui">{t.name}</text>
          <text x="338" y={92 + i * 46}
            fill={t.status === "running" ? color : t.status === "done" ? "#34d399" : "rgba(255,255,255,0.2)"}
            fontSize="7.5" fontFamily="system-ui">
            {t.status === "running" ? "● Em execução" : t.status === "done" ? "✓ Concluído" : "Aguardando"}
          </text>
        </g>
      ))}
      <rect x="308" y="295" width="162" height="24" rx="8" fill={color} fillOpacity="0.15" stroke={color} strokeOpacity="0.3" strokeWidth="1"/>
      <text x="389" y="311" fill={color} fontSize="9" textAnchor="middle" fontFamily="system-ui">Executar pipeline completo</text>
    </svg>
  );
}

// Label curta para os tabs de cada trabalho
const tabLabels: Record<string, string> = {
  fintech: "Finanças",
  govtech: "Fiscalização",
  logistics: "Logística",
  accessibility: "Acessibilidade",
  "ai-dashboard": "Dashboard IA",
  "rn-migration": "RN Migration",
};

function Mockup({ item }: { item: WorkItem }) {
  const { mockupType, accentColor } = item;
  const isPhone = ["fintech", "govtech", "logistics", "accessibility"].includes(mockupType);

  const content = {
    fintech: <MockupFintech color={accentColor} />,
    govtech: <MockupGovtech color={accentColor} />,
    logistics: <MockupLogistics color={accentColor} />,
    accessibility: <MockupAccessibility color={accentColor} />,
    web: <MockupWeb color={accentColor} />,
    ai: <MockupAI color={accentColor} />,
  }[mockupType] ?? <MockupWeb color={accentColor} />;

  return (
    <div className={isPhone ? "max-w-[200px] mx-auto" : "w-full"}>
      <div className="relative">
        <div
          className="absolute inset-0 rounded-2xl blur-3xl opacity-20 scale-90"
          style={{ background: accentColor }}
        />
        <div className="relative drop-shadow-2xl">{content}</div>
      </div>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export function Work() {
  const [active, setActive] = useState<string>(works[0].id);
  const item = works.find((w) => w.id === active)!;
  const isPhone = ["fintech", "govtech", "logistics", "accessibility"].includes(item.mockupType);

  return (
    <section id="trabalhos" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-violet-600/[0.05] blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label="Trabalhos"
          title="Alguns dos projetos"
          highlight="que construí"
          description="Apps mobile, sistemas web e produtos com IA — do concept ao deploy, em produção com usuários reais."
        />

        {/* Category tabs */}
        <div className="mt-12 flex flex-wrap gap-2 justify-center">
          {works.map((w) => (
            <button
              key={w.id}
              onClick={() => setActive(w.id)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={
                active === w.id
                  ? {
                      background: w.accentColor + "20",
                      border: `1px solid ${w.accentColor}50`,
                      color: w.accentColor,
                    }
                  : {
                      background: "transparent",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "rgba(148,163,184,1)",
                    }
              }
            >
              {tabLabels[w.id] ?? w.title.split(" ").slice(0, 2).join(" ")}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className={[
              "mt-10 grid gap-10 items-center",
              isPhone
                ? "grid-cols-1 lg:grid-cols-[1fr_220px]"
                : "grid-cols-1",
            ].join(" ")}
          >
            {/* Info */}
            <div className="flex flex-col gap-5">
              {/* Header */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{
                      background: item.accentColor + "18",
                      color: item.accentColor,
                      border: `1px solid ${item.accentColor}35`,
                    }}
                  >
                    {item.category}
                  </span>
                  <span className="text-xs text-slate-600">{item.year}</span>
                </div>
                <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                <p className="text-slate-400 text-base leading-relaxed">{item.description}</p>
              </div>

              {/* Mockup for desktop/wide */}
              {!isPhone && (
                <div className="rounded-2xl overflow-hidden border border-white/8">
                  <Mockup item={item} />
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-lg border"
                    style={{
                      background: item.accentColor + "12",
                      color: item.accentColor,
                      borderColor: item.accentColor + "28",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Phone mockup */}
            {isPhone && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.08 }}
                className="flex justify-center"
              >
                <Mockup item={item} />
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Grid de outros projetos */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {works.map((w) => (
            <button
              key={w.id}
              onClick={() => {
                setActive(w.id);
                document.getElementById("trabalhos")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-left rounded-2xl border border-white/8 bg-white/[0.025] p-5 flex flex-col gap-3 hover:border-white/15 hover:bg-white/[0.04] transition-all duration-250 group"
            >
              {/* Mini mockup preview (colored block) */}
              <div
                className="w-full h-28 rounded-xl overflow-hidden relative"
                style={{ background: `linear-gradient(135deg, ${w.accentColor}18, ${w.accentColor}06)`, border: `1px solid ${w.accentColor}20` }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: w.accentColor + "25" }}
                  >
                    {w.mockupType === "fintech" ? "💳" : w.mockupType === "govtech" ? "🏛️" : w.mockupType === "logistics" ? "🚛" : w.mockupType === "accessibility" ? "♿" : w.mockupType === "ai" ? "🤖" : "🌐"}
                  </div>
                </div>
                {active === w.id && (
                  <div
                    className="absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded-full font-medium"
                    style={{ background: w.accentColor + "30", color: w.accentColor, border: `1px solid ${w.accentColor}40` }}
                  >
                    ativo
                  </div>
                )}
              </div>
              <div>
                <p
                  className="text-xs font-medium mb-1"
                  style={{ color: w.accentColor }}
                >
                  {w.category}
                </p>
                <p className="text-sm font-semibold text-slate-200 leading-snug group-hover:text-white transition-colors">
                  {w.title}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {w.tags.slice(0, 3).map((t) => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/8 text-slate-500">
                    {t}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
