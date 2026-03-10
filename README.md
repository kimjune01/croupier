# Croupier

Blind relay for [cryptographic coupon books](https://github.com/kimjune01/cryptographic-coupons). Moves sealed envelopes between advertisers and publishers without reading them.

A [croupier](https://en.wikipedia.org/wiki/Croupier) handles cards, chips, and bets but never plays. This relay handles coupons but never opens them.

## Why

Cookie-based ad attribution is broken. Browser extensions [overwrite affiliate cookies at checkout](https://www.youtube.com/watch?v=vc4yL3YTwWk). Platforms self-report their own performance. Verification companies [miss 21-77% of bots](https://www.adexchanger.com/platforms/adalytics-the-ad-industrys-bot-problem-is-worse-than-we-thought/). The advertiser has no independent proof of what worked.

Cryptographic coupons fix this. The advertiser signs a batch of tokens, the publisher distributes them, and the customer carries one to the conversion event. The advertiser verifies their own signature. No middleman can forge, overwrite, or inflate the numbers.

But someone needs to pass the sealed books between parties. That's all this does.

## How it works

```
Advertiser                    Croupier                    Publisher
    │                            │                            │
    │  POST /books               │                            │
    │  (sealed coupon book)      │                            │
    │───────────────────────────>│                            │
    │                            │  GET /books/:id            │
    │                            │<───────────────────────────│
    │                            │  (sealed coupon book)      │
    │                            │───────────────────────────>│
    │                            │                            │
    │  The relay never opens the envelopes.                   │
    │  It can't — blind signatures make the contents opaque.  │
```

1. **Advertiser signs** a batch of coupons with their private key
2. **Advertiser deposits** the sealed book with the relay
3. **Publisher pulls** the book and embeds one coupon per ad impression
4. **Customer carries** the coupon from the ad click to the conversion page
5. **Advertiser verifies** their own signature at the conversion endpoint

The relay touches steps 2 and 3. It never sees steps 1, 4, or 5.

## API

| Method | Path | Who | What |
|---|---|---|---|
| `POST` | `/books` | Advertiser | Deposit a sealed coupon book |
| `GET` | `/books/:campaignId?publisherId=X` | Publisher | Pull a book |
| `GET` | `/books?publisherId=X` | Publisher | List available books |
| `GET` | `/books?advertiserId=X` | Advertiser | List deposited books |

### Deposit a book

```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{
    "campaignId": "summer-2026",
    "advertiserId": "acme-plumbing",
    "publisherId": "news-daily",
    "coupons": ["<base64url-signed-token>", "..."]
  }'
```

### Pull a book

```bash
curl http://localhost:3000/books/summer-2026?publisherId=news-daily
```

## Blindness guarantee

The relay treats coupons as `string[]` — opaque blobs it never parses, decodes, or validates. The `cryptographic-coupons` library is a `devDependency` used only in tests.

Two structural tests enforce this:

- **Gibberish test:** The relay accepts emoji, empty strings, and 10KB garbage as coupons. It stores and returns them byte-for-byte. It never tries to parse them.
- **Import test:** A test scans every file in `src/` and asserts zero imports from `cryptographic-coupons`. The relay literally cannot call crypto functions because it doesn't have access to them in production code.

```
src/
  index.ts      # Starts the server (9 lines)
  server.ts     # Hono routes (73 lines)
  store.ts      # In-memory book storage (52 lines)
  types.ts      # TypeScript interfaces (26 lines)
                  160 lines total. No crypto.
```

## Run

```bash
pnpm install
pnpm test       # 19 tests (relay + integration + blindness)
pnpm run demo   # full deposit → pull → verify flow
pnpm start      # relay on :3000
```

### Demo output

```
🎲 Croupier relay running on http://localhost:4444

📦 Advertiser sealed 5 coupons
📥 Deposited: { campaignId: 'summer-2026', couponCount: 5, ... }
📤 Publisher pulled 5 sealed coupons
✅ All coupons verify after relay round-trip: true
🎯 Attribution: { valid: true, channelId: 'news-daily', ... }

✨ Demo complete. The relay never opened a single coupon.
```

## Technical foundation

| Primitive | What it does | Standard |
|---|---|---|
| [Blind signatures](https://en.wikipedia.org/wiki/Blind_signature) | Issuer signs a token without seeing its contents | Chaum, 1983 |
| [Privacy Pass](https://www.rfc-editor.org/rfc/rfc9578.html) | Standardized token issuance and redemption | IETF RFC 9578 |
| [Ed25519](https://ed25519.cr.yp.to/) | Digital signatures for coupon signing | RFC 8032 |
| [Hono](https://hono.dev/) | Lightweight HTTP framework for the relay | — |

The cryptographic coupon library is a separate package: [`cryptographic-coupons`](https://github.com/kimjune01/cryptographic-coupons).

## Architecture

```
┌─────────────────────────────────────────────┐
│  cryptographic-coupons (separate package)   │
│  Advertiser · Publisher · Customer classes   │
│  Ed25519 signing · verification · redemption│
└──────────────────────┬──────────────────────┘
                       │ devDependency (tests only)
┌──────────────────────┴──────────────────────┐
│  croupier (this repo)                       │
│  Blind relay — stores and serves string[]   │
│  Zero crypto imports in production code     │
└──────────────────────┬──────────────────────┘
                       │
┌──────────────────────┴──────────────────────┐
│  web/ — marketing site + blog               │
│  React · Vite · Tailwind · marked           │
│  22 blog posts rendered from markdown       │
└─────────────────────────────────────────────┘
```

## Project structure

```
croupier/
├── src/
│   ├── index.ts          # Entry point
│   ├── server.ts         # HTTP routes (Hono)
│   ├── store.ts          # In-memory book store
│   └── types.ts          # SealedBook, DepositRequest, BookSummary
├── test/
│   ├── relay.test.ts     # Store + HTTP + blindness tests
│   └── integration.test.ts  # Full crypto flow through relay
├── demo.ts               # CLI demo script
├── web/                  # Marketing site (see web/README.md)
│   ├── src/              # React components
│   └── public/
│       ├── blog/         # 22 markdown blog posts
│       └── posts.json    # Blog metadata
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

## Links

- **Website:** [croupier.ad](https://croupier.ad)
- **Coupon library:** [cryptographic-coupons](https://github.com/kimjune01/cryptographic-coupons)
- **Privacy Pass RFC:** [RFC 9578](https://datatracker.ietf.org/doc/rfc9578/)
- **Background:** [Adtech from 1887](https://june.kim/adtech-from-1887) · [Receipts, Please](https://june.kim/receipts-please) · [Croupier](https://june.kim/croupier)

## License

MIT
