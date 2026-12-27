import { setTimeout as sleep } from 'node:timers/promises';

// Retry only read-only checks; never repeat a deployment or image mutation.
export async function inspectImages(
  run: (args: string[]) => Promise<string>,
  images: { tag: string; id?: string }[],
  wait: () => Promise<unknown> = () => sleep(2000),
) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      for (const image of images) {
        const [info] = JSON.parse(await run(['image', 'inspect', image.tag]));
        if (!info || info.Architecture !== 'amd64' || (image.id && info.Id !== image.id)) throw Error('prebuiltMismatch');
      }
      return;
    } catch (error) {
      if (error instanceof Error && ['cancelled', 'prebuiltMismatch'].includes(error.message)) throw error;
      if (attempt === 2) throw Error('dockerUnavailable', { cause: error });
      await wait();
    }
  }
}
