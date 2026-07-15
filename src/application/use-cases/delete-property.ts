import { NotFoundError } from "@/domain/errors/app-error";
import { IPropertyRepository } from "@/domain/repositories/property-repository";

export class DeletePropertyUseCase {
  constructor(private readonly properties: IPropertyRepository) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.properties.delete(id);
    if (!deleted) {
      throw new NotFoundError("Imóvel não encontrado");
    }
  }
}
