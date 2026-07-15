export interface IAuthGateway {
  isAuthenticated(): Promise<boolean>;
  verifyPassword(password: string): boolean;
}

export interface IIdGenerator {
  generate(): string;
}

export interface IClock {
  nowIso(): string;
}
