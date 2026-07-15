import {
  PHONE_LANDLINE,
  PHONE_LANDLINE_TEL,
  WHATSAPP_DISPLAY,
  whatsappUrl,
} from "@/presentation/whatsapp";
import { WhatsAppButton } from "./WhatsAppButton";

export function Contact() {
  return (
    <section id="contato" className="scroll-mt-20 bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.2em] text-brass">Contato</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl">
            Vamos encontrar o seu próximo endereço
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">
            Conte o que procura — venda, aluguel ou avaliação. Respondemos no mesmo dia útil.
          </p>
          <WhatsAppButton
            href={whatsappUrl(
              "Olá! Vim pelo site da Atlas Imobiliária e gostaria de atendimento.",
            )}
            className="mt-8"
          >
            Falar no WhatsApp
          </WhatsAppButton>
        </div>

        <div className="mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-brass">Telefone</p>
            <a
              href={`tel:+55${PHONE_LANDLINE_TEL}`}
              className="mt-2 block text-lg text-ink transition hover:text-accent"
            >
              {PHONE_LANDLINE}
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-brass">WhatsApp</p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-lg text-ink transition hover:text-accent"
            >
              {WHATSAPP_DISPLAY}
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-brass">E-mail</p>
            <a
              href="mailto:contato@atlasimobiliaria.com.br"
              className="mt-2 block text-lg text-ink transition hover:text-accent"
            >
              contato@atlasimobiliaria.com.br
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-brass">Escritório</p>
            <p className="mt-2 text-lg text-ink">
              Av. Oceânica, 850
              <br />
              Barra — Salvador, BA
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
