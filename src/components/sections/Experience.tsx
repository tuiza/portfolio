"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { experiences } from "@/lib/data";
import { Badge } from "@/components/ui/Badge";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Experience() {
  return (
    <section id="experiencias" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-brand-500/5 blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label="Experiência"
          title="Trajetória"
          highlight="profissional"
          description="Mais de 5 anos construindo produtos digitais em fintechs, govtech e startups."
        />

        <div className="mt-14 relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/40 via-white/8 to-transparent hidden md:block" />

          <div className="flex flex-col gap-6">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative md:pl-20 group"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-5 top-6 w-4 h-4 rounded-full border-2 border-violet-500 bg-[#0a0a0f] hidden md:flex items-center justify-center">
                  {exp.current && (
                    <div className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
                  )}
                </div>

                {/* Card */}
                <div className="glass glass-hover rounded-2xl p-6 flex flex-col gap-4">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-semibold text-white">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <Badge variant="green">Atual</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase size={13} className="text-violet-400" />
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-violet-300 text-sm font-medium hover:text-violet-200 transition-colors underline underline-offset-2 decoration-violet-500/40"
                          >
                            {exp.company}
                          </a>
                        ) : (
                          <span className="text-violet-300 text-sm font-medium">
                            {exp.company}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 sm:items-end flex-shrink-0">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Calendar size={12} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-600">
                        <MapPin size={12} />
                        <span>{exp.type}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <ul className="flex flex-col gap-1.5">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-500/70 flex-shrink-0 mt-1.5" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {exp.tags.map((tag) => (
                      <Badge key={tag} variant="violet">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
