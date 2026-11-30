/** Sonde de disponibilité (orchestrateur, équilibreur de charge). */
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ status: "ok" });
}
