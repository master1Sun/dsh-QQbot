/** 设置界面 RPC 通道（前缀 /qqbot-settings）。 */
import type { WebRoute, WebUpgradeRoute } from "@deepseek-ai/dsh-host-webserver";

/** 与前端 `RPC_CHANNEL` 保持一致。 */
export const RPC_CHANNEL = "/qqbot-settings";

/** 端点段：字母数字与 `_$.-`，对应 dsh 的 ENDPOINT_SEGMENT_PATTERN。 */
const ENDPOINT_SEGMENT_PATTERN = /^[A-Za-z0-9_$.-]+$/;

/** 请求体上限。 */
const MAX_RPC_BODY_BYTES = 1024 * 1024;

/** 客户端请求信封（对应 dsh 的 clientRequestSchema）。 */
interface ClientRequestEnvelope {
  type: "client-request";
  rpcId: string;
  method: string;
  payload?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readEnvelope(body: unknown): ClientRequestEnvelope | undefined {
  if (!isRecord(body)) return undefined;
  if (body.type !== "client-request") return undefined;
  if (typeof body.rpcId !== "string" || body.rpcId === "") return undefined;
  if (typeof body.method !== "string" || body.method === "") return undefined;
  return { type: "client-request", rpcId: body.rpcId, method: body.method, payload: body.payload };
}

/** `/qqbot-settings/<endpoint>` → `<endpoint>`；不合法返回 undefined。 */
function endpointFromPath(channel: string, pathname: string): string | undefined {
  if (!pathname.startsWith(`${channel}/`)) return undefined;
  const endpoint = pathname.slice(channel.length + 1);
  const segments = endpoint.split("/");
  if (segments.some((segment) => segment === "" || segment === "." || segment === ".." || !ENDPOINT_SEGMENT_PATTERN.test(segment))) {
    return undefined;
  }
  return endpoint;
}

function serverResponse(rpcId: string, result: unknown): Response {
  return Response.json({ type: "server-response", rpcId, result });
}

function failure(rpcId: string, code: string, message: string): Response {
  return serverResponse(rpcId, { ok: false, error: { code, message, details: {} } });
}

export interface RpcChannelOptions {
  ctx: {
    inject(names: readonly string[], callback: (subCtx: unknown) => unknown): unknown;
  };
  /** RPC 分发：endpoint → 结果。 */
  dispatch(endpoint: string, payload: Record<string, unknown>): Promise<unknown>;
  /** `<channel>/events` 的 WebSocket 接管回调，未提供时不注册升级路由。 */
  onWsUpgrade?: (req: import("node:http").IncomingMessage, socket: import("node:stream").Duplex, head: Buffer) => void;
}

class BodyTooLargeError extends Error {}

/** 读取完整请求体。 */
async function readRawBody(req: import("node:http").IncomingMessage): Promise<Buffer> {
  const declared = Number(req.headers["content-length"]);
  if (Number.isSafeInteger(declared) && declared > MAX_RPC_BODY_BYTES) {
    req.resume();
    throw new BodyTooLargeError("rpc body too large");
  }
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk as string);
    size += buf.length;
    if (size > MAX_RPC_BODY_BYTES) {
      req.resume();
      throw new BodyTooLargeError("rpc body too large");
    }
    chunks.push(buf);
  }
  return Buffer.concat(chunks, size);
}

/** 注册设置界面 RPC 通道。 */
export function registerRpcChannel({ ctx, dispatch, onWsUpgrade }: RpcChannelOptions): void {
  ctx.inject(["webServer"], (webCtxUnknown) => {
    const webCtx = webCtxUnknown as {
      webServer: {
        register(route: WebRoute): () => void;
        registerUpgrade(route: WebUpgradeRoute): () => void;
      };
      effect(callback: () => unknown, label?: string): unknown;
    };
    const route: WebRoute = {
      kind: "prefix",
      path: RPC_CHANNEL,
      handler: async (req, res) => {
        const endpoint = endpointFromPath(RPC_CHANNEL, new URL(req.url ?? "/", "http://localhost").pathname);
        const method = (req.method ?? "GET").toUpperCase();
        if (method !== "POST" || endpoint === undefined) {
          res.writeHead(404);
          res.end("not found");
          return;
        }
        const contentType = String(req.headers["content-type"] ?? "").split(";", 1)[0]?.trim().toLowerCase();
        if (contentType !== "application/json") {
          res.writeHead(415);
          res.end("content type must be application/json");
          return;
        }

        let body: unknown;
        try {
          body = JSON.parse((await readRawBody(req)).toString("utf8"));
        } catch (error) {
          if (error instanceof BodyTooLargeError) {
            res.writeHead(413);
            res.end("rpc body too large");
            return;
          }
          res.writeHead(400);
          res.end("body is not JSON");
          return;
        }

        const envelope = readEnvelope(body);
        if (!envelope) {
          res.writeHead(400);
          res.end("invalid client-request message");
          return;
        }
        if (envelope.method !== endpoint) {
          await writeJson(res, failure(envelope.rpcId, "gateway/bad-request", `method ${JSON.stringify(envelope.method)} does not match endpoint ${JSON.stringify(endpoint)}`));
          return;
        }

        try {
          const result = await dispatch(endpoint, isRecord(envelope.payload) ? envelope.payload : {});
          await writeJson(res, serverResponse(envelope.rpcId, result));
        } catch (error) {
          res.writeHead(500);
          res.end(`handler failure: ${String(error)}`);
        }
      },
    };

    webCtx.effect(() => webCtx.webServer.register(route), `dsh-qqbot: ${RPC_CHANNEL} rpc channel`);

    if (!onWsUpgrade) return;
    const upgradeRoute: WebUpgradeRoute = {
      path: `${RPC_CHANNEL}/events`,
      handler: (req, socket, head) => {
        onWsUpgrade(req, socket, head);
      },
    };
    webCtx.effect(() => {
      try {
        return webCtx.webServer.registerUpgrade(upgradeRoute);
      } catch (error) {
        // 路径重复（热重载旧路由未回收）等情况：仅失去跨进程推送，不影响 RPC。
        console?.warn?.(`[dsh-qqbot] WebSocket 端点注册失败，面板显隐仅依赖设置页动作: ${String(error)}`);
        return () => { /* 未注册成功，无需回收 */ };
      }
    }, `dsh-qqbot: ${RPC_CHANNEL} events websocket`);
  });
}

async function writeJson(res: import("node:http").ServerResponse, response: Response): Promise<void> {
  const buffer = Buffer.from(await response.arrayBuffer());
  const headers: Record<string, string> = {};
  response.headers.forEach((value, key) => {
    headers[key] = value;
  });
  res.writeHead(response.status, headers);
  res.end(buffer);
}
