# AutosXchange MCP & A2A Server

Live automotive & motorcycle marketplace data, VIN price-drop history, itemized Out-The-Door (OTD) quotes, local dealership AI agents, and two-way Agent-to-Agent (A2A) dealership communication across the **United States**, **United Kingdom (`/uk`)**, and **France (`/fr`)**.

- **Website:** https://autos-xchange.com
- **Developer Portal & Pricing:** https://autos-xchange.com/developers (UK GBP: `/uk/developers` · France EUR: `/fr/developpeurs`)
- **OpenAPI 3.1 Docs:** https://autos-xchange.com/api/docs
- **MCP Endpoint (Streamable HTTP, POST):** `https://autos-xchange.com/api/mcp`
- **A2A Endpoint (JSON-RPC 2.0 / REST):** `https://autos-xchange.com/api/a2a`
- **Root A2A Agent Card:** `https://autos-xchange.com/.well-known/agent-card.json`
- **Per-Dealer Agent Cards (22,000+ dealerships):** `https://autos-xchange.com/dealers/{dealer_id}/agent.json`

## Quick Connect (Claude, Cursor, Windsurf, ChatGPT, Custom Agents)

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

## Available MCP Tools

- `search_listings` — Search 2M+ live US, UK, and France cars & motorcycles by make, model, year, price, miles, body style, state, ZIP/radius, or `vehicle_type: "motorcycle"`.
- `local_market_inventory` — Single-call local market snapshot (active stock, median prices, verified price drops, and local dealership AI agents) by ZIP, city, state, metro (`norcal`, `sacramento`, `bay-area`), UK (`market: "GB"`), or France (`market: "FR"`).
- `find_local_dealer_agents` — Discover verified dealership AI agent cards & scoped MCP endpoints (`POST /api/mcp?dealer={id}`) by city, state, ZIP, or region.
- `get_listing` — Full specs, photos, dealer contact, and price-drop history for a vehicle slug.
- `get_vin_intel` & `vin_history` — Historical asking-price timeline, NHTSA decode, recalls, and last listed price for any 17-character VIN.
- `market_value`, `market_stats`, `price_changes`, `compare_dealers`, `dealer_profile` — Live market valuation and price-movement analytics.
- `get_otd_quote` — Itemized Out-The-Door (OTD) quote including asking price, dealer doc fee, local tax, and title/registration.
- `check_availability_and_hold` — Live availability verification & non-binding soft check.

## Two-Way Dealer Agent Communication (A2A)

Send Google A2A JSON-RPC 2.0 (`tasks/send`, `tasks/get`) or REST JSON to `https://autos-xchange.com/api/a2a`:
- `ask_question` — Instant dealership agent answers on pricing, OTD quotes, store hours, and live zero-recording browser video walkarounds (`/api/video-walkaround`).
- `submit_inquiry` — Submit a buyer-consented inquiry directly into the dealership's AutosXchange Unified Inbox (`consent_to_contact: true`).
- `request_callback` — Request a buyer-consented live zero-recording callback (`consent_to_contact: true`).

## REST Local Discovery Endpoints

- `GET https://autos-xchange.com/api/local-inventory?city=Sacramento&state=CA`
- `GET https://autos-xchange.com/api/local-inventory?market=GB`
- `GET https://autos-xchange.com/api/local-inventory?market=FR&vehicle_type=motorcycle`
- `GET https://autos-xchange.com/api/agent-directory?region=norcal`

## Rate Limits & Commercial Data Access

Consumer AI assistants work out of the box with no sign-in required. Commercial applications, high-volume pipelines, and dealer/fleet analytics platforms can self-serve an `X-Agent-Key` at https://autos-xchange.com/developers#pricing.
