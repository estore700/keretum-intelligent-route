/**
 * Temporary same-page destinations for the standalone landing page.
 * Map `explore` and `workspace` to the authoritative KERETUM application routes
 * during Google AI Studio integration; this project intentionally adds no auth flow.
 */
export const KERETUM_LINKS = {
  explore: "#platform",
  workspace: "#workspace-access",
  contact: "#contact-placeholder",
  privacy: "#legal-placeholders",
  terms: "#legal-placeholders",
} as const;

/** Public payment-model facts; freight and escrow payments remain outside KERETUM. */
export const KERETUM_PAYMENT_POLICY = {
  revenueModel: "platform subscriptions",
  externalPaymentsBoundary: "outside KERETUM",
  holdsFreightOrEscrowFunds: false,
} as const;