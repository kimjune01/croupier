/**
 * CLI demo: start relay, deposit coupon book, pull it, verify coupons.
 * Run with: pnpm run demo
 */
import { serve } from "@hono/node-server";
import { Advertiser, Publisher, Customer, couponToParam, couponFromParam } from "cryptographic-coupons";
import { createApp } from "./src/server.js";

const PORT = 4444;
const BASE = `http://localhost:${PORT}`;

async function main() {
  // Start relay
  const app = createApp();
  const server = serve({ fetch: app.fetch, port: PORT });
  console.log(`\n🎲 Croupier relay running on ${BASE}\n`);

  // Advertiser creates signed coupons
  const advertiser = new Advertiser("acme-plumbing");
  const coupons = Array.from({ length: 5 }, (_, i) =>
    advertiser.issueCoupon("news-daily", { offer: `${10 + i}% off` }),
  );
  const sealed = coupons.map((c) => couponToParam(c));
  console.log(`📦 Advertiser sealed ${sealed.length} coupons`);
  console.log(`   First coupon (truncated): ${sealed[0].slice(0, 60)}…\n`);

  // Deposit through relay
  const depositRes = await fetch(`${BASE}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      campaignId: "summer-2026",
      advertiserId: "acme-plumbing",
      publisherId: "news-daily",
      coupons: sealed,
    }),
  });
  const deposit = await depositRes.json();
  console.log(`📥 Deposited:`, deposit);

  // Publisher pulls from relay
  const pullRes = await fetch(`${BASE}/books/summer-2026?publisherId=news-daily`);
  const book = await pullRes.json() as { coupons: string[] };
  console.log(`\n📤 Publisher pulled ${book.coupons.length} sealed coupons`);

  // Verify relay didn't tamper
  const publisher = new Publisher("news-daily");
  const allValid = book.coupons.every((param: string) =>
    publisher.verifyCoupon(couponFromParam(param)),
  );
  console.log(`✅ All coupons verify after relay round-trip: ${allValid}`);

  // Customer redeems one
  const customer = new Customer();
  const adLink = publisher.createAdLink(coupons[0], "https://acme.com");
  customer.claimFromUrl(adLink);
  const redemption = customer.redeemCoupon(coupons[0].id)!;
  const attribution = advertiser.verifyRedemption(redemption);
  console.log(`\n🎯 Attribution:`, attribution);

  // List endpoint
  const listRes = await fetch(`${BASE}/books?advertiserId=acme-plumbing`);
  const list = await listRes.json();
  console.log(`\n📋 Advertiser's campaigns:`, JSON.stringify(list, null, 2));

  console.log(`\n✨ Demo complete. The relay never opened a single coupon.\n`);
  server.close();
}

main().catch(console.error);
