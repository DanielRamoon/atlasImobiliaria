import { whatsappUrl } from "@/presentation/whatsapp";
import { WhatsAppButton } from "./WhatsAppButton";

export function SellOrRent() {
  return (
    <section id="anunciar" className="scroll-mt-20 bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 border border-line bg-ink px-6 py-12 text-white md:grid-cols-[1.4fr_1fr] md:items-center md:px-12 md:py-16">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-brass">
              Proprietários
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight md:text-5xl">
              Quer vender ou alugar o seu imóvel?
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/75 md:text-lg">
              Avaliamos com transparência, cuidamos da divulgação em Salvador e
              conduzimos visitas até o fechamento — com reporte claro em cada etapa.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <WhatsAppButton
              href={whatsappUrl(
                "Olá! Quero anunciar um imóvel para venda ou aluguel com a Atlas Imobiliária.",
              )}
              variant="solid"
              className="w-full md:w-auto"
            >
              Anunciar no WhatsApp
            </WhatsAppButton>
            <a
              href="#contato"
              className="w-full border border-white/35 px-5 py-2.5 text-center text-sm font-medium tracking-wide text-white transition hover:border-white hover:bg-white/10 md:w-auto"
            >
              Falar com a equipe
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
