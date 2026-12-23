import { NextResponse, type NextRequest } from "next/server";
import {
  isLanguage,
  languageHeader,
  preferenceCookie,
  resolveLanguage,
} from "./lib/home-language";

export function proxy(request: NextRequest) {
  const choices = request.nextUrl.searchParams.getAll("lang");
  const choice = choices.length === 1 ? choices[0] : undefined;
  const preference = request.cookies.get(preferenceCookie)?.value;
  const headers = new Headers(request.headers);
  headers.set(
    languageHeader,
    resolveLanguage(choice, preference, headers.get("accept-language")),
  );
  const response = NextResponse.next({ request: { headers } });
  if (isLanguage(choice) && preference !== choice) {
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
