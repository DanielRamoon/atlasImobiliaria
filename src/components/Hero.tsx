import { whatsappUrl } from "@/presentation/whatsapp";
import { WhatsAppButton } from "./WhatsAppButton";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink text-white">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=2000&q=80"
          alt="Fachada de residência contemporânea com vegetação"
          className="hero-media h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
        <p className="animate-rise font-display text-5xl leading-none tracking-tight md:text-7xl lg:text-8xl">
          Atlas
        </p>
        <p className="animate-rise delay-1 mt-2 font-display text-2xl font-light tracking-wide text-white/80 md:text-3xl">
          Imobiliária
        </p>
        <h1 className="animate-rise delay-1 mt-5 max-w-xl font-display text-2xl font-light leading-snug text-white/90 md:text-3xl">
          Imóveis com presença — para morar, investir ou começar de novo.
        </h1>
        <p className="animate-rise delay-2 mt-4 max-w-md text-base text-white/70 md:text-lg">
          Curadoria de casas e apartamentos à venda e para aluguel em Salvador.
        </p>
        <div className="animate-rise delay-3 mt-8 flex flex-wrap gap-3">
          <a
            href="#imoveis"
            className="bg-white px-6 py-3 text-sm font-medium tracking-wide text-ink transition hover:bg-mist"
          >
            Ver imóveis
          </a>
          <a
            href="#contato"
            className="border border-white/40 px-6 py-3 text-sm font-medium tracking-wide text-white transition hover:border-white hover:bg-white/10"
          >
            Falar com a gente
          </a>
          <WhatsAppButton
            href={whatsappUrl(
              "Olá! Vim pelo site da Atlas Imobiliária e gostaria de atendimento.",
            )}
            variant="outline"
          >
            WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
