"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ConsultationButton } from "@/components/ui/ConsultationButton";
import { cn } from "@/lib/cn";

/** Seções onde o botão já está à vista: a barra se esconde para não repetir a ação. */
const DEFAULT_SECTIONS_WITH_CTA = ["topo", "consultoria", "agendar"];

/**
 * Barra fixa do celular com o botão principal. Aparece depois que a hero sai
 * da tela e some quando outra seção com o mesmo botão está visível.
 */
type MobileCtaBarProps = {
  /** Ids das seções que já mostram o botão; por padrão, as da home. */
  sections?: string[];
  /** Botão da barra; por padrão, o da consultoria. */
  action?: ReactNode;
};

export function MobileCtaBar({ sections = DEFAULT_SECTIONS_WITH_CTA, action }: MobileCtaBarProps = {}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = sections.map((id) => document.getElementById(id)).filter(
      (element): element is HTMLElement => element !== null,
    );
    if (targets.length === 0) return;

    const onScreen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target.id);
          else onScreen.delete(entry.target.id);
        }
        setVisible(onScreen.size === 0);
      },
      { threshold: 0.15 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [sections]);

  // O aviso de cookies sobe para cima da barra enquanto ela está à vista (globals.css, "Aviso de cookies").
  useEffect(() => {
    document.documentElement.toggleAttribute("data-cta-bar", visible);
    return () => document.documentElement.removeAttribute("data-cta-bar");
  }, [visible]);

  return (
    <div
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-ivory/15 bg-burgundy px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden",
        "transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
    >
      {action ?? <ConsultationButton location="barra-celular" className="w-full" />}
    </div>
  );
}
