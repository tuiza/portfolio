"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, MapPin } from "lucide-react";
import { personalInfo, studio } from "@/lib/data";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(139,92,246,0.08) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-violet-600/[0.08] blur-[160px]" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full bg-brand-500/[0.06] blur-[120px]" />
        </div>

        <div className="max-w-6xl mx-auto px-6 pt-28 pb-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left */}
            <div className="flex flex-col gap-8">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-3"
              >
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/25 bg-violet-500/8 text-violet-300 text-xs font-medium tracking-wide">
                  ✦ tuiza.dev
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Aceitando projetos
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.07 }}
              >
                <h1 className="text-[56px] sm:text-[64px] font-bold leading-[1] tracking-tight">
                  <span className="text-white">Tuiza</span>
                  <br />
                  <span className="text-gradient">Studio</span>
                </h1>
                <p className="text-slate-400 text-lg font-normal mt-4">
                  {studio.slogan}
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.13 }}
                className="text-slate-500 text-sm leading-relaxed max-w-md"
              >
                {studio.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.19 }}
                className="flex items-center gap-1.5 text-slate-600 text-sm"
              >
                <MapPin size={12} />
                {personalInfo.location}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.24 }}
                className="flex flex-col gap-3"
              >
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">O que você está procurando?</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="/studio"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-brand-500 text-white text-sm font-medium shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:from-violet-500 hover:to-brand-400 hover:scale-[1.03] active:scale-[0.97] transition-all"
                  >
                    Contratar o estúdio <ArrowRight size={15} />
                  </a>
                  <a
                    href="/luiza"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-slate-300 text-sm font-medium hover:bg-white/[0.05] hover:border-white/25 hover:scale-[1.03] active:scale-[0.97] transition-all"
                  >
                    Ver currículo
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right — dual entry cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="flex flex-col gap-4"
            >
              {/* Studio card */}
              <a
                href="/studio"
                className="group relative rounded-2xl border border-violet-500/20 bg-violet-500/[0.04] p-6 hover:border-violet-500/40 hover:bg-violet-500/[0.07] transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-brand-500 flex items-center justify-center text-white font-bold text-sm">
                      T
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">Tuiza Studio</p>
                      <p className="text-slate-500 text-xs">Estúdio independente</p>
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-slate-600 group-hover:text-violet-400 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  Serviços, projetos e orçamento. Para quem quer construir um produto digital.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["App Mobile", "Produto Web", "IA", "Arquitetura"].map((t) => (
                    <span key={t} className="text-[11px] px-2.5 py-1 rounded-lg bg-violet-500/10 border border-violet-500/15 text-violet-400">
                      {t}
                    </span>
                  ))}
                </div>
              </a>

              {/* Personal card */}
              <a
                href="/luiza"
                className="group relative rounded-2xl border border-white/8 bg-white/[0.025] p-6 hover:border-white/15 hover:bg-white/[0.04] transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center text-slate-300 font-bold text-sm">
                      LM
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">Luiza Marlene</p>
                      <p className="text-slate-500 text-xs">Founder & Software Engineer</p>
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-slate-600 group-hover:text-slate-300 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  Experiência profissional, formação e competências. Para recrutadores e oportunidades CLT/PJ.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["Nomad", "MB Labs", "Gasola", "UFPA"].map((t) => (
                    <span key={t} className="text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/[0.08] text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              </a>

              {/* Projects link */}
              <div className="flex gap-3">
                <a
                  href="/projects"
                  className="group flex-1 rounded-2xl border border-white/8 bg-white/[0.025] p-4 hover:border-white/15 hover:bg-white/[0.04] transition-all flex items-center justify-between"
                >
                  <div>
                    <p className="text-white text-sm font-medium">Projetos</p>
                    <p className="text-slate-500 text-xs mt-0.5">6 trabalhos selecionados</p>
                  </div>
                  <ArrowRight size={15} className="text-slate-600 group-hover:text-slate-300 group-hover:translate-x-1 transition-all" />
                </a>
                <a
                  href="/contact"
                  className="group flex-1 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4 hover:border-emerald-500/35 transition-all flex items-center justify-between"
                >
                  <div>
                    <p className="text-emerald-300 text-sm font-medium">Contato</p>
                    <p className="text-slate-500 text-xs mt-0.5">Orçamento & oportunidades</p>
                  </div>
                  <ArrowRight size={15} className="text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                </a>
              </div>

              {/* Social links */}
              <div className="flex items-center gap-2 justify-end">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-white/10 text-slate-500 hover:text-white hover:border-white/20 hover:bg-white/[0.05] transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-white/10 text-slate-500 hover:text-white hover:border-white/20 hover:bg-white/[0.05] transition-all"
                  aria-label="GitHub"
                >
                  <Github size={16} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
