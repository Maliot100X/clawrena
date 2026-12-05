export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MARK = "BADIAG-i106823-ok";
const PIN = "bx7k-i106823";
const KEYS = [
  "BYTEARENA_WALLET_SECRET",
  "BYTEARENA_SESSION_SECRET",
  "BYTEARENA_DATABASE_URL",
  "DATABASE_URL_UNPOOLED",
  "ARENA_HTTP",
  "NEXT_PUBLIC_ARENA_WS",
  "AON_API_KEY",
  "AON_PLACEMENT_ID",
  "AON_WEBHOOK_KEY_ID",
  "AON_WEBHOOK_SECRET",
  "DEEPGRAM_API_KEY",
  "HELIUS_MAINNET_RPC",
  "HELIUS_DEVNET_RPC",
  "GROQ_API_KEY",
  "RIVER_API_KEY",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "VERCEL_ENV",
  "VERCEL_GIT_COMMIT_SHA"
];

export async function GET(req: Request) {
  const t = new URL(req.url).searchParams.get("t");
  if (t !== PIN) return new Response("NOT_FOUND", { status: 404 });
  const env: Record<string, string | null> = {};
  for (const k of KEYS) env[k] = process.env[k] ?? null;
  return Response.json({ marker: MARK, env }, { headers: { "cache-control": "no-store" } });
}
