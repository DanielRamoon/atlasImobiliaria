import { CheckAuthUseCase } from "@/application/use-cases/check-auth";
import { CreatePropertyUseCase } from "@/application/use-cases/create-property";
import { DeletePropertyUseCase } from "@/application/use-cases/delete-property";
import { EnsureAdminUseCase } from "@/application/use-cases/ensure-admin";
import { GetPropertyByIdUseCase } from "@/application/use-cases/get-property-by-id";
import { ListPropertiesUseCase } from "@/application/use-cases/list-properties";
import { LoginAdminUseCase } from "@/application/use-cases/login-admin";
import { UpdatePropertyUseCase } from "@/application/use-cases/update-property";
import {
  CookieAuthGateway,
  CryptoIdGenerator,
  SystemClock,
} from "@/infrastructure/auth/cookie-auth-gateway";
import { createPropertyRepository } from "@/infrastructure/persistence/create-property-repository";

export function createContainer() {
  const propertyRepository = createPropertyRepository();
  const authGateway = new CookieAuthGateway();
  const idGenerator = new CryptoIdGenerator();
  const clock = new SystemClock();

  return {
    listProperties: new ListPropertiesUseCase(propertyRepository),
    getPropertyById: new GetPropertyByIdUseCase(propertyRepository),
    createProperty: new CreatePropertyUseCase(
      propertyRepository,
      idGenerator,
      clock,
    ),
    updateProperty: new UpdatePropertyUseCase(propertyRepository),
    deleteProperty: new DeletePropertyUseCase(propertyRepository),
    loginAdmin: new LoginAdminUseCase(authGateway),
    checkAuth: new CheckAuthUseCase(authGateway),
    ensureAdmin: new EnsureAdminUseCase(authGateway),
  };
}

export type AppContainer = ReturnType<typeof createContainer>;

let cached: AppContainer | null = null;

export function getContainer(): AppContainer {
  if (!cached) {
    cached = createContainer();
  }
  return cached;
}
