# Lion Oracle & Base Auditor (x402 + MCP + ERC-8004)

Real-time Base Mainnet (eip155:8453) quantitative market regime, VWAP/EMA9 signals, macro AI news radar, and pre-trade ERC-20 honeypot & DEX liquidity audits settled per request in USDC via x402 or MCP.

- Base Endpoint: https://desktop-54ie2pp.tail606e17.ts.net
- Remote MCP Server: https://desktop-54ie2pp.tail606e17.ts.net/mcp
- ERC-8004 Agent ID (Base): #1233491

## Endpoints (Base USDC)
- GET /v1/oracle/preview (Free)
- GET /v1/oracle/pulse ($0.0018)
- GET /v1/oracle/top-picks ($0.0027)
- GET /v1/oracle/signal ($0.0045)
- GET /v1/base/token-audit?address=0x... ($0.0270)

## Quickstart
npm install
PRIVATE_KEY=0xYOUR_KEY node audit-token.js