'use client';
import { createOpenAPIPage } from 'fumadocs-openapi/ui';
import type { Document, HttpMethods } from 'fumadocs-openapi';
import schema from '@/public/openapi/companion.json';
const APIPage = createOpenAPIPage({ playground: { enabled: false }, generateTypeScriptDefinitions: false });
export default function APIReference({ path, method }: { path: string; method: HttpMethods }) {
  return <APIPage payload={{ bundled: schema as unknown as Document }} operations={[{ path, method }]} showTitle={false} showDescription={false} />;
}
