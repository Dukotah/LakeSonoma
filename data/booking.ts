/**
 * ============================================================================
 *  BOOKING TARGET — the single switch between Singenuity and our own app
 * ============================================================================
 *
 *  The live site routes every "Book" CTA to Singenuity (book.singenuity.com/758),
 *  deep-linked to a specific item by its verified Singenuity id. That is the
 *  DEFAULT and must never change on its own.
 *
 *  When the owner sets NEXT_PUBLIC_BOOKING_URL (e.g. to the marina's own booking
 *  app), every product "Book" CTA and every generic "Book Now" CTA instead points
 *  at that app:
 *    - a product CTA deep-links to `${NEXT_PUBLIC_BOOKING_URL}/activities/<slug>`,
 *      landing the guest on the exact activity's booking page;
 *    - a generic CTA points at the booking app root.
 *
 *  Flip is a pure env change — no code edit, no redeploy of logic. Unset (or empty)
 *  = the site behaves EXACTLY as it does today, byte-for-byte, including new-tab
 *  target and the ↗ affordance built by lib/singenuity.
 *
 *  WHY A SLUG, NOT AN ID: the booking app's internal activity ids (cuids) are
 *  regenerated on every reseed, so they are not safe to hardcode here. The catalog
 *  SLUG is stable across reseeds (the seed stores it as config.slug and the app's
 *  /activities/:id route resolves it). So the deep link is by slug.
 * ============================================================================
 */
import { PRODUCTS } from "@/data/marina";
import { bookingUrl } from "@/lib/singenuity";

/**
 * The booking app base URL, or `undefined`/empty when the flag is off.
 * Read once here so every CTA shares the same source of truth. A trailing slash
 * is tolerated and stripped when building deep links.
 *
 * NOTE: NEXT_PUBLIC_* is inlined at build time by Next, so referencing
 * process.env.NEXT_PUBLIC_BOOKING_URL directly (not via a variable) is required
 * for the value to be statically replaced in the client bundle.
 */
export const BOOKING_URL: string | undefined =
  process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || undefined;

/** True when the owner has flipped the site over to our booking app. */
export const BOOKING_APP_ENABLED = Boolean(BOOKING_URL);

/**
 * site-slug → booking-app activity-slug.
 *
 * Built from the marina catalog (docs/lakesonoma-catalog.json) and how the
 * booking app's seed named each activity (packages/database/scripts/
 * seed-lakesonoma-catalog.ts stores `config.slug`). The two slug spaces are
 * identical today, so this is an identity map — but it is written out explicitly
 * so the mapping is auditable and so a future divergence (a renamed slug on
 * either side) is a one-line edit here rather than a silent broken link.
 *
 * Every marina.ts Product.slug MUST have an entry (asserted below in dev).
 */
export const SITE_SLUG_TO_ACTIVITY_SLUG: Record<string, string> = {
  "pontoon-5-person": "pontoon-5-person",
  "pontoon-10-person": "pontoon-10-person",
  "pontoon-12-person": "pontoon-12-person",
  "pontoon-double-decker": "pontoon-double-decker",
  "pontoon-premium-10": "pontoon-premium-10",
  "quest-fishing-pontoon": "quest-fishing-pontoon",
  "watersport-tubing": "watersport-tubing",
  "premium-sport-boat": "premium-sport-boat",
  "logic-fishing-boat": "logic-fishing-boat",
  "jet-ski": "jet-ski",
  "single-kayak": "single-kayak",
  "double-kayak": "double-kayak",
  "paddle-board": "paddle-board",
  "canoe": "canoe",
  "patio-grand": "patio-grand",
  "patio-bar": "patio-bar",
  "patio-scenic": "patio-scenic",
  "patio-bridge": "patio-bridge",
  "patio-lakeside-5": "patio-lakeside-5",
  "patio-lakeside-6": "patio-lakeside-6",
  "patio-upper-lakeside-7": "patio-upper-lakeside-7",
};

// Dev-only guard: every product must have a booking-app slug mapping, so a boat
// added to the catalog without a mapping fails loudly here instead of silently
// deep-linking nowhere once the flag is on.
if (process.env.NODE_ENV !== "production") {
  const missing = PRODUCTS.filter((p) => !SITE_SLUG_TO_ACTIVITY_SLUG[p.slug]).map(
    (p) => p.slug,
  );
  if (missing.length > 0) {
    // eslint-disable-next-line no-console
    console.warn(
      `[data/booking] SITE_SLUG_TO_ACTIVITY_SLUG is missing entries for: ${missing.join(", ")}`,
    );
  }
}

/** The booking-app root, or `undefined` when the flag is off. */
export function bookingRootUrl(): string | undefined {
  return BOOKING_URL ? BOOKING_URL.replace(/\/+$/, "") : undefined;
}

/**
 * The deep link for a single product's "Book" CTA.
 *
 * Flag ON  → `${NEXT_PUBLIC_BOOKING_URL}/activities/<activity-slug>`.
 * Flag OFF → EXACTLY today's Singenuity deep link, bookingUrl(singenuityId),
 *            byte-for-byte unchanged.
 *
 * `bookByPhone` items have no online deep link on either platform; callers keep
 * rendering their tap-to-call CTA and never call this for those.
 */
export function productBookingUrl(product: {
  slug: string;
  singenuityId: number;
}): string {
  if (BOOKING_URL) {
    const activitySlug = SITE_SLUG_TO_ACTIVITY_SLUG[product.slug] ?? product.slug;
    return `${BOOKING_URL.replace(/\/+$/, "")}/activities/${activitySlug}`;
  }
  return bookingUrl(product.singenuityId);
}
