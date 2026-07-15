import { NextRequest, NextResponse } from "next/server";
import { getContainer } from "@/infrastructure/composition/container";
import { ADMIN_COOKIE } from "@/infrastructure/auth/cookie-auth-gateway";
import { toErrorResponse } from "@/infrastructure/http/to-error-response";

export async function GET() {
  try {
    const { checkAuth } = getContainer();
    const authenticated = await checkAuth.execute();
    return NextResponse.json({ authenticated });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const { loginAdmin } = getContainer();
    const body = await request.json();
    const password = String(body.password ?? "");
    await loginAdmin.execute(password);

    const response = NextResponse.json({ success: true });
    response.cookies.set(ADMIN_COOKIE, "1", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
