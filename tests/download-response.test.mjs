import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { statSync, readFileSync } from "node:fs";
import { downloadResponse } from "../lib/download-response.ts";

const path = fileURLToPath(import.meta.url);
const { size, mtimeMs: mtime } = statSync(path);
const content = readFileSync(path, "utf8");
const fixture = { path, size, mtime };
const request = (headers, method = "GET", file = fixture) =>
  downloadResponse(new Request("http://localhost/download", { method, headers }), file, "app.apk", "application/vnd.android.package-archive");

test("missing releases yield 404 and HEAD returns attachment metadata without opening a stream", () => {
  assert.equal(request({}, "GET", null).status, 404);
  const head = request({}, "HEAD");
  assert.equal(head.status, 200);
  assert.equal(head.body, null);
  assert.equal(head.headers.get("content-length"), String(size));
  assert.equal(head.headers.get("content-disposition"), 'attachment; filename="app.apk"');
  assert.equal(head.headers.get("content-type"), "application/vnd.android.package-archive");
});

test("downloads resume at the requested offset and reject invalid ranges", async () => {
  const etag = request({}, "HEAD").headers.get("etag");
  const part = request({ Range: "bytes=4-17", "If-Range": etag });
  assert.equal(part.status, 206);
  assert.equal(part.headers.get("content-range"), "bytes 4-17/" + size);
  assert.equal(await part.text(), content.slice(4, 18));
  assert.equal(await request({ Range: "bytes=-7" }).text(), content.slice(-7));
  assert.equal(await request({ Range: "bytes=6-", "If-Range": '"previous"' }).text(), content);
  for (const range of ["bytes=-0", "bytes=3-1", "bytes=" + size + "-", "bytes=1-3,5-7"]) {
    assert.equal(request({ Range: range }).status, 416);
  }
});
