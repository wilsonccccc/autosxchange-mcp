---
name: autosxchange-marketplace
description: Search 2M+ live US, UK, and France car and motorcycle listings, VIN price-drop history, NHTSA recalls, itemized Out-The-Door (OTD) quotes, and 24,000+ local dealership AI agents using the AutosXchange MCP server.
---

# AutosXchange Automotive & Motorcycle Marketplace Skill

Connect to the hosted AutosXchange MCP server (`https://autos-xchange.com/api/mcp`, Streamable HTTP) for live, verified dealership vehicle inventory and market intelligence across the **United States**, **United Kingdom (`market: "GB"`)**, and **France (`market: "FR"`)**.

## When to Use This Skill
- Finding live cars, trucks, SUVs, EVs, or motorcycles near a ZIP code, city, state, UK postcode, or French commune (`search_listings`, `local_market_inventory`).
- Checking real-time market value, comparable pricing, or 24h/7d/30d price cuts (`market_value`, `market_stats`, `price_changes`).
- Pulling full VIN asking-price history, NHTSA specs, and safety recalls (`get_vin_intel`, `vin_history`).
- Computing itemized Out-The-Door (OTD) prices including dealer doc fees and local tax (`get_otd_quote`).
- Discovering local dealership AI agent cards & scoped per-dealer MCP endpoints (`find_local_dealer_agents`, `dealer_profile`).
- Checking live availability against the 3-hour inventory sync (`check_availability_and_hold`).

## Endpoint & Authentication
- **Streamable HTTP MCP:** `https://autos-xchange.com/api/mcp`
- **Scoped Per-Dealer MCP:** `https://autos-xchange.com/dealers/{dealer_id}/mcp` (UK: `/uk/dealers/{id}/mcp`, FR: `/fr/concessionnaires/{id}/mcp`)
- **A2A Endpoint:** `https://autos-xchange.com/api/a2a`
- **Auth:** Free consumer & evaluation tier requires no API key; commercial high-volume keys (`X-Agent-Key`) are provisioned at https://autos-xchange.com/developers.
