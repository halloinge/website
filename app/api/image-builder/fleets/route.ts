import { fleets } from '@/lib/image-builder/balena';
import { endpoint, json, session } from '@/lib/image-builder/http';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET() { return endpoint(async () => json({ fleets: await fleets((await session()).token) })); }
