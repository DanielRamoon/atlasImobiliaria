import { UnauthorizedError } from "@/domain/errors/app-error";
import { IAuthGateway } from "@/domain/services/ports";

export class LoginAdminUseCase {
  constructor(private readonly auth: IAuthGateway) {}

  async execute(password: string): Promise<void> {
    if (!this.auth.verifyPassword(password)) {
      throw new UnauthorizedError("Senha incorreta");
    }
  }
}
