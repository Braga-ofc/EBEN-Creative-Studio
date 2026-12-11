import { trackLink } from "@/lib/analytics";
import { cn } from "@/lib/cn";

/**
 * Botão do WhatsApp usado fora do <main> da página /parceria (cabeçalho, menu do celular e barra fixa),
 * no estilo "cta" do site. Dentro da página, o botão é o .pc-botao, que leva as cores de cada mundo.
 */
export function ParceriaCta({ href, label, size = "md", className }: { href: string; label: string; size?: "md" | "sm"; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-origem="parceria"
      data-agencia="eben"
      {...trackLink("whatsapp_click", "parceria")}
      className={cn("cta", size === "sm" && "cta--sm", className)}
    >
      <span className="cta__glow" aria-hidden="true">
        <span />
      </span>
      <span className="cta__label">{label}</span>
      <span className="sr-only"> (abre o WhatsApp em uma nova aba)</span>
    </a>
  );
}
