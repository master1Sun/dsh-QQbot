import { test } from "node:test";
import assert from "node:assert/strict";
import { Readable } from "node:stream";
import { registerRpcChannel } from "../src/host/admin/rpc-channel.js";

function captureRoute() {
  let route: any;
  const ctx = {
    inject(_names: readonly string[], cb: (subCtx: unknown) => unknown) {
      cb({
        webServer: {
          register(r: unknown) { route = r; return () => {}; },
          registerUpgrade() { return () => {}; },
        },
        effect(fn: () => unknown) { return fn(); },
      });
    },
  };
  registerRpcChannel({ ctx, dispatch: async () => ({ ok: true }) });
  return route;
}

function mockReq(body: Buffer, declaredLength?: number): any {
  const req = Readable.from([body]) as any;
  req.method = "POST";
  req.url = "/qqbot-settings/status";
  req.headers = {
    "content-type": "application/json",
    ...(declaredLength !== undefined ? { "content-length": String(declaredLength) } : {}),
  };
  return req;
}

function mockRes(): { res: any; status: number; text: string; done: Promise<void> } {
  let status = 0;
  let text = "";
  let resolveDone!: () => void;
  const done = new Promise<void>((r) => { resolveDone = r; });
  const res = {
    writeHead(s: number) { status = s; },
    end(t?: string) { text = t ?? ""; resolveDone(); },
  };
  return { res, get status() { return status; }, get text() { return text; }, done };
}

test("RPC 通道：请求体超过上限返回 413", async () => {
  const route = captureRoute();
  const r = mockRes();
  await route.handler(mockReq(Buffer.from("{}"), 1024 * 1024 + 1), r.res);
  await r.done;
  assert.equal(r.status, 413);
});

test("RPC 通道：合法请求正常分发", async () => {
  const route = captureRoute();
  const body = Buffer.from(JSON.stringify({ type: "client-request", rpcId: "1", method: "status" }));
  const r = mockRes();
  await route.handler(mockReq(body, body.length), r.res);
  await r.done;
  assert.equal(r.status, 200);
});
