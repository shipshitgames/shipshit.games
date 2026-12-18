import { buildWorkbook } from "@/lib/game-design/export";

export const dynamic = "force-static";

export async function GET() {
  return new Response(new Uint8Array(await buildWorkbook()), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="game-design-vocabulary.xlsx"',
    },
  });
}
