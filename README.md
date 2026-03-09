# Croupier

Blind relay for [cryptographic coupon books](https://github.com/kimjune01/cryptographic-coupons). Moves sealed envelopes between advertisers and publishers without reading them.

## Why

Cookie-based attribution can be hijacked. Cryptographic coupons can't — but someone needs to pass the sealed books around. That's all this does.

## API

| Method | Path | Who | What |
|---|---|---|---|
| POST | `/books` | Advertiser | Deposit a sealed coupon book |
| GET | `/books/:campaignId?publisherId=X` | Publisher | Pull a book |
| GET | `/books?publisherId=X` | Publisher | List available books |
| GET | `/books?advertiserId=X` | Advertiser | List deposited books |

## Blindness guarantee

The relay treats coupons as `string[]` — opaque blobs it never parses. `cryptographic-coupons` is a devDependency used only in tests. A structural test verifies zero crypto imports exist in `src/`.

## Run

```bash
pnpm install
pnpm test       # 19 tests
pnpm run demo   # full deposit → pull → verify flow
pnpm start      # relay on :3000
```

## License

MIT
