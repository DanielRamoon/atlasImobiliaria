import { config } from "dotenv";
import { readFileSync } from "fs";
import path from "path";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local" });
config();

type SeedProperty = {
  id: string;
  title: string;
  description: string;
  price: number;
  type: "venda" | "aluguel";
  bedrooms: number;
  bathrooms: number;
  area: number;
  location: string;
  imageUrl: string;
  gallery?: string[];
  featured: boolean;
  createdAt: string;
};

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("Defina DATABASE_URL no .env.local");
  }

  const sql = neon(url);
  const seedPath = path.join(process.cwd(), "data", "properties.json");
  const properties = JSON.parse(readFileSync(seedPath, "utf-8")) as SeedProperty[];

  for (const property of properties) {
    const galleryJson = JSON.stringify(property.gallery ?? []);
    await sql`
      INSERT INTO properties (
        id, title, description, price, type,
        bedrooms, bathrooms, area, location,
        image_url, gallery, featured, created_at
      ) VALUES (
        ${property.id},
        ${property.title},
        ${property.description},
        ${property.price},
        ${property.type},
        ${property.bedrooms},
        ${property.bathrooms},
        ${property.area},
        ${property.location},
        ${property.imageUrl},
        ${galleryJson}::jsonb,
        ${property.featured},
        ${property.createdAt}
      )
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title,
        description = EXCLUDED.description,
        price = EXCLUDED.price,
        type = EXCLUDED.type,
        bedrooms = EXCLUDED.bedrooms,
        bathrooms = EXCLUDED.bathrooms,
        area = EXCLUDED.area,
        location = EXCLUDED.location,
        image_url = EXCLUDED.image_url,
        gallery = EXCLUDED.gallery,
        featured = EXCLUDED.featured,
        created_at = EXCLUDED.created_at
    `;
  }

  console.log(`Seed ok: ${properties.length} imóveis.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
