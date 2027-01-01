import { NextRequest } from "next/server";
import { AGENT_TOOLS, MCP_INSTRUCTIONS, MCP_SERVER, MCP_VERSIONS } from "@/lib/agent-tool-defs";
import { isAgentTool, runAgentTool, ToolInputError } from "@/lib/agent-tools";
import { clientIp, hit } from "@/lib/rateLimit";

// MCP server (Streamable HTTP, no sessions): each POST is one JSON-RPC message
// and gets one JSON reply. Written by hand because it is four methods.
//
// Any website may call it: it has no login, reads no cookies and returns only
// what the public pages already show, so there is nothing for a foreign
// Origin to borrow.
export const dynamic = "force-dynamic";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id",
  "Cache-Control": "no-store",
};
const MAX_BODY = 32_000;

type Id = string | number | null;
const reply = (body: unknown, status = 200, extra = {}) => Response.json(body, { status, headers: { ...CORS, ...extra } });
const fail = (id: Id, code: number, message: string, status = 200, extra = {}) =>
  reply({ jsonrpc: "2.0", id, error: { code, message } }, status, extra);

export async function POST(req: NextRequest) {
  if (!hit(`mcp:${clientIp(req)}`, 60, 60_000)) return fail(null, -32000, "Too many requests. Try again in a minute.", 429, { "Retry-After": "60" });
  const asked = req.headers.get("mcp-protocol-version");
  if (asked && !MCP_VERSIONS.includes(asked)) return fail(null, -32000, `Unsupported protocol version. Supported: ${MCP_VERSIONS.join(", ")}`, 400);

  const raw = await req.text();
  if (raw.length > MAX_BODY) return fail(null, -32600, "Request too large", 413);
  let msg: { jsonrpc?: unknown; id?: unknown; method?: unknown; params?: Record<string, unknown> };
  try {
    msg = JSON.parse(raw);
  } catch {
    return fail(null, -32700, "Parse error", 400);
  }
  if (!msg || typeof msg !== "object" || Array.isArray(msg) || msg.jsonrpc !== "2.0") return fail(null, -32600, "Send one JSON-RPC 2.0 message", 400);
  // Notifications and responses need no answer.
  if (typeof msg.method !== "string" || msg.id === undefined) return new Response(null, { status: 202, headers: CORS });
  if (typeof msg.id !== "string" && typeof msg.id !== "number") return fail(null, -32600, "id must be a string or a number", 400);

  const id = msg.id;
  const ok = (result: unknown) => reply({ jsonrpc: "2.0", id, result });
  switch (msg.method) {
    case "initialize": {
      const v = msg.params?.protocolVersion;
      return ok({
        protocolVersion: typeof v === "string" && MCP_VERSIONS.includes(v) ? v : MCP_VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: MCP_SERVER,
        instructions: MCP_INSTRUCTIONS,
      });
    }
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: AGENT_TOOLS });
    case "tools/call": {
      const name = msg.params?.name;
      if (!isAgentTool(name)) return fail(id, -32602, "Unknown tool");
      try {
        return ok({ content: [{ type: "text", text: await runAgentTool(name, msg.params?.arguments) }] });
      } catch (e) {
        if (!(e instanceof ToolInputError)) console.error("[mcp]", name, e);
        const text = e instanceof ToolInputError ? e.message : "This is not available right now. Try again shortly.";
        return ok({ content: [{ type: "text", text }], isError: true });
      }
    }
    default:
      return fail(id, -32601, "Method not found");
  }
}

// No server-to-client stream here; the spec's answer to GET is then 405.
export const GET = () => new Response("This is an MCP endpoint: send JSON-RPC messages with POST.\n", { status: 405, headers: { ...CORS, Allow: "POST, OPTIONS" } });
export const OPTIONS = () => new Response(null, { status: 204, headers: CORS });
