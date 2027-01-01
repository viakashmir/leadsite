"use client";

import { useEffect } from "react";
import { AGENT_TOOLS, MCP_PATH } from "@/lib/agent-tool-defs";

// Gives AI agents working inside the visitor's browser the same read-only
// tools as the MCP server, which does the work. Does nothing in browsers
// without WebMCP, which today is nearly all of them.
//
// The API has had three homes: window.toolManager (latest draft, different
// shape), document.modelContext (Chrome) and navigator.modelContext (first
// version, still what most checkers look for). Each one present is used.
type ToolContext = { registerTool: (tool: object, options?: object) => unknown };

async function callTool(name: string, args: unknown, signal?: AbortSignal): Promise<string> {
  const res = await fetch(MCP_PATH, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args ?? {} } }),
    signal,
  });
  const body = await res.json();
  const text: string = body.result?.content?.[0]?.text ?? body.error?.message ?? "No answer";
  if (body.error || body.result?.isError) throw new Error(text);
  return text;
}

export default function WebMcp() {
  useEffect(() => {
    const at = (o: unknown, key: string) => (o as Record<string, ToolContext | undefined>)[key];
    const stop = new AbortController();
    // A rejected or refused registration must never break the page.
    const register = (ctx: ToolContext, tool: object) => {
      try {
        Promise.resolve(ctx.registerTool(tool, { signal: stop.signal })).catch(() => {});
      } catch {}
    };

    const contexts = new Set([at(document, "modelContext"), at(navigator, "modelContext")]);
    for (const ctx of contexts) {
      if (typeof ctx?.registerTool !== "function") continue;
      for (const t of AGENT_TOOLS)
        register(ctx, {
          name: t.name,
          title: t.title,
          description: t.description,
          inputSchema: t.inputSchema,
          annotations: { readOnlyHint: true },
          execute: (args: unknown) => callTool(t.name, args),
        });
    }

    const manager = at(window, "toolManager");
    if (typeof manager?.registerTool === "function")
      for (const t of AGENT_TOOLS)
        register(manager, {
          name: t.name,
          naturalLanguageProperties: {
            title: t.title,
            description: t.description,
            inputSchema: t.inputSchema,
            outputSchema: { type: "string" },
            annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
          },
          execute: (args: unknown, options?: { signal?: AbortSignal }) => callTool(t.name, args, options?.signal),
          signal: stop.signal,
        });

    return () => stop.abort();
  }, []);
  return null;
}
