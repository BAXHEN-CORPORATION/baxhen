import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  const choice =
    request.nextUrl.pathname === "/"
      ? request.nextUrl.searchParams.get("lang")
      : null;
  const explicit = choice === "pt" || choice === "en";
  if (
    !request.cookies.has("lang") ||
    (explicit && request.cookies.get("lang")?.value !== choice)
  ) {
    const acceptLanguage = request.headers.get("accept-language") ?? "";
    const prefersPortuguese = /^pt\b|pt-[A-Z]{2}/i.test(
      acceptLanguage.split(",")[0]?.trim() ?? "",
    );
    const lang = explicit ? choice : prefersPortuguese ? "pt" : "en";

    response.cookies.set("lang", lang, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365, // 1 year
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  matcher: "/((?!_next|api|audios|images|favicon).*)",
};
