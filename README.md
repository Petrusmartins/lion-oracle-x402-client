# Lion Oracle & Base Auditor — x402 USDC API & Remote MCP Server (Base Mainnet)

Autonomous **Base Mainnet (`eip155:8453`)** quantitative market regime oracle, VWAP/EMA9 specialist signals, macro AI news radar, and **pre-trade ERC-20 honeypot & DEX liquidity auditor** settled per request in **USDC via HTTP 402 (`x402`)** or connected directly as a remote **Streamable HTTP MCP Server** (compatible with Coinbase AgentKit, ElizaOS, Virtuals GAME, Claude Desktop, Cursor, and Cline).

- **Base Endpoint:** `https://desktop-54ie2pp.tail606e17.ts.net`
- **Remote MCP Server:** `https://desktop-54ie2pp.tail606e17.ts.net/mcp`
- **On-Chain Identity (ERC-8004 Base):** Agent `#1233491` (`0x8004A169FB4a3325136EB29fA0ceB6D2e539a432`)
- **Discovery Manifests:** `/.well-known/x402` | `/.well-known/agent.json` | `/openapi.json` | `/llms.txt`

## Endpoints & Pricing (Base Mainnet USDC)

| Endpoint | Method | Price (USDC) | Use Case |
| :--- | :---: | :---: | :--- |
| `/v1/oracle/preview` | `GET` | **Free** | Health check & live sample output |
| `/v1/oracle/pulse` | `GET` | **`$0.0018`** | Fast Base macro regime (`TENDENCIA_ALTA`/`LATERAL`/`BAIXA`) & `TRADE`/`WAIT` bias |
| `/v1/oracle/top-picks` | `GET` | **`$0.0027`** | Top Base tokens ranked by live VWAP/EMA9 spread & conviction |
| `/v1/oracle/signal` | `GET` | **`$0.0045`** | 10-asset specialist radar (`ETH`, `cbBTC`, `AERO`, `VIRTUAL`, `MORPHO`, `AAVE`, `UNI`, `VVV`, `cbZEC`, `ANTS`) |
| `/v1/base/token-audit?address=0x...` | `GET` | **`$0.0270`** | Pre-trade ERC-20 honeypot check, buy/sell tax %, DEX liquidity & bytecode verification |

## Sample Response (`/v1/base/token-audit`)

```json
{
  "network": "eip155:8453",
  "token": "0x4200000000000000000000000000000000000006",
  "verdict": "PASS_LOW_RISK",
  "isHoneypot": false,
  "buyTaxPct": 0,
  "sellTaxPct": 0
}
