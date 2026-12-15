"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, Linkedin, Github, Send, MapPin, Clock, CheckCircle } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("E-mail inválido"),
  subject: z.string().min(5, "Assunto deve ter pelo menos 5 caracteres"),
  message: z.string().min(20, "Mensagem deve ter pelo menos 20 caracteres"),
  budget: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const budgetOptions = [
  "Não definido",
  "Até R$ 2.000",
  "R$ 2.000 – R$ 5.000",
  "R$ 5.000 – R$ 10.000",
  "Acima de R$ 10.000",
  "Projeto de longo prazo",
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    // Montando o email via mailto (sem backend)
    const subject = encodeURIComponent(`[Tuiza Studio] ${data.subject}`);
    const body = encodeURIComponent(
      `Olá Luiza,\n\nMeu nome é ${data.name}.\n\n${data.message}\n\nOrçamento: ${data.budget || "Não informado"}\n\nE-mail de contato: ${data.email}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    toast.success("Redirecionando para o seu cliente de email!", {
      description: "Sua mensagem está pronta para ser enviada.",
    });

    setSubmitted(true);
    reset();

    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contato" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-80 rounded-full bg-violet-600/8 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label="Contato"
          title="Vamos trabalhar"
          highlight="juntas?"
          description="Tem um projeto mobile, precisa de code review ou quer conversar sobre acessibilidade? Me manda uma mensagem."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Info sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {/* Contact cards */}
            <div className="glass rounded-2xl p-6 flex flex-col gap-5">
              <h3 className="text-sm font-semibold text-white">Canais de contato</h3>
              <div className="flex flex-col gap-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-500/25 flex items-center justify-center text-violet-400 group-hover:bg-violet-500/25 transition-colors flex-shrink-0">
                    <Mail size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Email</p>
                    <p className="text-sm text-slate-200 group-hover:text-violet-300 transition-colors">
                      {personalInfo.email}
                    </p>
                  </div>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-500/25 flex items-center justify-center text-brand-400 group-hover:bg-brand-500/25 transition-colors flex-shrink-0">
                    <Linkedin size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">LinkedIn</p>
                    <p className="text-sm text-slate-200 group-hover:text-brand-300 transition-colors">
                      linkedin.com/in/luizamarlene
                    </p>
                  </div>
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/8 border border-white/15 flex items-center justify-center text-slate-400 group-hover:bg-white/15 transition-colors flex-shrink-0">
                    <Github size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">GitHub</p>
                    <p className="text-sm text-slate-200 group-hover:text-white transition-colors">
                      github.com/tuiza
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Meta info */}
            <div className="glass rounded-2xl p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <MapPin size={15} className="text-violet-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Localização</p>
                  <p className="text-sm text-slate-300">Belém, Pará, Brasil</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock size={15} className="text-emerald-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Disponibilidade</p>
                  <p className="text-sm text-slate-300">Projetos freelance · Remoto</p>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="glass rounded-2xl p-5 flex items-center gap-3 border border-emerald-500/20 bg-emerald-500/5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-emerald-300">Aceitando projetos</p>
                <p className="text-xs text-slate-500 mt-0.5">Respondo em até 24h</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-6 md:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center gap-4 py-16 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                    <CheckCircle size={32} className="text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Mensagem preparada!</h3>
                  <p className="text-slate-400 max-w-sm">
                    Seu cliente de email foi aberto com a mensagem preenchida. É só enviar!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-medium text-slate-400">
                        Nome *
                      </label>
                      <input
                        {...register("name")}
                        placeholder="Seu nome"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-100 placeholder:text-slate-600 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/8 transition-all"
                      />
                      {errors.name && (
                        <p className="text-xs text-red-400">{errors.name.message}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-medium text-slate-400">
                        E-mail *
                      </label>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="seu@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-100 placeholder:text-slate-600 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/8 transition-all"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-400">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-400">
                      Assunto *
                    </label>
                    <input
                      {...register("subject")}
                      placeholder="Sobre o que você quer conversar?"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-100 placeholder:text-slate-600 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/8 transition-all"
                    />
                    {errors.subject && (
                      <p className="text-xs text-red-400">{errors.subject.message}</p>
                    )}
                  </div>

                  {/* Budget */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-400">
                      Orçamento estimado
                    </label>
                    <select
                      {...register("budget")}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/8 transition-all appearance-none"
                    >
                      <option value="" className="bg-[#0a0a0f]">
                        Selecione uma faixa (opcional)
                      </option>
                      {budgetOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0a0a0f]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-400">
                      Mensagem *
                    </label>
                    <textarea
                      {...register("message")}
                      rows={5}
                      placeholder="Conte sobre o seu projeto, desafio ou ideia..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-100 placeholder:text-slate-600 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/8 transition-all resize-none"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-400">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-brand-500 text-white font-medium text-sm hover:from-violet-500 hover:to-brand-400 transition-all shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Send size={16} />
                    {isSubmitting ? "Preparando..." : "Enviar mensagem"}
                  </button>

                  <p className="text-xs text-slate-600 text-center">
                    Ao enviar, seu cliente de email será aberto com a mensagem preenchida.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
