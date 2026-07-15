import { Property } from "@/domain/entities/property";
import { IPropertyRepository } from "@/domain/repositories/property-repository";

export class ListPropertiesUseCase {
  constructor(private readonly properties: IPropertyRepository) {}

  async execute(): Promise<Property[]> {
    return this.properties.findAll();
  }
}
