"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Vocês atendem só Salvador?",
    answer:
      "Sim. Nosso foco é a capital baiana e bairros como Barra, Ondina, Pituba, Graça, Rio Vermelho e regiões próximas da orla.",
  },
  {
    question: "Como funciona a visita a um imóvel?",
    answer:
      "Após alinharmos o perfil, agendamos horários. Você visita com um consultor Atlas, sem compromisso de fechamento na hora.",
  },
  {
    question: "Ajudam com documentação e financiamento?",
    answer:
      "Acompanhamos a documentação básica da operação e orientamos sobre caminhos de financiamento com bancos e correspondentes parceiros.",
  },
  {
    question: "Qual a comissão na venda ou locação?",
    answer:
      "Os valores seguem a prática de mercado e são explicados com clareza antes de qualquer contrato. Sem surpresa na hora de assinar.",
  },
  {
    question: "Posso anunciar meu imóvel com vocês?",
    answer:
      "Pode. Fazemos uma avaliação inicial, definimos estratégia de preço e cuidamos da divulgação e das visitas.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-brass">Dúvidas</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl">
            Perguntas frequentes
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">
            Respostas diretas para o que mais perguntam antes de visitar ou anunciar.
          </p>
        </div>

        <div className="mt-12 border-t border-line">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div key={faq.question} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition hover:text-accent"
                  aria-expanded={open}
                >
                  <span className="font-display text-lg text-ink md:text-xl">
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 text-2xl leading-none text-brass transition ${
                      open ? "rotate-45" : ""
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                {open && (
                  <p className="pb-6 pr-10 text-sm leading-relaxed text-ink-soft md:text-base">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
