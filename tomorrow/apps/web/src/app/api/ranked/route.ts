import { loadFrontPage } from "@/lib/live/frontpage";

export const dynamic = "force-dynamic";

// The ranked front page as data, including every score component, so the
// ranking can be inspected and audited.
export async function GET() {
  const result = await loadFrontPage();
  return Response.json(result, { status: result.ok ? 200 : 502 });
}
