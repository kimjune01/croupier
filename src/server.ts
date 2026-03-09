import { Hono } from "hono";
import { BookStore } from "./store.js";
import type { DepositRequest } from "./types.js";

export function createApp(store = new BookStore()) {
  const app = new Hono();

  // Deposit a sealed coupon book
  app.post("/books", async (c) => {
    const body = await c.req.json<DepositRequest>();
    if (
      !body.campaignId ||
      !body.advertiserId ||
      !body.publisherId ||
      !Array.isArray(body.coupons) ||
      body.coupons.length === 0
    ) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const book = store.deposit({
      campaignId: body.campaignId,
      advertiserId: body.advertiserId,
      publisherId: body.publisherId,
      coupons: body.coupons,
    });

    return c.json(
      {
        campaignId: book.campaignId,
        advertiserId: book.advertiserId,
        publisherId: book.publisherId,
        couponCount: book.coupons.length,
        depositedAt: book.depositedAt,
      },
      201,
    );
  });

  // Pull a book or list books
  app.get("/books/:campaignId", (c) => {
    const publisherId = c.req.query("publisherId");
    if (!publisherId) {
      return c.json({ error: "publisherId query param required" }, 400);
    }

    const book = store.pull(c.req.param("campaignId"), publisherId);
    if (!book) {
      return c.json({ error: "Not found" }, 404);
    }

    return c.json(book);
  });

  app.get("/books", (c) => {
    const publisherId = c.req.query("publisherId");
    const advertiserId = c.req.query("advertiserId");

    if (publisherId) {
      return c.json({ books: store.listByPublisher(publisherId) });
    }
    if (advertiserId) {
      return c.json({ books: store.listByAdvertiser(advertiserId) });
    }

    return c.json(
      { error: "publisherId or advertiserId query param required" },
      400,
    );
  });

  return app;
}
