import Link from "next/link";
import { bookingRootUrl } from "@/data/booking";

/**
 * A GENERIC "Book Now" CTA (header, hero, section footers) — the ones that don't
 * target a specific boat.
 *
 * Flag OFF (default): renders EXACTLY today's link — an internal <Link href="/rentals">
 * that sends the guest to this site's rentals page. Byte-for-byte unchanged.
 *
 * Flag ON (NEXT_PUBLIC_BOOKING_URL set): renders an <a> to the booking app root,
 * so the marina's own booking app becomes the single "start a booking" entry point.
 *
 * Product-specific "Book" CTAs do NOT use this — they use BookButton /
 * productBookingUrl to deep-link to the exact activity.
 */
export function BookNowLink({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const root = bookingRootUrl();
  if (root) {
    return (
      <a href={root} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href="/rentals" className={className}>
      {children}
    </Link>
  );
}
