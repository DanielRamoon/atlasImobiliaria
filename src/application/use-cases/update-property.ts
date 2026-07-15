import { Property } from "@/domain/entities/property";
import { NotFoundError } from "@/domain/errors/app-error";
import { IPropertyRepository } from "@/domain/repositories/property-repository";
import { parsePropertyInput } from "@/application/validators/parse-property-input";

export class UpdatePropertyUseCase {
  constructor(private readonly properties: IPropertyRepository) {}

  async execute(id: string, rawInput: unknown): Promise<Property> {
    const input = parsePropertyInput(rawInput);
    const updated = await this.properties.update(id, input);
    if (!updated) {
      throw new NotFoundError("Imóvel não encontrado");
    }
    return updated;
  }
}
