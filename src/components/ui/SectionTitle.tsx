"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  label?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionTitle({
  label,
  title,
  highlight,
  description,
  align = "center",
  className,
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      {label && (
        <span className="text-xs font-semibold tracking-widest uppercase text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3 py-1.5 rounded-full">
          {label}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
        {title}{" "}
        {highlight && (
          <span className="text-gradient">{highlight}</span>
        )}
      </h2>
      {description && (
        <p className="text-slate-400 max-w-xl leading-relaxed text-base md:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
