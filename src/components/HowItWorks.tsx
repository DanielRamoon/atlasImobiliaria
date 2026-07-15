const steps = [
  {
    number: "01",
    title: "Conte o que procura",
    text: "Bairro, orçamento e se é compra ou aluguel. Entendemos o ritmo da sua busca.",
  },
  {
    number: "02",
    title: "Visite com calma",
    text: "Selecionamos opções reais e marcamos visitas honestas, sem agenda forçada.",
  },
  {
    number: "03",
    title: "Feche com segurança",
    text: "Acompanhamos documentação, propostas e a entrega das chaves.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-brass">Processo</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl">
            Como funciona
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">
            Do primeiro contato à mudança — um caminho simples e transparente.
          </p>
        </div>

        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step) => (
            <li key={step.number} className="border-t border-line pt-6">
              <span className="font-display text-3xl text-brass">{step.number}</span>
              <h3 className="mt-4 font-display text-2xl text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
