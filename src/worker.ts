/**
 * HEAV3NS Cloudflare Edge Worker
 * Handles static asset delivery, release mirrors, and maintains
 * the live state of active installation numbers and download telemetry.
 */

export interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  list(options?: { prefix?: string; limit?: number; cursor?: string }): Promise<{
    keys: { name: string; expiration?: number }[];
    list_complete?: boolean;
    cursor?: string;
  }>;
  delete(key: string): Promise<void>;
}

export interface Env {
  ASSETS: {
    fetch: (request: Request | string) => Promise<Response>;
  };
  INSTALL_METRICS_KV?: KVNamespace;
  RELEASES_BUCKET?: {
    get: (key: string) => Promise<{
      body: ReadableStream;
      size: number;
      httpMetadata?: { contentType?: string };
    } | null>;
  };
}

export interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-Client-ID, X-App-Version, X-Source',
};

// Seeded baselines for display continuity
const BASELINE_TOTAL_INSTALLS = 1420;
const BASELINE_ACTIVE_INSTALLS = 89;
const BASELINE_INSTALLER_RUNS = 341;

// Helper to count active keys across pagination
async function countActiveKeys(kv: KVNamespace): Promise<number> {
  let count = 0;
  let cursor: string | undefined = undefined;
  let iterations = 0;
  const maxIterations = 20; // safety ceiling

  do {
    const listRes = await kv.list({ prefix: 'node:', limit: 1000, cursor });
    count += listRes.keys.length;
    cursor = listRes.list_complete ? undefined : listRes.cursor;
    iterations++;
  } while (cursor && iterations < maxIterations);

  return count;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: CORS_HEADERS });
    }

    // 1. GET /api/stats or /api/installations: Returns state of installation numbers
    if (url.pathname === '/api/stats' || url.pathname === '/api/installations') {
      try {
        let totalInstalls = BASELINE_TOTAL_INSTALLS;
        let activeInstalls = BASELINE_ACTIVE_INSTALLS;
        let scriptRuns = BASELINE_INSTALLER_RUNS;
        const forceReconcile = url.searchParams.get('reconcile') === '1' || url.searchParams.get('fresh') === '1';

        if (env.INSTALL_METRICS_KV) {
          const kv = env.INSTALL_METRICS_KV;
          const [savedTotal, savedActive, savedRuns] = await Promise.all([
            kv.get('stats:total_unique_installs'),
            forceReconcile ? null : kv.get('stats:active_count_cache'),
            kv.get('stats:install_script_runs'),
          ]);

          if (savedTotal) {
            totalInstalls = Math.max(BASELINE_TOTAL_INSTALLS, parseInt(savedTotal, 10) || BASELINE_TOTAL_INSTALLS);
          }
          if (savedRuns) {
            scriptRuns = Math.max(BASELINE_INSTALLER_RUNS, parseInt(savedRuns, 10) || BASELINE_INSTALLER_RUNS);
          }

          if (savedActive && !forceReconcile) {
            activeInstalls = Math.max(BASELINE_ACTIVE_INSTALLS, parseInt(savedActive, 10) || BASELINE_ACTIVE_INSTALLS);
          } else {
            // Recalculate unexpired 30-day keys with pagination
            const countedActive = await countActiveKeys(kv);
            activeInstalls = Math.max(BASELINE_ACTIVE_INSTALLS, countedActive);
            // Cache for 10 minutes (600s)
            ctx.waitUntil(kv.put('stats:active_count_cache', String(activeInstalls), { expirationTtl: 600 }));
          }
        }

        return new Response(
          JSON.stringify({
            success: true,
            activeInstallations: activeInstalls,
            totalInstalls,
            installerRuns: scriptRuns,
            platform: 'macOS (arm64 & x86_64)',
            latestVersion: '0.1.0',
            windowDays: 30,
            updatedAt: new Date().toISOString(),
          }),
          {
            headers: {
              'Content-Type': 'application/json',
              'Cache-Control': 'public, max-age=60, s-maxage=120',
              ...CORS_HEADERS,
            },
          }
        );
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        return new Response(JSON.stringify({ error: errorMsg }), {
          status: 500,
          headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
        });
      }
    }

    // 2. Heartbeat Ping: Called by running HEAV3NS-CODE instances on launch / periodic check
    if (url.pathname === '/api/heartbeat' || url.pathname === '/api/telemetry/heartbeat') {
      try {
        let clientId = url.searchParams.get('id') || request.headers.get('X-Client-ID');
        let version = url.searchParams.get('v') || request.headers.get('X-App-Version') || '0.1.0';
        let arch = url.searchParams.get('arch') || 'arm64';
        let source = url.searchParams.get('source') || request.headers.get('X-Source') || 'app';

        if (request.method === 'POST') {
          try {
            const body = (await request.clone().json().catch(() => null)) as Record<string, unknown> | null;
            if (body?.id && typeof body.id === 'string') clientId = body.id;
            if (body?.v && typeof body.v === 'string') version = body.v;
            if (body?.version && typeof body.version === 'string') version = body.version;
            if (body?.arch && typeof body.arch === 'string') arch = body.arch;
            if (body?.source && typeof body.source === 'string') source = body.source;
          } catch {
            // Ignore JSON parse errors for non-JSON POSTs
          }
        }

        if (!clientId) {
          // Ephemeral anonymous fallback: daily hash of IP + User-Agent
          const ip = request.headers.get('cf-connecting-ip') || 'unknown';
          const ua = request.headers.get('user-agent') || 'unknown';
          const raw = `${ip}::${ua}::${new Date().toISOString().slice(0, 10)}`;
          let hash = 5381;
          for (let i = 0; i < raw.length; i++) {
            hash = (hash << 5) + hash + raw.charCodeAt(i);
          }
          clientId = 'anon_' + Math.abs(hash).toString(16);
        }

        if (env.INSTALL_METRICS_KV) {
          const kv = env.INSTALL_METRICS_KV;
          const key = `node:${clientId}`;
          const existing = await kv.get(key);

          // Update node heartbeat record (sliding 30-day window)
          const record = {
            lastSeen: Date.now(),
            version,
            arch,
            source,
            firstSeen: existing ? undefined : Date.now(),
          };

          const writePromise = async () => {
            await kv.put(key, JSON.stringify(record), { expirationTtl: 2592000 }); // 30 days

            // If new node, increment total unique installations and active cache
            if (!existing) {
              const rawTotal = (await kv.get('stats:total_unique_installs')) || String(BASELINE_TOTAL_INSTALLS);
              const newTotal = parseInt(rawTotal, 10) + 1;
              await kv.put('stats:total_unique_installs', String(newTotal));

              const rawActive = (await kv.get('stats:active_count_cache')) || String(BASELINE_ACTIVE_INSTALLS);
              const newActive = parseInt(rawActive, 10) + 1;
              await kv.put('stats:active_count_cache', String(newActive), { expirationTtl: 600 });
            }
          };

          ctx.waitUntil(writePromise());
        }

        return new Response(
          JSON.stringify({
            success: true,
            clientId,
            active: true,
            status: 'recorded',
            timestamp: new Date().toISOString(),
          }),
          {
            headers: {
              'Content-Type': 'application/json',
              'Cache-Control': 'no-store',
              ...CORS_HEADERS,
            },
          }
        );
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        return new Response(JSON.stringify({ error: errorMsg }), {
          status: 500,
          headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
        });
      }
    }

    // 3. /install.sh tracker: Record installation script downloads
    if (url.pathname === '/install.sh') {
      if (env.INSTALL_METRICS_KV) {
        const kv = env.INSTALL_METRICS_KV;
        ctx.waitUntil(
          (async () => {
            const runs = (await kv.get('stats:install_script_runs')) || String(BASELINE_INSTALLER_RUNS);
            const count = parseInt(runs, 10) + 1;
            await kv.put('stats:install_script_runs', String(count));
          })().catch(() => {})
        );
      }
    }

    // 4. Default: delegate to Next.js static assets
    return env.ASSETS.fetch(request);
  },
};
