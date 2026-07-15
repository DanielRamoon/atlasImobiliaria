import { promises as fs } from "fs";
import path from "path";
import { buildProperty, Property, PropertyInput } from "@/domain/entities/property";
import { IPropertyRepository } from "@/domain/repositories/property-repository";

export class JsonPropertyRepository implements IPropertyRepository {
  private readonly dataPath: string;

  constructor(dataPath = path.join(process.cwd(), "data", "properties.json")) {
    this.dataPath = dataPath;
  }

  private async ensureFile(): Promise<void> {
    try {
      await fs.access(this.dataPath);
    } catch {
      await fs.mkdir(path.dirname(this.dataPath), { recursive: true });
      await fs.writeFile(this.dataPath, "[]", "utf-8");
    }
  }

  private async readAll(): Promise<Property[]> {
    await this.ensureFile();
    const raw = await fs.readFile(this.dataPath, "utf-8");
    const parsed = JSON.parse(raw) as Property[];
    return parsed.map((property) => ({
      ...property,
      gallery: Array.isArray(property.gallery) ? property.gallery : [],
    }));
  }

  private async writeAll(properties: Property[]): Promise<void> {
    await fs.writeFile(this.dataPath, JSON.stringify(properties, null, 2), "utf-8");
  }

  async findAll(): Promise<Property[]> {
    const properties = await this.readAll();
    return properties.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }

  async findById(id: string): Promise<Property | null> {
    const properties = await this.readAll();
    return properties.find((p) => p.id === id) ?? null;
  }

  async create(
    input: PropertyInput,
    id: string,
    createdAt: string,
  ): Promise<Property> {
    const properties = await this.readAll();
    const property = buildProperty(input, id, createdAt);
    properties.unshift(property);
    await this.writeAll(properties);
    return property;
  }

  async update(id: string, input: PropertyInput): Promise<Property | null> {
    const properties = await this.readAll();
    const index = properties.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const updated: Property = { ...properties[index], ...input, id };
    properties[index] = updated;
    await this.writeAll(properties);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    const properties = await this.readAll();
    const next = properties.filter((p) => p.id !== id);
    if (next.length === properties.length) return false;
    await this.writeAll(next);
    return true;
  }
}
