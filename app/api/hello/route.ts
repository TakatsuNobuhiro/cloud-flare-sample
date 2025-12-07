// Next.js App Router の Route Handler
// Cloudflare Workers環境で動作するシンプルなAPI

export const runtime = 'edge'; // Cloudflare Workers環境で実行

export async function GET() {
  return Response.json({
    message: 'Hello from Cloudflare Workers!',
    timestamp: new Date().toISOString(),
    environment: 'Cloudflare Edge',
  });
}
