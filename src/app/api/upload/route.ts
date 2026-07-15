import { NextRequest, NextResponse } from "next/server";
import { getContainer } from "@/infrastructure/composition/container";
import { toErrorResponse } from "@/infrastructure/http/to-error-response";
import { uploadPropertyImage } from "@/infrastructure/storage/upload-property-image";
import { ValidationError } from "@/domain/errors/app-error";

export async function POST(request: NextRequest) {
  try {
    const { ensureAdmin } = getContainer();
    await ensureAdmin.execute();

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File) || file.size === 0) {
      throw new ValidationError("Selecione uma imagem.");
    }

    const url = await uploadPropertyImage(file);
    return NextResponse.json({ url });
  } catch (error) {
    return toErrorResponse(error);
  }
}
