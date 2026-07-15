export function About() {
  return (
    <section id="sobre" className="scroll-mt-20 border-y border-line bg-ink py-20 text-white md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:items-end md:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-brass">Sobre</p>
          <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
            Uma imobiliária que trata endereço como identidade.
          </h2>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-white/75 md:text-lg">
          <p>
            A Atlas Imobiliária nasceu para aproximar quem busca um lar com quem conhece
            cada rua, luz e silêncio do bairro. Atuamos em venda e locação com
            acompanhamento próximo, do primeiro contato à chave na mão.
          </p>
          <p>
            Sem pressa artificial. Curadoria clara, visitas honestas e
            comunicação direta — para decidir com segurança.
          </p>
        </div>
      </div>
    </section>
  );
}
