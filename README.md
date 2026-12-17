# AutosXchange MCP & A2A Server
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-xbt916-svg-autosxchange-mcp-ffb7dc3d/badge.svg)](https://www.tensorblock.co/mcp/servers/github-xbt916-svg-autosxchange-mcp-ffb7dc3d)


[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-com.autos--xchange%2Fautosxchange--mcp-0b0b0c)](https://registry.modelcontextprotocol.io/v0.1/servers/com.autos-xchange%2Fautosxchange-mcp/versions/latest)
[![Glama Connector](https://img.shields.io/badge/Glama-AutosXchange%20MCP-0b0b0c)](https://glama.ai/mcp/connectors/com.autos-xchange/autosxchange-mcp)
[![MCP Marketplace](https://img.shields.io/badge/MCP%20Marketplace-Listed-0b0b0c)](https://mcp-marketplace.io/server/io-github-xbt916-svg-autosxchange-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-0b0b0c)](./LICENSE)

Live automotive and motorcycle marketplace intelligence for AI assistants and autonomous agents across the **United States**, **United Kingdom (`market: "GB"`)**, and **France (`market: "FR"`)**:

- **2,075,000+ live verified vehicles** across **24,000+ dealerships**, refreshed directly from dealer websites and feeds every ~3 hours.
- **VIN price-drop history, NHTSA specs & recalls, and local market valuations** (`7d / 30d / 90d` comps).
- **Itemized Out-The-Door (OTD) quotes** including asking price, dealer doc fee, and local taxes/fees.
- **24,000+ per-dealership AI Agent Cards & scoped MCP endpoints** (`/dealers/{id}/agent.json` and `/dealers/{id}/mcp`).
- **Two-way Agent-to-Agent (A2A)** dealership Q&A, consented inquiries, and zero-recording callbacks.

---

## Live Endpoints

| Interface | URL |
|---|---|
| **Hosted MCP Server (Streamable HTTP)** | `https://autos-xchange.com/api/mcp` |
| **Per-Dealer Scoped MCP (US / UK / FR)** | `https://autos-xchange.com/dealers/{id}/mcp` · `/uk/dealers/{id}/mcp` · `/fr/concessionnaires/{id}/mcp` |
| **A2A Endpoint (JSON-RPC 2.0 / REST)** | `https://autos-xchange.com/api/a2a` |
| **Root A2A Agent Card** | `https://autos-xchange.com/.well-known/agent-card.json` |
| **OpenAPI 3.1 Documentation** | `https://autos-xchange.com/api/docs` |
| **Developer Portal & Commercial Keys** | `https://autos-xchange.com/developers` (UK: `/uk/developers` · FR: `/fr/developpeurs`) |

---

## Quick Connect

Free consumer shopping & evaluation works immediately with **no API key required** (100 anonymous calls/day). For commercial or high-volume workloads (`25,000`–`250,000+` calls/mo), pass an optional `X-Agent-Key` from [autos-xchange.com/developers](https://autos-xchange.com/developers).

### Streamable HTTP (Claude, Cursor, VS Code, Windsurf, ChatGPT)

```json
{
  "mcpServers": {
    "autosxchange": {
      "type": "streamable-http",
      "url": "https://autos-xchange.com/api/mcp"
    }
  }
}
```

### Claude Desktop (Stdio Bridge via Node or `mcp-remote`)

```json
{
  "mcpServers": {
    "autosxchange": {
      "command": "npx",
      "args": [
        "mcp-remote@latest",
        "https://autos-xchange.com/api/mcp"
      ]
    }
  }
}
```

*(With a commercial `X-Agent-Key`, add `"--header", "X-Agent-Key: YOUR_KEY"` to `args`, or run the included zero-dependency stdio bridge directly: `AUTOSXCHANGE_API_KEY=YOUR_KEY node src/index.mjs`.)*

### Claude Code

```bash
claude mcp add --transport http autosxchange https://autos-xchange.com/api/mcp
```

### Docker (Stdio MCP Bridge)

```bash
docker build -t autosxchange-mcp .
docker run -i --rm autosxchange-mcp
```

### Google ADK (Python)

```python
from google.adk.tools.mcp_tool.mcp_toolset import MCPToolset, StreamableHTTPConnectionParams

autosxchange_tools = MCPToolset(
    connection_params=StreamableHTTPConnectionParams(
        url="https://autos-xchange.com/api/mcp",
    )
)
```

---

## Available MCP Tools (13 Live Tools)

| Tool | Description |
|---|---|
| `search_listings` | Search 2M+ live US, UK (`market: "GB"`), and France (`market: "FR"`) cars, trucks, SUVs, EVs, and motorcycles by make, model, year, price, miles, body style, state, ZIP/radius, or `vehicle_type: "motorcycle"`. |
| `get_listing` | Full listing details, photos, dealer info, and price history by AutosXchange slug or 17-character VIN. |
| `vin_history` | Historical listing timeline for a 17-character VIN (dealer periods, asking-price changes, first/last seen). |
| `get_vin_intel` | Full VIN intelligence packet: dealer price history, NHTSA specs, safety recalls, and market context. |
| `market_stats` | National or regional asking-price statistics and medians for a make/model (and optional model year). |
| `market_value` | Live market value estimate across 7-, 30-, and 90-day comparable windows for a year/make/model. |
| `price_changes` | Latest dealer asking-price cuts and raises (24h / 7d / 30d) filtered by make, model, year, and location. |
| `compare_dealers` | Compare a dealership's pricing and inventory profile against another dealer or its local market. |
| `dealer_profile` | Dealership storefront details, inventory summary, top makes, median asking price, agent card, and scoped MCP URL. |
| `find_local_dealer_agents` | Discover local dealerships and their public AI agent cards & scoped MCP endpoints across US, UK, and France. |
| `local_market_inventory` | Single-call local market snapshot: active stock count, medians, verified price drops, and local dealer agents. |
| `get_otd_quote` | Compute a penny-consistent Out-The-Door (OTD) quote for a live 17-character VIN and 5-digit US buyer ZIP code. |
| `check_availability_and_hold` | Verify live vehicle availability against the 3-hour sync and create a non-binding 2-hour soft availability check. |

---

## Two-Way Dealer Agent Communication (A2A)

Send JSON-RPC 2.0 (`tasks/send`, `tasks/get`) or REST JSON to `https://autos-xchange.com/api/a2a`:

- `ask_question` — Dealership agent answers on pricing, OTD quotes, store hours, and zero-recording browser video walkarounds.
- `submit_inquiry` — Submit a buyer-consented inquiry directly to the dealership's AutosXchange Unified Inbox (`consent_to_contact: true`).
- `request_callback` — Request a buyer-consented live zero-recording phone callback (`consent_to_contact: true`).
- `voice_brief` — Compact voice-agent vehicle summary ready for live telephone/voice assistants.

---

## Open Market Datasets

- **Kaggle (Usability 10/10):** [autosxchange-open-us-automotive-market-dataset](https://www.kaggle.com/datasets/autosxchange/autosxchange-open-us-automotive-market-dataset)
- **REST Local Inventory:** `GET https://autos-xchange.com/api/local-inventory?city=Sacramento&state=CA`

## License

MIT © 2026 [AutosXchange LLC](https://autos-xchange.com)
