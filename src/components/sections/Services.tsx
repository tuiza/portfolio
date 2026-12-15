"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  LayoutTemplate,
  Accessibility,
  Zap,
  WifiOff,
  MessageSquare,
} from "lucide-react";
import { services } from "@/lib/data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useLang } from "@/lib/i18n";

const iconMap: Record<string, React.ReactNode> = {
  smartphone: <Smartphone size={20} />,
  layout: <LayoutTemplate size={20} />,
  accessibility: <Accessibility size={20} />,
  zap: <Zap size={20} />,
  "wifi-off": <WifiOff size={20} />,
  brain: <MessageSquare size={20} />,
};

const palette = [
  { icon: "rgba(139,92,246,0.15)", border: "rgba(139,92,246,0.3)", color: "#a78bfa" },
  { icon: "rgba(14,165,233,0.15)", border: "rgba(14,165,233,0.3)", color: "#38bdf8" },
  { icon: "rgba(16,185,129,0.15)", border: "rgba(16,185,129,0.3)", color: "#34d399" },
  { icon: "rgba(245,158,11,0.15)", border: "rgba(245,158,11,0.3)", color: "#fbbf24" },
  { icon: "rgba(236,72,153,0.15)", border: "rgba(236,72,153,0.3)", color: "#f472b6" },
  { icon: "rgba(6,182,212,0.15)", border: "rgba(6,182,212,0.3)", color: "#22d3ee" },
];

export function Services() {
  const { tr } = useLang();
  return (
    <section id="servicos" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-violet-600/[0.06] blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label={tr.services.label}
          title={tr.services.title}
          highlight={tr.services.highlight}
          description={tr.services.description}
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const p = palette[i];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="rounded-2xl border border-white/8 bg-white/[0.025] p-6 flex flex-col gap-4 hover:border-white/15 hover:bg-white/[0.04] transition-all duration-250 group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: p.icon, border: `1px solid ${p.border}`, color: p.color }}
                >
                  {iconMap[service.icon]}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-semibold text-white">{service.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{service.description}</p>
                </div>
                <p
                  className="text-xs leading-relaxed mt-auto pt-3 border-t border-white/5"
                  style={{ color: p.color + "aa" }}
                >
                  {service.detail}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-brand-500 text-white text-sm font-medium shadow-lg shadow-violet-500/25 hover:from-violet-500 hover:to-brand-400 hover:scale-[1.03] active:scale-[0.98] transition-all"
          >
            {tr.services.cta}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
