import { IAuthGateway } from "@/domain/services/ports";

export class CheckAuthUseCase {
  constructor(private readonly auth: IAuthGateway) {}

  async execute(): Promise<boolean> {
    return this.auth.isAuthenticated();
  }
}
