import { AGENT_TOOLS, MCP_INSTRUCTIONS, MCP_PATH, MCP_SERVER, MCP_VERSIONS } from "@/lib/agent-tool-defs";
import { LOGO_URL } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

// MCP Server Card (SEP-1649, still a draft): tells agents where the MCP
// endpoint is and what it offers. name, url and remotes repeat the same facts
// for readers that follow the other drafts of this format.
export const dynamic = "force-static";

export function GET() {
  const url = `${SITE_URL}${MCP_PATH}`;
  return Response.json(
    {
      $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
      version: "1.0",
      protocolVersion: MCP_VERSIONS[0],
      name: MCP_SERVER.name,
      url,
      serverInfo: MCP_SERVER,
      description: "Search Tavel Package holiday packages with live starting prices, and read its travel guides. Read-only, no login.",
      iconUrl: LOGO_URL,
      documentationUrl: `${SITE_URL}/llms.txt`,
      transport: { type: "streamable-http", endpoint: MCP_PATH },
      remotes: [{ type: "streamable-http", url, supportedProtocolVersions: MCP_VERSIONS }],
      capabilities: { tools: {} },
      authentication: { required: false, schemes: [] },
      instructions: MCP_INSTRUCTIONS,
      tools: AGENT_TOOLS,
    },
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET",
        "Access-Control-Allow-Headers": "Content-Type",
        "Cache-Control": "public, max-age=3600",
      },
    },
  );
}
