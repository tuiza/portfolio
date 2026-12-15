"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo, awards, education, languages, certifications, experiences } from "@/lib/data";
import { SectionTitle } from "@/components/ui/SectionTitle";

const skills = [
  "React Native",
  "Android",
  "TypeScript",
  "React",
  "Node.js",
  "Angular",
  "AI",
  "Software Architecture",
];

export function About({ variant }: { variant?: "cv" }) {
  const [openExp, setOpenExp] = useState<number | null>(null);

  return (
    <section id="sobre" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-500/5 blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {variant !== "cv" && (
          <SectionTitle
            label="About the Founder"
            title="Luiza Marlene"
            highlight="Oliveira Dias"
            description="Software Engineer · Founder of Tuiza Studio"
          />
        )}

        {/* Bio + Role summary */}
        {variant !== "cv" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-10 rounded-2xl border border-white/8 bg-white/[0.025] p-7"
          >
            <p className="text-slate-300 leading-[1.85] text-[15px]">{personalInfo.bio}</p>
          </motion.div>
        )}

        {/* Skills */}
        {variant !== "cv" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-5 rounded-2xl border border-white/8 bg-white/[0.025] p-6"
          >
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Especialidades</p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-violet-500/10 border border-violet-500/20 text-violet-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className={`${variant === "cv" ? "mt-0" : "mt-5"} rounded-2xl border border-white/8 bg-white/[0.025] p-6`}
        >
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-5">
            Experiência Profissional
          </p>
          <div className="flex flex-col divide-y divide-white/[0.06]">
            {experiences.map((exp, i) => (
              <div key={exp.id}>
                <button
                  onClick={() => setOpenExp(openExp === exp.id ? null : exp.id)}
                  className="w-full text-left py-4 flex items-start gap-4 group"
                >
                  {/* Color dot */}
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1.5"
                    style={{ backgroundColor: exp.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-slate-100">{exp.company}</span>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                            atual
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-slate-600">{exp.period}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{exp.role}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {exp.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full text-[10px] bg-white/5 border border-white/8 text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <svg
                    className={`w-4 h-4 text-slate-600 flex-shrink-0 mt-1 transition-transform duration-200 ${
                      openExp === exp.id ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <AnimatePresence>
                  {openExp === exp.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 pl-6 flex flex-col gap-3">
                        <p className="text-sm text-slate-400 leading-relaxed">{exp.description}</p>
                        {/* Case study */}
                        <div
                          className="rounded-xl p-4 flex flex-col gap-3"
                          style={{
                            backgroundColor: `${exp.color}08`,
                            borderColor: `${exp.color}20`,
                            border: "1px solid",
                          }}
                        >
                          <div>
                            <span
                              className="text-[10px] font-bold uppercase tracking-widest"
                              style={{ color: exp.color }}
                            >
                              Desafio
                            </span>
                            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                              {exp.caseStudy.challenge}
                            </p>
                          </div>
                          <div>
                            <span
                              className="text-[10px] font-bold uppercase tracking-widest"
                              style={{ color: exp.color }}
                            >
                              Solução
                            </span>
                            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                              {exp.caseStudy.solution}
                            </p>
                          </div>
                          <div>
                            <span
                              className="text-[10px] font-bold uppercase tracking-widest"
                              style={{ color: exp.color }}
                            >
                              Resultado
                            </span>
                            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                              {exp.caseStudy.result}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom row: Education + Awards + Languages */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 rounded-2xl border border-white/8 bg-white/[0.025] p-6"
          >
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-5">Formação</p>
            <div className="flex flex-col gap-0">
              {education.map((edu, i) => (
                <div key={i} className="flex gap-4 pb-5 last:pb-0">
                  <div className="flex flex-col items-center pt-1">
                    <div className="w-2 h-2 rounded-full bg-violet-500 flex-shrink-0" />
                    {i < education.length - 1 && (
                      <div className="w-px flex-1 bg-white/8 my-1" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">{edu.field}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{edu.institution}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{edu.period}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Download CV */}
            <div className="mt-5 pt-5 border-t border-white/[0.06]">
              <a
                href="/cv-luiza-marlene.pdf"
                download
                className="inline-flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors font-medium group"
              >
                <span>Conheça minha trajetória</span>
                <svg
                  className="w-4 h-4 group-hover:translate-y-0.5 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Awards + Languages */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="lg:col-span-3 flex flex-col gap-5"
          >
            {/* Awards */}
            <div className="rounded-2xl border border-amber-500/15 bg-amber-500/[0.04] p-6">
              <p className="text-xs font-semibold text-amber-500/70 uppercase tracking-wider mb-4">Prêmios</p>
              <div className="flex flex-col gap-4">
                {awards.map((award) => (
                  <div key={award.title} className="flex items-start gap-3">
                    <span className="text-xl mt-0.5">{award.emoji}</span>
                    <div>
                      <p className="text-sm font-medium text-slate-200">{award.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{award.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-6">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Idiomas</p>
              <div className="flex gap-6">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-2">
                    <span className="text-xl">{lang.flag}</span>
                    <div>
                      <p className="text-sm font-medium text-slate-200">{lang.name}</p>
                      <p className="text-xs text-slate-500">{lang.level}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
