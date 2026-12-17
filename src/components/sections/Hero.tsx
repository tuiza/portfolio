"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, MapPin } from "lucide-react";
import { personalInfo, studio } from "@/lib/data";
import { useLang } from "@/lib/i18n";

type HeroVariant = "personal" | "studio";

export function Hero({ variant = "personal" }: { variant?: HeroVariant }) {
  const isPersonal = variant === "personal";
  const { tr } = useLang();

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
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
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16 items-center">

          {/* Left */}
          <div className="flex flex-col gap-6">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/25 bg-violet-500/8 text-violet-300 text-xs font-medium tracking-wide">
                {isPersonal ? tr.hero.badge_personal : tr.hero.badge_studio}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {tr.hero.available}
              </span>
            </motion.div>

            {/* Contextual bridge — only on personal page */}
            {isPersonal && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
              >
                <a
                  href="/studio"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors group"
                >
                  {tr.hero.founder_link}
                  <span className="text-slate-400 font-medium group-hover:text-violet-300 transition-colors">
                    Tuiza Studio
                  </span>
                  <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                </a>
              </motion.div>
            )}

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.07 }}
              className="flex flex-col gap-2"
            >
              {isPersonal ? (
                <>
                  <h1 className="text-[56px] sm:text-[64px] lg:text-[76px] font-bold leading-[1] tracking-tight">
                    <span className="text-white">Luiza</span>
                    <br />
                    <span className="text-gradient">Marlene</span>
                  </h1>
                  <p className="text-slate-400 text-lg font-normal mt-3">
                    {tr.hero.personal_subtitle}
                  </p>
                </>
              ) : (
                <>
                  <h1 className="text-[56px] sm:text-[64px] lg:text-[76px] font-bold leading-[1] tracking-tight">
                    <span className="text-white">Tuiza</span>
                    <br />
                    <span className="text-gradient">Studio</span>
                  </h1>
                  <p className="text-slate-400 text-lg font-normal mt-3">
                    {tr.hero.studio_subtitle}
                  </p>
                </>
              )}
            </motion.div>

            {/* Slogan / bio — studio only */}
            {!isPersonal && (
              <>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.13 }}
                  className="text-slate-300 text-xl font-light leading-snug max-w-lg"
                >
                  {studio.slogan}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.19 }}
                  className="text-slate-500 text-sm leading-relaxed max-w-md"
                >
                  {studio.description}
                </motion.p>
              </>
            )}

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24 }}
              className="flex items-center gap-1.5 text-slate-600 text-sm"
            >
              <MapPin size={12} />
              {personalInfo.location}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.29 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              {isPersonal ? (
                <>
                  <a
                    href="#contato"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-brand-500 text-white text-sm font-medium shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:from-violet-500 hover:to-brand-400 hover:scale-[1.03] active:scale-[0.97] transition-all"
                  >
                    {tr.hero.personal_cta_primary} <ArrowRight size={15} />
                  </a>
                  <a
                    href="#trabalhos"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-slate-300 text-sm font-medium hover:bg-white/[0.05] hover:border-white/25 hover:scale-[1.03] active:scale-[0.97] transition-all"
                  >
                    {tr.hero.personal_cta_secondary}
                  </a>
                </>
              ) : (
                <>
                  <a
                    href="/studio#contato"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-brand-500 text-white text-sm font-medium shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:from-violet-500 hover:to-brand-400 hover:scale-[1.03] active:scale-[0.97] transition-all"
                  >
                    {tr.hero.studio_cta_primary} <ArrowRight size={15} />
                  </a>
                  <a
                    href="/studio#trabalhos"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-slate-300 text-sm font-medium hover:bg-white/[0.05] hover:border-white/25 hover:scale-[1.03] active:scale-[0.97] transition-all"
                  >
                    {tr.hero.studio_cta_secondary}
                  </a>
                </>
              )}
              <div className="flex gap-2">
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

          {/* Right — Studio card (studio page only) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="flex flex-col gap-4"
          >
            {/* Main card — studio only */}
            {!isPersonal && (
            <div className="relative rounded-2xl border border-white/10 bg-[#0d0d1b]/90 backdrop-blur-sm overflow-hidden">
              {/* Top bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-brand-500 flex items-center justify-center text-white font-bold text-xs">
                    T
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold">Tuiza Studio</p>
                    <p className="text-slate-600 text-[10px]">tuiza.dev</p>
                  </div>
                </div>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  Open
                </span>
              </div>

              {/* Bio block */}
              <div className="px-5 py-5">
                <p className="text-slate-400 text-sm leading-relaxed">
                  Estúdio liderado por{" "}
                  <a href="/luiza" className="text-white font-medium hover:text-violet-300 transition-colors underline underline-offset-2 decoration-violet-500/40">Luiza Marlene</a>.
                  Apps mobile, produtos web e features com IA — do conceito ao deploy.
                </p>
              </div>

              {/* Stack chips */}
              <div className="px-5 pb-5 flex flex-wrap gap-1.5">
                {["React Native", "Android", "React", "Node.js", "TypeScript", "AI", "WCAG"].map((t) => (
                  <span
                    key={t}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/[0.08] text-slate-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            )}

            {/* What I offer */}
            <div className="rounded-2xl border border-white/10 bg-[#0d0d1b]/90 backdrop-blur-sm divide-y divide-white/[0.06]">
              {[
                { icon: "📱", title: "App Mobile", desc: "Do zero à loja — iOS & Android com React Native" },
                { icon: "🌐", title: "Produto Web", desc: "Sistemas, dashboards e plataformas em React & Node.js" },
                { icon: "🤖", title: "IA no seu produto", desc: "LLMs, agentes e automação integrados ao que já existe" },
                { icon: "⚙️", title: "Arquitetura & Performance", desc: "Refatoração, migração e estabilidade em produção" },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-3 px-5 py-3.5">
                  <span className="text-base w-6 flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-slate-200">{item.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="flex justify-center mt-16"
        >
          <a href={isPersonal ? "#sobre" : "#servicos"} aria-label="Scroll down">
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
              className="w-5 h-9 rounded-full border border-white/15 flex items-start justify-center pt-1.5"
            >
              <div className="w-1 h-2 rounded-full bg-violet-400/60" />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
