import { cookies } from 'next/headers';
import { BuilderError, COOKIE, getSession } from './core.ts';
export async function session() { return getSession((await cookies()).get(COOKIE)?.value); }
export function json(value: unknown, status = 200) { return Response.json(value, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } }); }
export async function endpoint(fn: () => Promise<Response>) { try { return await fn(); } catch (error) { return json({ error: error instanceof BuilderError ? error.code : 'serviceError' }, error instanceof BuilderError ? error.status : 502); } }
