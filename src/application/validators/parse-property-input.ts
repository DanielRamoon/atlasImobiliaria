import { PropertyInput, PropertyType } from "@/domain/entities/property";
import { ValidationError } from "@/domain/errors/app-error";

export function parsePropertyInput(body: unknown): PropertyInput {
  if (!body || typeof body !== "object") {
    throw new ValidationError();
  }

  const data = body as Record<string, unknown>;
  const title = String(data.title ?? "").trim();
  const description = String(data.description ?? "").trim();
  const location = String(data.location ?? "").trim();
  const imageUrl = String(data.imageUrl ?? "").trim();
  const type = data.type as PropertyType;
  const price = Number(data.price);
  const bedrooms = Number(data.bedrooms);
  const bathrooms = Number(data.bathrooms);
  const area = Number(data.area);
  const featured = Boolean(data.featured);
  const gallery = Array.isArray(data.gallery)
    ? data.gallery
        .map((item) => String(item ?? "").trim())
        .filter((url) => url.length > 0 && url !== imageUrl)
    : [];

  if (!title || !description || !location || !imageUrl) {
    throw new ValidationError("Campos obrigatórios ausentes");
  }
  if (type !== "venda" && type !== "aluguel") {
    throw new ValidationError("Tipo de imóvel inválido");
  }
  if ([price, bedrooms, bathrooms, area].some((n) => Number.isNaN(n) || n < 0)) {
    throw new ValidationError("Valores numéricos inválidos");
  }

  return {
    title,
    description,
    location,
    imageUrl,
    gallery,
    type,
    price,
    bedrooms,
    bathrooms,
    area,
    featured,
  };
}
