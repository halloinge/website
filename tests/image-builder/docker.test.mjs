import test from 'node:test';
import assert from 'node:assert/strict';
import { inspectImages } from '../../lib/image-builder/docker.ts';
const images = [{ tag: 'kiosk:test', id: 'expected' }];
const valid = JSON.stringify([{ Id: 'expected', Architecture: 'amd64' }]);
test('recovers a transient Docker inspection failure', async () => {
  let attempts = 0;
  await inspectImages(async () => { if (++attempts < 3) throw Error('Docker unavailable'); return valid; }, images, async () => {});
  assert.equal(attempts, 3);
});
test('persistent Docker failures have a server-specific error', async () => {
  let attempts = 0;
  await assert.rejects(inspectImages(async () => { attempts++; throw Error('exit 1'); }, images, async () => {}), /dockerUnavailable/);
  assert.equal(attempts, 3);
});
test('does not retry mismatched images or cancellation', async () => {
  for (const reason of ['prebuiltMismatch', 'cancelled']) {
    let attempts = 0;
    await assert.rejects(inspectImages(async () => { attempts++; if (reason === 'cancelled') throw Error(reason); return '[{"Id":"wrong","Architecture":"amd64"}]'; }, images, async () => {}), new RegExp(reason));
    assert.equal(attempts, 1);
  }
});

test('preserves the inspection failure for sanitized worker diagnostics', async () => {
  const cause = Object.assign(new Error('spawn docker ENOENT'), { code: 'ENOENT' });
  await assert.rejects(inspectImages(async () => { throw cause; }, images, async () => {}), error => {
    assert.equal(error.message, 'dockerUnavailable');
    assert.equal(error.cause, cause);
    return true;
  });
});
