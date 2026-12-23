import { isEventData } from "@/lib/journey";

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") !== "same-origin") {
    return new Response(null, { status: 403 });
  }
  if (
    request.headers.get("content-type") !== "application/json" ||
    Number(request.headers.get("content-length") ?? Infinity) > 512
  ) {
    return new Response(null, { status: 400 });
  }
  const event: unknown = await request.json().catch(() => null);
  if (!isEventData(event)) return new Response(null, { status: 400 });
  console.info("baxhen.journey", JSON.stringify(event));
  return new Response(null, { status: 204 });
}
