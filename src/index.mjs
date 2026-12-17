#!/usr/bin/env node
/**
 * AutosXchange MCP Stdio-to-Streamable-HTTP Bridge (zero dependencies).
 *
 * Bridges local stdio MCP clients (Claude Desktop, Cursor, Glama, Docker) to the
 * hosted AutosXchange Streamable HTTP MCP server at https://autos-xchange.com/api/mcp.
 *
 * Optional environment variables:
 *   AUTOSXCHANGE_MCP_URL   Override endpoint (default: https://autos-xchange.com/api/mcp)
 *   AUTOSXCHANGE_API_KEY   Optional X-Agent-Key for Developer / Scale / Enterprise tiers
 *   AUTOSXCHANGE_DEALER    Optional dealership slug to scope calls to a single dealer
 */
import readline from 'node:readline';

const DEFAULT_URL = 'https://autos-xchange.com/api/mcp';
const rawUrl = (process.env.AUTOSXCHANGE_MCP_URL || DEFAULT_URL).trim();
const dealerSlug = (process.env.AUTOSXCHANGE_DEALER || '').trim().toLowerCase();
const ENDPOINT = dealerSlug && rawUrl === DEFAULT_URL
  ? `https://autos-xchange.com/dealers/${encodeURIComponent(dealerSlug)}/mcp`
  : rawUrl;
const API_KEY = (process.env.AUTOSXCHANGE_API_KEY || '').trim();
const USER_AGENT = 'autosxchange-mcp-bridge/1.4.0 (+https://autos-xchange.com/developers)';

let sessionId = '';

function writeMessage(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n');
}

function parseSseMessages(text) {
  const out = [];
  for (const block of String(text || '').split(/\r?\n\r?\n/)) {
    const dataLines = block
      .split(/\r?\n/)
      .filter(l => l.startsWith('data:'))
      .map(l => l.slice(5).trim());
    if (!dataLines.length) continue;
    const payload = dataLines.join('\n').trim();
    if (!payload || payload === '[DONE]') continue;
    try { out.push(JSON.parse(payload)); } catch {}
  }
  return out;
}

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    writeMessage({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
    return;
  }

  // Notifications without an id do not expect a JSON-RPC response on stdio
  const isNotification = req && typeof req === 'object' && !Array.isArray(req) && !('id' in req);

  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json, text/event-stream',
    'User-Agent': USER_AGENT,
  };
  if (API_KEY) headers['X-Agent-Key'] = API_KEY;
  if (sessionId) headers['Mcp-Session-Id'] = sessionId;

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify(req),
      signal: AbortSignal.timeout(30000),
    });

    const sid = res.headers.get('mcp-session-id');
    if (sid) sessionId = sid;

    if (isNotification || res.status === 202 || res.status === 204) return;

    const ct = (res.headers.get('content-type') || '').toLowerCase();
    const raw = await res.text();
    if (!raw.trim()) return;

    if (ct.includes('text/event-stream')) {
      for (const msg of parseSseMessages(raw)) writeMessage(msg);
      return;
    }

    try {
      writeMessage(JSON.parse(raw));
    } catch {
      writeMessage({
        jsonrpc: '2.0',
        id: req.id ?? null,
        error: { code: -32603, message: `Upstream returned HTTP ${res.status}` },
      });
    }
  } catch (err) {
    if (isNotification) return;
    writeMessage({
      jsonrpc: '2.0',
      id: req && req.id !== undefined ? req.id : null,
      error: { code: -32603, message: err && err.message ? err.message : 'Upstream MCP request failed' },
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
let chain = Promise.resolve();
rl.on('line', line => {
  chain = chain.then(() => handleLine(line));
});
rl.on('close', () => {
  chain.finally(() => process.exit(0));
});
