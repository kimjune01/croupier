import { describe, it, expect } from "vitest";
import { Advertiser, Publisher, Customer, couponToParam } from "cryptographic-coupons";
import { createApp } from "../src/server.js";

describe("Integration: full crypto flow through relay", () => {
  it("deposit → pull → verify round-trip with real coupons", async () => {
    const app = createApp();

    // Advertiser creates signed coupons
    const advertiser = new Advertiser("acme-plumbing");
    const publisher = new Publisher("news-daily");
    const coupons = Array.from({ length: 5 }, () =>
      advertiser.issueCoupon("news-daily", { offer: "10% off" }),
    );

    // Seal coupons as opaque base64url strings
    const sealed = coupons.map((c) => couponToParam(c));

    // Deposit through relay
    const depositRes = await app.request("/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        campaignId: "summer-2026",
        advertiserId: "acme-plumbing",
        publisherId: "news-daily",
        coupons: sealed,
      }),
    });
    expect(depositRes.status).toBe(201);

    // Publisher pulls from relay
    const pullRes = await app.request(
      "/books/summer-2026?publisherId=news-daily",
    );
    expect(pullRes.status).toBe(200);
    const book = await pullRes.json();
    expect(book.coupons).toEqual(sealed);
    expect(book.coupons).toHaveLength(5);

    // Verify relay didn't alter the coupons — publisher can verify signatures
    for (const param of book.coupons) {
      expect(publisher.verifyCoupon(
        (await import("cryptographic-coupons")).couponFromParam(param),
      )).toBe(true);
    }

    // Customer redeems one coupon, advertiser verifies
    const customer = new Customer();
    const adLink = publisher.createAdLink(coupons[0], "https://acme.com");
    customer.claimFromUrl(adLink);
    const redemption = customer.redeemCoupon(coupons[0].id);
    expect(redemption).not.toBeNull();

    const attribution = advertiser.verifyRedemption(redemption!);
    expect(attribution.valid).toBe(true);
    expect(attribution.channelId).toBe("news-daily");
  });

  it("relay list endpoint shows correct counts", async () => {
    const app = createApp();
    const advertiser = new Advertiser("brand-x");
    const coupons = Array.from({ length: 3 }, () =>
      advertiser.issueCoupon("blog-y", { offer: "free trial" }),
    );
    const sealed = coupons.map((c) => couponToParam(c));

    await app.request("/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        campaignId: "q1-push",
        advertiserId: "brand-x",
        publisherId: "blog-y",
        coupons: sealed,
      }),
    });

    const listRes = await app.request("/books?publisherId=blog-y");
    const body = await listRes.json();
    expect(body.books).toHaveLength(1);
    expect(body.books[0].couponCount).toBe(3);
    expect(body.books[0].coupons).toBeUndefined();
  });
});
