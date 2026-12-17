"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";

type NavLink = {
  href: string;
  label: string;
  scrollTo?: string; // section id to scroll to on /studio
};

const navLinks: NavLink[] = [
  { href: "/studio#trabalhos", label: "Projetos", scrollTo: "trabalhos" },
  { href: "/studio#contato", label: "Contato", scrollTo: "contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { lang, tr, toggle } = useLang();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, link: NavLink) {
    if (!link.scrollTo) return;
    e.preventDefault();
    setMenuOpen(false);

    // "trabalhos" exists on both /studio and /luiza
    // "contato" also exists on both /studio and /luiza
    const existsOnCurrentPage =
      pathname === "/studio" || pathname === "/luiza" || pathname === "/";

    if (existsOnCurrentPage) {
      document.getElementById(link.scrollTo)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/studio#${link.scrollTo}`);
    }
  }

  function isActive(link: NavLink) {
    if (link.scrollTo) return false; // never highlight scroll-only links
    return pathname === link.href;
  }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[#0a0a0f]/92 backdrop-blur-xl border-b border-white/[0.07] shadow-xl shadow-black/30"
            : "bg-transparent"
        )}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="/luiza" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-brand-500 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-violet-500/25">
              {pathname === "/studio" ? "T" : "L"}
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="text-white font-semibold text-sm group-hover:text-violet-300 transition-colors">
                {pathname === "/studio" ? "Tuiza Studio" : "Luiza Marlene"}
              </span>
              <span className="text-slate-600 text-[10px]">tuiza.dev</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive(link)
                      ? "text-violet-300 bg-violet-500/10"
                      : "text-slate-400 hover:text-white hover:bg-white/[0.06]"
                  )}
                >
                  {link.scrollTo === "trabalhos" ? tr.nav.projects : tr.nav.contact}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {/* Lang toggle */}
            <button
              onClick={toggle}
              className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/10 text-xs font-medium text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/[0.05] transition-all"
              aria-label="Toggle language"
            >
              <span className={lang === "pt" ? "text-white" : "text-slate-600"}>PT</span>
              <span className="text-slate-700">·</span>
              <span className={lang === "en" ? "text-white" : "text-slate-600"}>EN</span>
            </button>
            <a
              href="/studio"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-brand-500 text-white text-sm font-medium hover:from-violet-500 hover:to-brand-400 transition-all shadow-lg shadow-violet-500/20"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                if (pathname === "/studio") {
                  document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
                } else {
                  router.push("/studio#contato");
                }
              }}
            >
              {tr.nav.startProject}
            </a>
            <button
              className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.18 }}
            className="fixed top-16 left-0 right-0 z-40 bg-[#0d0d1a]/96 backdrop-blur-xl border-b border-white/[0.07] shadow-2xl"
          >
            <ul className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { handleNavClick(e, link); setMenuOpen(false); }}
                    className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-all"
                  >
                    {link.scrollTo === "trabalhos" ? tr.nav.projects : tr.nav.contact}
                  </a>
                </li>
              ))}
              <li>
                <button
                  onClick={toggle}
                  className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:text-slate-300 hover:bg-white/[0.06] transition-all flex items-center gap-2"
                >
                  <span className={lang === "pt" ? "text-white" : "text-slate-600"}>PT</span>
                  <span className="text-slate-700">·</span>
                  <span className={lang === "en" ? "text-white" : "text-slate-600"}>EN</span>
                </button>
              </li>
              <li>
                <a
                  href="/studio#contato"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    if (pathname === "/studio" || pathname === "/luiza") {
                      document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
                    } else {
                      router.push("/studio#contato");
                    }
                  }}
                  className="block px-4 py-3 rounded-xl text-sm font-semibold text-center bg-gradient-to-r from-violet-600 to-brand-500 text-white"
                >
                  {tr.nav.startProject}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
