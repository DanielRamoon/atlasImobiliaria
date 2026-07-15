import { Property, PropertyInput } from "@/domain/entities/property";
import { IPropertyRepository } from "@/domain/repositories/property-repository";
import { IClock, IIdGenerator } from "@/domain/services/ports";
import { parsePropertyInput } from "@/application/validators/parse-property-input";

export class CreatePropertyUseCase {
  constructor(
    private readonly properties: IPropertyRepository,
    private readonly ids: IIdGenerator,
    private readonly clock: IClock,
  ) {}

  async execute(rawInput: unknown): Promise<Property> {
    const input: PropertyInput = parsePropertyInput(rawInput);
    return this.properties.create(input, this.ids.generate(), this.clock.nowIso());
  }
}
