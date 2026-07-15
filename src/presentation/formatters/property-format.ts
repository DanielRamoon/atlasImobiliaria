import { Property } from "@/domain/entities/property";

export function formatPrice(value: number, type: Property["type"]): string {
  const formatted = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);

  return type === "aluguel" ? `${formatted}/mês` : formatted;
}

export function formatArea(area: number): string {
  return `${area.toLocaleString("pt-BR")} m²`;
}
