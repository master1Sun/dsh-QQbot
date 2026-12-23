/** 常见 QQ 平台错误码 → 中英文可读说明。 */
export const QQ_ERROR_HINTS: Readonly<Record<string, { zh: string; en: string }>> = Object.freeze({
  "40034105": { zh: "主动消息权限受限或已达平台限额", en: "Proactive message permission denied or platform quota reached" },
  "40034141": { zh: "图片转存失败，请检查图片链接是否可公开访问", en: "Image transfer failed; check that the image URL is publicly accessible" },
  "40034004": { zh: "富媒体资源转存失败，请更换图片或文件后重试", en: "Rich media transfer failed; try another image or file" },
  "40093006": { zh: "素材上传参数错误（常见原因：图片尺寸/格式不符或文件过大，请压缩或换 PNG/JPG 后重试）", en: "Invalid upload parameters (check image size/format or file size; compress or use PNG/JPG)" },
  "40103004": { zh: "目标用户是群主或管理员，机器人无权禁言", en: "Target is the group owner or an admin; bot cannot mute them" },
  "40102002": { zh: "机器人缺少该接口权限，请到 QQ 开放平台申请开通", en: "Bot lacks permission for this API; enable it in QQ Open Platform" },
  "11241": { zh: "机器人缺少该接口权限，请到 QQ 开放平台申请开通", en: "Bot lacks permission for this API; enable it in QQ Open Platform" },
  "304003": { zh: "Markdown 模板未审核通过或不支持该消息类型", en: "Markdown template not approved or unsupported for this message type" },
  "304024": { zh: "Markdown 内容包含平台不支持的格式或链接", en: "Markdown contains unsupported formatting or links" },
});

/** 从平台错误对象或错误文案中提取错误码字符串。 */
export function extractQqErrorCode(err: unknown): string {
  if (err && typeof err === "object") {
    const rec = err as Record<string, unknown>;
    if (rec.code !== undefined && rec.code !== null && String(rec.code) !== "") return String(rec.code);
    const inner = rec.data;
    if (inner && typeof inner === "object" && (inner as Record<string, unknown>).code !== undefined) {
      return String((inner as Record<string, unknown>).code);
    }
  }
  const msg = err instanceof Error ? err.message : typeof err === "string" ? err : "";
  const m = msg.match(/\b(4\d{7}|11241|304\d{3})\b/);
  return m ? m[1] : "";
}

/** 从平台响应对象里取出平台 message 字段。 */
function platformMessage(payload: unknown): string {
  if (!payload || typeof payload !== "object") return "";
  const rec = payload as Record<string, unknown>;
  for (const key of ["message", "msg", "error_description", "errmsg"]) {
    if (typeof rec[key] === "string" && rec[key].trim()) return String(rec[key]).trim();
  }
  if (rec.data && typeof rec.data === "object") return platformMessage(rec.data);
  return "";
}

/** 把平台错误响应整理为可读的中文错误消息（不拼原始 JSON）。 */
export function formatQqApiErrorZh(label: string, payload: unknown, httpStatus?: number): string {
  const code = extractQqErrorCode(payload);
  const hint = code ? QQ_ERROR_HINTS[code]?.zh : undefined;
  const pmsg = platformMessage(payload);
  const httpPart = httpStatus !== undefined ? ` (HTTP ${httpStatus})` : "";
  const codePart = code ? ` [错误码 ${code}]` : "";
  const detail = hint ?? (pmsg ? pmsg.slice(0, 120) : "平台未返回有效结果");
  return `${label}失败${httpPart}${codePart}：${detail}`;
}
