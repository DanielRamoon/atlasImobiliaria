import {
  buildProperty,
  Property,
  PropertyInput,
  PropertyType,
} from "@/domain/entities/property";
import { IPropertyRepository } from "@/domain/repositories/property-repository";
import { getDb } from "@/infrastructure/persistence/db";

type PropertyRow = {
  id: string;
  title: string;
  description: string;
  price: string | number;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area: string | number;
  location: string;
  image_url: string;
  gallery: unknown;
  featured: boolean;
  created_at: string | Date;
};

function parseGallery(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => String(item)).filter(Boolean);
}

function mapRow(row: PropertyRow): Property {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    price: Number(row.price),
    type: row.type,
    bedrooms: Number(row.bedrooms),
    bathrooms: Number(row.bathrooms),
    area: Number(row.area),
    location: row.location,
    imageUrl: row.image_url,
    gallery: parseGallery(row.gallery),
    featured: Boolean(row.featured),
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : new Date(row.created_at).toISOString(),
  };
}

export class PostgresPropertyRepository implements IPropertyRepository {
  async findAll(): Promise<Property[]> {
    const sql = getDb();
    const rows = (await sql`
      SELECT *
      FROM properties
      ORDER BY created_at DESC
    `) as PropertyRow[];
    return rows.map(mapRow);
  }

  async findById(id: string): Promise<Property | null> {
    const sql = getDb();
    const rows = (await sql`
      SELECT *
      FROM properties
      WHERE id = ${id}
      LIMIT 1
    `) as PropertyRow[];
    return rows[0] ? mapRow(rows[0]) : null;
  }

  async create(
    input: PropertyInput,
    id: string,
    createdAt: string,
  ): Promise<Property> {
    const sql = getDb();
    const galleryJson = JSON.stringify(input.gallery ?? []);
    const rows = (await sql`
      INSERT INTO properties (
        id, title, description, price, type,
        bedrooms, bathrooms, area, location,
        image_url, gallery, featured, created_at
      ) VALUES (
        ${id},
        ${input.title},
        ${input.description},
        ${input.price},
        ${input.type},
        ${input.bedrooms},
        ${input.bathrooms},
        ${input.area},
        ${input.location},
        ${input.imageUrl},
        ${galleryJson}::jsonb,
        ${input.featured},
        ${createdAt}
      )
      RETURNING *
    `) as PropertyRow[];

    return rows[0] ? mapRow(rows[0]) : buildProperty(input, id, createdAt);
  }

  async update(id: string, input: PropertyInput): Promise<Property | null> {
    const sql = getDb();
    const galleryJson = JSON.stringify(input.gallery ?? []);
    const rows = (await sql`
      UPDATE properties SET
        title = ${input.title},
        description = ${input.description},
        price = ${input.price},
        type = ${input.type},
        bedrooms = ${input.bedrooms},
        bathrooms = ${input.bathrooms},
        area = ${input.area},
        location = ${input.location},
        image_url = ${input.imageUrl},
        gallery = ${galleryJson}::jsonb,
        featured = ${input.featured}
      WHERE id = ${id}
      RETURNING *
    `) as PropertyRow[];

    return rows[0] ? mapRow(rows[0]) : null;
  }

  async delete(id: string): Promise<boolean> {
    const sql = getDb();
    const rows = (await sql`
      DELETE FROM properties
      WHERE id = ${id}
      RETURNING id
    `) as { id: string }[];
    return rows.length > 0;
  }
}
