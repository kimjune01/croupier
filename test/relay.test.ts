import { describe, it, expect, beforeEach } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { BookStore } from "../src/store.js";
import { createApp } from "../src/server.js";
import type { DepositRequest } from "../src/types.js";

// ── Store tests ──────────────────────────────────────────────────────

describe("BookStore", () => {
  let store: BookStore;

  beforeEach(() => {
    store = new BookStore();
  });

  it("deposits and pulls a book", () => {
    const req: DepositRequest = {
      campaignId: "camp-1",
      advertiserId: "adv-1",
      publisherId: "pub-1",
      coupons: ["aaa", "bbb", "ccc"],
    };
    store.deposit(req);

    const book = store.pull("camp-1", "pub-1");
    expect(book).not.toBeNull();
    expect(book!.coupons).toEqual(["aaa", "bbb", "ccc"]);
    expect(book!.advertiserId).toBe("adv-1");
  });

  it("returns null for unknown campaign", () => {
    expect(store.pull("no-such", "pub-1")).toBeNull();
  });

  it("returns null for wrong publisher", () => {
    store.deposit({
      campaignId: "camp-1",
      advertiserId: "adv-1",
      publisherId: "pub-1",
      coupons: ["x"],
    });
    expect(store.pull("camp-1", "pub-2")).toBeNull();
  });

  it("lists books by publisher", () => {
    store.deposit({
      campaignId: "c1",
      advertiserId: "a1",
      publisherId: "pub-1",
      coupons: ["x", "y"],
    });
    store.deposit({
      campaignId: "c2",
      advertiserId: "a2",
      publisherId: "pub-1",
      coupons: ["z"],
    });
    store.deposit({
      campaignId: "c3",
      advertiserId: "a1",
      publisherId: "pub-2",
      coupons: ["w"],
    });

    const list = store.listByPublisher("pub-1");
    expect(list).toHaveLength(2);
    expect(list.map((s) => s.campaignId).sort()).toEqual(["c1", "c2"]);
    expect(list[0].couponCount).toBeGreaterThan(0);
    // Summaries should not contain coupons
    expect((list[0] as any).coupons).toBeUndefined();
  });

  it("lists books by advertiser", () => {
    store.deposit({
      campaignId: "c1",
      advertiserId: "a1",
      publisherId: "pub-1",
      coupons: ["x"],
    });
    store.deposit({
      campaignId: "c2",
      advertiserId: "a1",
      publisherId: "pub-2",
      coupons: ["y"],
    });
    store.deposit({
      campaignId: "c3",
      advertiserId: "a2",
      publisherId: "pub-1",
      coupons: ["z"],
    });

    const list = store.listByAdvertiser("a1");
    expect(list).toHaveLength(2);
    expect(list.map((s) => s.campaignId).sort()).toEqual(["c1", "c2"]);
  });

  it("overwrites on duplicate deposit (same campaign + publisher)", () => {
    store.deposit({
      campaignId: "c1",
      advertiserId: "a1",
      publisherId: "pub-1",
      coupons: ["old"],
    });
    store.deposit({
      campaignId: "c1",
      advertiserId: "a1",
      publisherId: "pub-1",
      coupons: ["new1", "new2"],
    });

    const book = store.pull("c1", "pub-1");
    expect(book!.coupons).toEqual(["new1", "new2"]);
  });
});

// ── HTTP tests ───────────────────────────────────────────────────────

describe("HTTP endpoints", () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(() => {
    app = createApp();
  });

  const post = (path: string, body: unknown) =>
    app.request(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

  it("POST /books deposits a book", async () => {
    const res = await post("/books", {
      campaignId: "c1",
      advertiserId: "a1",
      publisherId: "pub-1",
      coupons: ["x", "y"],
    });
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.campaignId).toBe("c1");
    expect(body.couponCount).toBe(2);
  });

  it("POST /books rejects missing fields", async () => {
    const res = await post("/books", { campaignId: "c1" });
    expect(res.status).toBe(400);
  });

  it("POST /books rejects empty coupons", async () => {
    const res = await post("/books", {
      campaignId: "c1",
      advertiserId: "a1",
      publisherId: "pub-1",
      coupons: [],
    });
    expect(res.status).toBe(400);
  });

  it("GET /books/:campaignId pulls a book", async () => {
    await post("/books", {
      campaignId: "c1",
      advertiserId: "a1",
      publisherId: "pub-1",
      coupons: ["a", "b", "c"],
    });

    const res = await app.request("/books/c1?publisherId=pub-1");
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.coupons).toEqual(["a", "b", "c"]);
  });

  it("GET /books/:campaignId returns 404 for unknown", async () => {
    const res = await app.request("/books/nope?publisherId=pub-1");
    expect(res.status).toBe(404);
  });

  it("GET /books/:campaignId returns 400 without publisherId", async () => {
    const res = await app.request("/books/c1");
    expect(res.status).toBe(400);
  });

  it("GET /books?publisherId lists by publisher", async () => {
    await post("/books", {
      campaignId: "c1",
      advertiserId: "a1",
      publisherId: "pub-1",
      coupons: ["x"],
    });
    await post("/books", {
      campaignId: "c2",
      advertiserId: "a2",
      publisherId: "pub-1",
      coupons: ["y", "z"],
    });

    const res = await app.request("/books?publisherId=pub-1");
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.books).toHaveLength(2);
    expect(body.books[0].couponCount).toBeDefined();
    // Should not leak coupon contents
    expect(body.books[0].coupons).toBeUndefined();
  });

  it("GET /books?advertiserId lists by advertiser", async () => {
    await post("/books", {
      campaignId: "c1",
      advertiserId: "a1",
      publisherId: "pub-1",
      coupons: ["x"],
    });

    const res = await app.request("/books?advertiserId=a1");
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.books).toHaveLength(1);
  });

  it("GET /books returns 400 without query param", async () => {
    const res = await app.request("/books");
    expect(res.status).toBe(400);
  });
});

// ── Blindness tests ──────────────────────────────────────────────────

describe("Structural blindness", () => {
  it("relay accepts gibberish coupons (proves it never parses them)", async () => {
    const app = createApp();
    const gibberish = [
      "not-base64-at-all!!!",
      "🎲🎰🃏",
      "",
      "a".repeat(10000),
    ];

    const res = await app.request("/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        campaignId: "c1",
        advertiserId: "a1",
        publisherId: "pub-1",
        coupons: gibberish,
      }),
    });
    expect(res.status).toBe(201);

    const pull = await app.request("/books/c1?publisherId=pub-1");
    const body = await pull.json();
    expect(body.coupons).toEqual(gibberish);
  });

  it("src/ files never import from cryptographic-coupons", () => {
    const srcDir = join(import.meta.dirname, "..", "src");
    const files = readdirSync(srcDir).filter((f) => f.endsWith(".ts"));

    for (const file of files) {
      const content = readFileSync(join(srcDir, file), "utf-8");
      expect(content).not.toMatch(/cryptographic-coupons/);
      expect(content).not.toMatch(/couponFromParam/);
      expect(content).not.toMatch(/couponToParam/);
    }
  });
});
