/** A sealed coupon book — opaque blobs the relay never opens. */
export interface SealedBook {
  campaignId: string;
  advertiserId: string;
  publisherId: string;
  /** Base64url-encoded signed coupons. The relay treats these as opaque strings. */
  coupons: string[];
  depositedAt: number;
}

/** What the advertiser sends when depositing a book. */
export interface DepositRequest {
  campaignId: string;
  advertiserId: string;
  publisherId: string;
  coupons: string[];
}

/** Summary returned when listing books (no coupon contents). */
export interface BookSummary {
  campaignId: string;
  advertiserId: string;
  publisherId: string;
  couponCount: number;
  depositedAt: number;
}
