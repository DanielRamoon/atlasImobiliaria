import { NextResponse } from "next/server";
import { AppError } from "@/domain/errors/app-error";

const STATUS_BY_CODE = {
  VALIDATION: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
} as const;

export function toErrorResponse(error: unknown): NextResponse {
  if (error instanceof AppError) {
    return NextResponse.json(
      { error: error.message },
      { status: STATUS_BY_CODE[error.code] },
    );
  }

  console.error(error);
  return NextResponse.json({ error: "Erro interno" }, { status: 500 });
}
