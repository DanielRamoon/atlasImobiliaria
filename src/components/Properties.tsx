"use client";

import { useMemo, useState } from "react";
import { Property, PropertyType } from "@/domain/entities/property";
import { PropertyCard } from "./PropertyCard";

type Filter = "todos" | PropertyType;

type Props = {
  properties: Property[];
};

export function Properties({ properties }: Props) {
  const [filter, setFilter] = useState<Filter>("todos");

  const filtered = useMemo(() => {
    if (filter === "todos") return properties;
    return properties.filter((p) => p.type === filter);
  }, [filter, properties]);

  const tabs: { id: Filter; label: string }[] = [
    { id: "todos", label: "Todos" },
    { id: "venda", label: "À venda" },
    { id: "aluguel", label: "Para alugar" },
  ];

  return (
    <section id="imoveis" className="texture scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-brass">Portfólio</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl">
            Imóveis à venda e para aluguel
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">
            Seleção atualizada pela equipe. Escolha o filtro e encontre o próximo endereço.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2 border-b border-line pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 text-sm tracking-wide transition ${
                filter === tab.id
                  ? "bg-ink text-white"
                  : "text-ink-soft hover:bg-mist hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="mt-12 text-ink-soft">Nenhum imóvel neste filtro no momento.</p>
        ) : (
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
