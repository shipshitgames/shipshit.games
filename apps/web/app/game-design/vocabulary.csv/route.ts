import { buildCsv } from "@/lib/game-design/export";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildCsv(), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="game-design-vocabulary.csv"',
    },
  });
}
