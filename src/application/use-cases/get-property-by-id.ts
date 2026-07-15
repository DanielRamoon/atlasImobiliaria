import { Property } from "@/domain/entities/property";
import { NotFoundError } from "@/domain/errors/app-error";
import { IPropertyRepository } from "@/domain/repositories/property-repository";

export class GetPropertyByIdUseCase {
  constructor(private readonly properties: IPropertyRepository) {}

  async execute(id: string): Promise<Property> {
    const property = await this.properties.findById(id);
    if (!property) {
      throw new NotFoundError("Imóvel não encontrado");
    }
    return property;
  }
}
