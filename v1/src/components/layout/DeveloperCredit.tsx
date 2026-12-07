import Image from "next/image";
import { InView } from "@/components/ui/InView";
import { developerCredit } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";

/**
 * Cartão "Site desenvolvido por BRAGA SYSTEMS", igual em todas as páginas.
 * A placa liga quando aparece na tela (InView): globals.css, bloco "Crédito do desenvolvedor".
 */
export function DeveloperCredit() {
  return (
    <InView className="credit-stage" threshold={0.6}>
      <div className="credit-shutter">
        <div className="credit">
          <span className="credit__beam" aria-hidden="true" />
          <span className="credit__glow" aria-hidden="true" />
          <span className="credit__scan" aria-hidden="true" />
          <span className="credit__label">{developerCredit.label}</span>
          <Image
            src={developerCredit.logo.src}
            alt={developerCredit.name}
            width={developerCredit.logo.width}
            height={developerCredit.logo.height}
            className="credit__logo"
          />
          <div className="credit__links">
            <a
              href={whatsappLink(developerCredit.whatsappNumber, developerCredit.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="credit__link"
            >
              {developerCredit.phoneDisplay}
              <span className="sr-only"> (WhatsApp, abre em uma nova aba)</span>
            </a>
            <a
              href={developerCredit.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="credit__link"
            >
              {developerCredit.instagram.handle}
              <span className="sr-only"> (Instagram, abre em uma nova aba)</span>
            </a>
            <a
              href={developerCredit.site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="credit__link"
            >
              {developerCredit.site.display}
              <span className="sr-only"> (site oficial, abre em uma nova aba)</span>
            </a>
          </div>
        </div>
      </div>
    </InView>
  );
}
