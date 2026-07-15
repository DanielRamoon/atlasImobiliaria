import { IPropertyRepository } from "@/domain/repositories/property-repository";
import { JsonPropertyRepository } from "@/infrastructure/persistence/json-property-repository";
import { PostgresPropertyRepository } from "@/infrastructure/persistence/postgres-property-repository";

export function createPropertyRepository(): IPropertyRepository {
  if (process.env.DATABASE_URL) {
    return new PostgresPropertyRepository();
  }

  if (process.env.NODE_ENV === "production") {
    console.warn(
      "[atlas] DATABASE_URL ausente em produção — usando JSON (não persiste na Vercel).",
    );
  } else {
    console.info(
      "[atlas] DATABASE_URL ausente — usando data/properties.json (apenas local).",
    );
  }

  return new JsonPropertyRepository();
}
