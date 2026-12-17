"use client";

import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { personalInfo, studio } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { usePathname } from "next/navigation";

export function Footer() {
  const year = new Date().getFullYear();
  const { tr } = useLang();
  const f = tr.footer;
  const pathname = usePathname();
  const isPersonal = pathname === "/luiza" || pathname === "/";

  return (
    <footer className="border-t border-white/[0.07] bg-[#07070e]">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-brand-500 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-violet-500/20">
                {isPersonal ? "L" : "T"}
              </div>
              <div>
                <p className="text-white font-semibold text-sm">
                  {isPersonal ? personalInfo.shortName : studio.name}
                </p>
                <p className="text-slate-600 text-xs">{studio.domain}</p>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              {isPersonal ? personalInfo.tagline : studio.slogan}
            </p>
            {isPersonal && (
              <p className="text-slate-600 text-xs">{personalInfo.name}</p>
            )}
            <div className="flex items-center gap-1.5 text-slate-600 text-xs">
              <MapPin size={12} />
              <span>Belém, Pará, Brasil</span>
            </div>
          </div>

          {/* Nav */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{f.nav_title}</h3>
            <ul className="flex flex-col gap-2.5">
              {(isPersonal
                ? [
                    ["/#trabalhos", f.links.projects],
                    ["/#contato", f.links.contact],
                    ["/studio", f.links.studio],
                  ]
                : [
                    ["/studio#trabalhos", f.links.projects],
                    ["/studio#contato", f.links.contact],
                    ["/luiza", f.links.curriculum],
                  ]
              ).map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-slate-500 hover:text-violet-300 text-sm transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{f.contact_title}</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2 text-slate-500 hover:text-violet-300 text-sm transition-colors"
                >
                  <Mail size={13} />
                  {personalInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-500 hover:text-violet-300 text-sm transition-colors"
                >
                  <Linkedin size={13} />
                  linkedin.com/in/luizamarlene
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-500 hover:text-violet-300 text-sm transition-colors"
                >
                  <Github size={13} />
                  github.com/tuiza
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-slate-700 text-xs">
            © {year} {isPersonal ? personalInfo.shortName : "Tuiza Studio"}. {f.rights}
          </p>
          <p className="text-slate-700 text-xs">
            Luiza Marlene Oliveira Dias · {isPersonal ? "Software Engineer" : "Founder & Software Engineer"}
          </p>
        </div>
      </div>
    </footer>
  );
}
