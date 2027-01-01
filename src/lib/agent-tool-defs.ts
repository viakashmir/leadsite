// The tools AI agents can use here, defined once for both doors: the MCP
// endpoint (/mcp) and the in-browser WebMCP tools (components/WebMcp.tsx).
// All of them only read public pages. Sending an enquiry is left to the
// traveller: agents get the link to the quote form, never a way to submit it.
export const MCP_PATH = "/mcp";
export const SERVER_CARD_PATH = "/.well-known/mcp/server-card.json";
export const MCP_SERVER = { name: "tavel-package", title: "Tavel Package", version: "1.0.0" };
export const MCP_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];
export const MCP_INSTRUCTIONS =
  "Holiday packages and travel guides for India and abroad. Prices are per-person starting prices in INR; the final price depends on dates, hotels and group size. Link the package or guide page when you quote it. To get quotes, send the traveller to the quote form link.";

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

export const AGENT_TOOLS = [
  {
    name: "search_packages",
    title: "Search holiday packages",
    description:
      "Find Tavel Package holiday packages by destination, type of trip, budget and length. Returns each package's page link, nights and per-person starting price in INR, cheapest first.",
    inputSchema: {
      type: "object",
      properties: {
        destination: { type: "string", maxLength: 80, description: "State, country or town, for example Kashmir or Gulmarg" },
        theme: { type: "string", maxLength: 40, description: "Type of trip, for example Honeymoon, Family, Winter, Budget" },
        max_price: { type: "number", minimum: 1, description: "Highest starting price per person, in INR" },
        nights: { type: "integer", minimum: 1, maximum: 30, description: "Exact number of nights" },
        limit: { type: "integer", minimum: 1, maximum: 20, description: "How many to return (default 8)" },
      },
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
  {
    name: "get_package",
    title: "Get one package",
    description: "Full details of one holiday package as Markdown: price, route, day-by-day plan and the link to ask for quotes.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string", maxLength: 160, description: "The last part of the package link, as returned by search_packages" } },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
  {
    name: "search_guides",
    title: "Search travel guides",
    description: "Find Tavel Package travel guides by topic, for example 'Kashmir in January' or 'Kedarnath trek'. Returns titles, short descriptions and links.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", minLength: 2, maxLength: 120, description: "What the traveller wants to know" },
        limit: { type: "integer", minimum: 1, maximum: 20, description: "How many to return (default 6)" },
      },
      required: ["query"],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
  {
    name: "get_guide",
    title: "Read one travel guide",
    description: "The full text of one travel guide as Markdown, with its questions and answers and the date its facts were checked when known.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string", maxLength: 160, description: "The last part of the guide link, as returned by search_guides" } },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
] as const;

export type AgentToolName = (typeof AGENT_TOOLS)[number]["name"];
