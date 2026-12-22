import { NextResponse, type NextRequest } from "next/server";
import { isLanguage, preferenceCookie } from "./lib/home-language";

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const choices = request.nextUrl.searchParams.getAll("lang");
  const [choice] = choices;
  if (
    choices.length === 1 &&
    isLanguage(choice) &&
    request.cookies.get(preferenceCookie)?.value !== choice
  ) {
    response.cookies.set(preferenceCookie, choice, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
      httpOnly: true,
    });
  }
  return response;
}

export const config = { matcher: ["/", "/portfolio"] };
