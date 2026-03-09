import type { SealedBook, DepositRequest, BookSummary } from "./types.js";

function bookKey(campaignId: string, publisherId: string): string {
  return `${campaignId}::${publisherId}`;
}

function toSummary(book: SealedBook): BookSummary {
  return {
    campaignId: book.campaignId,
    advertiserId: book.advertiserId,
    publisherId: book.publisherId,
    couponCount: book.coupons.length,
    depositedAt: book.depositedAt,
  };
}

export class BookStore {
  private books = new Map<string, SealedBook>();

  deposit(req: DepositRequest): SealedBook {
    const book: SealedBook = {
      ...req,
      depositedAt: Date.now(),
    };
    this.books.set(bookKey(req.campaignId, req.publisherId), book);
    return book;
  }

  pull(campaignId: string, publisherId: string): SealedBook | null {
    return this.books.get(bookKey(campaignId, publisherId)) ?? null;
  }

  listByPublisher(publisherId: string): BookSummary[] {
    const results: BookSummary[] = [];
    for (const book of this.books.values()) {
      if (book.publisherId === publisherId) {
        results.push(toSummary(book));
      }
    }
    return results;
  }

  listByAdvertiser(advertiserId: string): BookSummary[] {
    const results: BookSummary[] = [];
    for (const book of this.books.values()) {
      if (book.advertiserId === advertiserId) {
        results.push(toSummary(book));
      }
    }
    return results;
  }
}
