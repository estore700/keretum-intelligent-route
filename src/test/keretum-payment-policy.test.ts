import { describe, expect, it } from "vitest";

import { KERETUM_PAYMENT_POLICY } from "@/lib/keretum-config";

describe("KERETUM public payment boundaries", () => {
  it("identifies platform subscriptions as the revenue model", () => {
    expect(KERETUM_PAYMENT_POLICY.revenueModel).toBe("platform subscriptions");
  });

  it("keeps freight and escrow payments outside KERETUM", () => {
    expect(KERETUM_PAYMENT_POLICY.externalPaymentsBoundary).toBe("outside KERETUM");
  });

  it("does not hold freight or escrow funds", () => {
    expect(KERETUM_PAYMENT_POLICY.holdsFreightOrEscrowFunds).toBe(false);
  });
});