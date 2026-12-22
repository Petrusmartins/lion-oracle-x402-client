# Lion Oracle & Autonomous Base Agent Fleet (x402 + MCP)

Autonomous machine-to-machine (M2M) market intelligence, pre-trade ERC-20 security audits, DEX slippage simulation, and FOMC macro curves on **Base Mainnet (`eip155:8453`)** settled in **USDC** via **x402** and **MCP**.

## Network & Settlement
- **Base URL:** `https://desktop-54ie2pp.tail606e17.ts.net`
- **Protocol:** `x402` (v2) + Model Context Protocol (`MCP`)
- **Network:** Base Mainnet (`eip155:8453`) — USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`)
- **Settlement Wallet (payTo):** `0x7F721477BE1e9EC40dE59b4C0fe8FeBdFd7025d6`
- **ERC-8004 Identity:** Agent `#1233491` (`0x8004A169FB4a3325136EB29fA0ceB6D2e539a432`)
- **Free Discovery Endpoints:** `/.well-known/x402` | `/.well-known/agent.json` | `/openapi.json` | `/llms.txt` | `/v1/agents/directory` | `/v1/oracle/preview`

## Active Specialist Fleet (34 Agents)

| Agent | Specialty | Paid Endpoint | Price | Tier |
|---|---|---|---|---|
| #03 | Core Oracle (Pulse / Picks / Signal / Token Audit) | `GET /v1/oracle/signal` | $0.0045 USDC | Core |
| #10 | Auditoria Pre-Trade ERC-20 Base | `GET /filho10/v1/audit` | $0.0270 USDC | 100% |
| #11 | Auditoria Pre-Trade ERC-20 Base | `GET /filho11/v1/audit` | $0.0243 USDC | 90% |
| #12 | Auditoria Pre-Trade ERC-20 Base | `GET /filho12/v1/audit` | $0.0216 USDC | 80% |
| #13 | Auditoria Pre-Trade ERC-20 Base | `GET /filho13/v1/audit` | $0.0189 USDC | 70% |
| #14 | Auditoria Pre-Trade ERC-20 Base | `GET /filho14/v1/audit` | $0.0162 USDC | 60% |
| #15 | Auditoria Pre-Trade ERC-20 Base | `GET /filho15/v1/audit` | $0.0135 USDC | 50% |
| #20 | Radar Completo 10 Ativos Base | `GET /filho20/v1/radar` | $0.0045 USDC | 100% |
| #21 | Radar Completo 10 Ativos Base | `GET /filho21/v1/radar` | $0.0040 USDC | 90% |
| #22 | Radar Completo 10 Ativos Base | `GET /filho22/v1/radar` | $0.0036 USDC | 80% |
| #23 | Radar Completo 10 Ativos Base | `GET /filho23/v1/radar` | $0.0031 USDC | 70% |
| #24 | Radar Completo 10 Ativos Base | `GET /filho24/v1/radar` | $0.0027 USDC | 60% |
| #25 | Radar Completo 10 Ativos Base | `GET /filho25/v1/radar` | $0.0022 USDC | 50% |
| #30 | Top Picks Momentum Base | `GET /filho30/v1/top-picks` | $0.0027 USDC | 100% |
| #31 | Top Picks Momentum Base | `GET /filho31/v1/top-picks` | $0.0024 USDC | 90% |
| #32 | Top Picks Momentum Base | `GET /filho32/v1/top-picks` | $0.0022 USDC | 80% |
| #33 | Top Picks Momentum Base | `GET /filho33/v1/top-picks` | $0.0019 USDC | 70% |
| #34 | Top Picks Momentum Base | `GET /filho34/v1/top-picks` | $0.0016 USDC | 60% |
| #35 | Top Picks Momentum Base | `GET /filho35/v1/top-picks` | $0.0014 USDC | 50% |
| #40 | Pulso Macro & Bias TRADE/WAIT | `GET /filho40/v1/pulse` | $0.0018 USDC | 100% |
| #41 | Pulso Macro & Bias TRADE/WAIT | `GET /filho41/v1/pulse` | $0.0016 USDC | 90% |
| #42 | Pulso Macro & Bias TRADE/WAIT | `GET /filho42/v1/pulse` | $0.0014 USDC | 80% |
| #43 | Pulso Macro & Bias TRADE/WAIT | `GET /filho43/v1/pulse` | $0.0013 USDC | 70% |
| #44 | Pulso Macro & Bias TRADE/WAIT | `GET /filho44/v1/pulse` | $0.0011 USDC | 60% |
| #45 | Pulso Macro & Bias TRADE/WAIT | `GET /filho45/v1/pulse` | $0.0009 USDC | 50% |
| #50 | Suite Slippage + Curva FOMC + Holders | `GET /filho50/v1/suite` | $0.0150 USDC | 100% |
| #51 | Suite Slippage + Curva FOMC + Holders | `GET /filho51/v1/suite` | $0.0135 USDC | 90% |
| #52 | Suite Slippage + Curva FOMC + Holders | `GET /filho52/v1/suite` | $0.0120 USDC | 80% |
| #53 | Suite Slippage + Curva FOMC + Holders | `GET /filho53/v1/suite` | $0.0105 USDC | 70% |
| #54 | Suite Slippage + Curva FOMC + Holders | `GET /filho54/v1/suite` | $0.0090 USDC | 60% |
| #55 | Suite Slippage + Curva FOMC + Holders | `GET /filho55/v1/suite` | $0.0075 USDC | 50% |
| #100 | Auditoria Pre-Trade ERC-20 Base | `GET /filho100/v1/audit` | $0.0090 USDC | 50% |
| #101 | Pulso Macro Base Network | `GET /filho101/v1/pulse` | $0.0012 USDC | 67% |
| #102 | Top Picks Base Convicao | `GET /filho102/v1/top-picks` | $0.0020 USDC | 74% |

## Quick Client Examples
- Node.js: `node audit-token.js`
- Python: `python audit_token.py`
