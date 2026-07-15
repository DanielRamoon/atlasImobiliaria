export class AppError extends Error {
  constructor(
    message: string,
    readonly code: "VALIDATION" | "UNAUTHORIZED" | "NOT_FOUND",
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class ValidationError extends AppError {
  constructor(message = "Dados inválidos") {
    super(message, "VALIDATION");
    this.name = "ValidationError";
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Não autorizado") {
    super(message, "UNAUTHORIZED");
    this.name = "UnauthorizedError";
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Recurso não encontrado") {
    super(message, "NOT_FOUND");
    this.name = "NotFoundError";
  }
}
