import { Property, PropertyInput } from "@/domain/entities/property";

export interface IPropertyRepository {
  findAll(): Promise<Property[]>;
  findById(id: string): Promise<Property | null>;
  create(input: PropertyInput, id: string, createdAt: string): Promise<Property>;
  update(id: string, input: PropertyInput): Promise<Property | null>;
  delete(id: string): Promise<boolean>;
}
