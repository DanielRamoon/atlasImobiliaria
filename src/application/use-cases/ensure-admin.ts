import { UnauthorizedError } from "@/domain/errors/app-error";
import { IAuthGateway } from "@/domain/services/ports";

export class EnsureAdminUseCase {
  constructor(private readonly auth: IAuthGateway) {}

  async execute(): Promise<void> {
    if (!(await this.auth.isAuthenticated())) {
      throw new UnauthorizedError();
    }
  }
}
