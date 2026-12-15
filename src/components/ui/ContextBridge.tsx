"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type ContextBridgeProps = {
  variant: "to-studio" | "to-personal";
};

export function ContextBridge({ variant }: ContextBridgeProps) {
  const isToStudio = variant === "to-studio";

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.a
          href={isToStudio ? "/studio" : "/luiza"}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 rounded-2xl border border-white/8 bg-white/[0.025] hover:bg-white/[0.04] hover:border-white/15 transition-all p-7"
        >
          <div className="flex items-center gap-4">
            {/* Avatar / logo pill */}
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg ${
              isToStudio
                ? "bg-gradient-to-br from-violet-500 to-brand-500 shadow-violet-500/20"
                : "bg-white/[0.08] border border-white/10 text-slate-300"
            }`}>
              {isToStudio ? "T" : "LM"}
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-0.5">
                {isToStudio ? "Esta é a página pessoal de Luiza." : "Luiza é a fundadora do estúdio."}
              </p>
              <p className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                {isToStudio
                  ? "Precisa contratar o estúdio? Veja a Tuiza Studio"
                  : "Quer conhecer o trabalho profissional? Veja o currículo de Luiza Marlene"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500 group-hover:text-violet-300 transition-colors flex-shrink-0">
            <span>{isToStudio ? "tuiza.dev/studio" : "tuiza.dev/luiza"}</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.a>
      </div>
    </section>
  );
}
