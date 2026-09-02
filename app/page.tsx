import Link from "next/link";
import Image from "next/image";
import { PRODUCTS, WHATS_INCLUDED, CANCELLATION_POLICY } from "@/data/marina";
import { REVIEWS, REVIEW_PLATFORMS, ABOUT_INTRO, STORE_ITEMS, SITE, HOURS } from "@/data/site";
import { IMAGES } from "@/data/imagery";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { BookNowLink } from "@/components/BookNowLink";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  path: "/",
});

function Stars({ count = 5 }: { count?: number }) {
  return (
    <span className="text-sand-500 text-base tracking-wider" aria-label={`${count} out of 5 stars`}>
      {"★".repeat(count)}
    </span>
  );
}

export default function HomePage() {
  const featured = PRODUCTS.filter((p) => p.featured);
  const aboutImg = IMAGES["family-boating"];
  const ctaBgImg = IMAGES["sunset-dock"];

  return (
    <>
      {/* ---------------------------------------------------------------- HERO */}
      <Hero
        image="hero"
        eyebrow="Healdsburg, CA"
        title="Lake Sonoma Marina"
        subtitle={SITE.tagline}
        height="full"
        priority
      >
        <BookNowLink className="btn-primary">
          Book Now
        </BookNowLink>
        <Link href="/patios" className="btn-ghost-light">
          Patios &amp; Day-Use
        </Link>
      </Hero>

      {/* -------------------------------------------------- ABOUT BAND */}
      <Section tone="white" spacing="loose">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Text column */}
          <Reveal>
            <div>
              <p className="eyebrow mb-4">About Us</p>
              <h2 className="text-pine-900">{ABOUT_INTRO.heading}</h2>
              <p className="mt-6 max-w-prose text-lg leading-relaxed text-pine-600">
                {ABOUT_INTRO.body}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/about" className="btn-primary">
                  Learn More
                </Link>
                <Link href="/faqs" className="btn-secondary">
                  View FAQs
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right column: store card + photo */}
          <div className="flex flex-col gap-6">
            {/* Marina Store & Deli card */}
            <Reveal delay={120}>
              <div className="rounded-4xl border border-sand-200 bg-sand-50 px-7 py-7">
                <h3 className="text-pine-900">Marina Store &amp; Deli</h3>
                <p className="mt-2 text-sm text-pine-500">
                  Everything you need for a fun day on the lake — all in one place.
                </p>
                <ul
                  className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-pine-700"
                  aria-label="Store items available at the marina"
                >
                  {STORE_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-0.5 text-lake-500">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Lifestyle photo */}
            <Reveal delay={240}>
              {aboutImg ? (
                <div className="relative aspect-[16/9] overflow-hidden rounded-4xl">
                  <Image
                    src={aboutImg}
                    alt="Families enjoying a day out on Lake Sonoma"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="photo-fallback aspect-[16/9] rounded-4xl"
                />
              )}
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ------------------------------------------ FEATURED BOAT RENTALS */}
      <Section tone="sand" spacing="loose">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-3">Featured</p>
              <h2 className="text-pine-900">Boat Rentals</h2>
            </div>
            <Link
              href="/rentals"
              className="text-sm font-semibold text-lake-700 underline-offset-4 hover:text-lake-800 hover:underline focus-visible:outline focus-visible:outline-3"
              aria-label="View all boat rentals"
            >
              View all rentals →
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.singenuityId} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <div className="mt-10 flex justify-center">
            <Link href="/rentals" className="btn-primary">
              Explore the Full Fleet
            </Link>
          </div>
        </Reveal>
      </Section>

      {/* ---------------------------------------------------- REVIEWS */}
      {REVIEWS.length > 0 && (
        <Section tone="white" spacing="loose">
          <Reveal>
            <div className="text-center">
              <p className="eyebrow mb-4">Our Reviews</p>
              <h2 className="text-pine-900">
                Best Boat Rentals in Healdsburg, CA
              </h2>
              {(() => {
                const rated = REVIEWS.filter((r) => typeof r.stars === "number");
                const avg =
                  rated.reduce((s, r) => s + (r.stars ?? 0), 0) / (rated.length || 1);
                return (
                  <p className="mt-4 inline-flex items-center gap-2 text-pine-700">
                    <Stars count={Math.round(avg)} />
                    <span className="font-semibold text-pine-900">{avg.toFixed(1)}</span>
                    <span className="text-pine-500">· {rated.length} guest reviews</span>
                  </p>
                );
              })()}
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.author} delay={i * 80}>
                <figure className="flex h-full flex-col rounded-4xl border border-pine-100 bg-sand-50 px-7 py-7 shadow-soft">
                  <Stars count={r.stars ?? 5} />
                  <blockquote className="mt-4 flex-1 text-base leading-relaxed text-pine-700">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 text-sm font-semibold text-lake-700">
                    — {r.author}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <p className="mt-10 text-center text-sm text-pine-400">
              As reviewed on{" "}
              {REVIEW_PLATFORMS.map((platform, i) => (
                <span key={platform.name}>
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lake-700 underline-offset-4 hover:underline"
                  >
                    {platform.name}
                  </a>
                  {i < REVIEW_PLATFORMS.length - 1 && <span aria-hidden="true"> · </span>}
                </span>
              ))}
            </p>
          </Reveal>
        </Section>
      )}

      {/* ------------------------------------------- EXPERIENCE CTA BAND */}
      <section
        className="relative isolate flex min-h-[44vh] w-full items-center overflow-hidden"
        aria-label="Book your Lake Sonoma experience"
      >
        {/* Background photo */}
        {ctaBgImg ? (
          <Image
            src={ctaBgImg}
            alt=""
            fill
            sizes="100vw"
            className="-z-10 object-cover"
          />
        ) : (
          <div aria-hidden="true" className="photo-fallback absolute inset-0 -z-10" />
        )}
        <div aria-hidden="true" className="photo-overlay absolute inset-0 -z-10" />

        <Container>
          <Reveal>
            <div className="mx-auto max-w-2xl py-20 text-center sm:py-28">
              <p className="eyebrow mb-4 !text-sand-200">Lake Sonoma Marina</p>
              <h2 className="text-display-lg font-medium text-white drop-shadow-sm">
                Experience Lake Sonoma!
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-sand-100/90">
                Pick your boat or patio and reserve the exact date — it only takes a minute.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <BookNowLink className="btn-primary">
                  Book Now
                </BookNowLink>
                <Link href="/patios" className="btn-ghost-light">
                  Patios &amp; Day-Use
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* -------------------------------------------------- TRUST STRIP */}
      <Section tone="pine" spacing="default">
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          {/* What's included */}
          <Reveal>
            <div>
              <h3 className="text-display-sm font-medium text-sand-100">
                What&apos;s included
              </h3>
              <ul className="mt-5 space-y-3" aria-label="Items included with every rental">
                {WHATS_INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pine-200">
                    <span aria-hidden="true" className="mt-0.5 shrink-0 text-lake-300">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Cancellation policy */}
          <Reveal delay={100}>
            <div>
              <h3 className="text-display-sm font-medium text-sand-100">
                Easy cancellation
              </h3>
              <ul className="mt-5 space-y-3" aria-label="Cancellation policy details">
                {CANCELLATION_POLICY.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pine-200">
                    <span aria-hidden="true" className="mt-0.5 shrink-0 text-lake-300">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Hours */}
          <Reveal delay={200}>
            <div>
              <h3 className="text-display-sm font-medium text-sand-100">
                Open year&#8209;round
              </h3>
              <ul className="mt-5 space-y-3" aria-label="Marina operating hours">
                {HOURS.map((h) => (
                  <li key={h.season} className="text-sm leading-relaxed text-pine-200">
                    <span className="font-semibold text-sand-200">{h.season}:</span>{" "}
                    {h.value}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-pine-400">
                {SITE.address.city}, {SITE.address.region} ·{" "}
                <a
                  href={SITE.phoneHref}
                  className="font-medium text-lake-300 underline-offset-4 hover:text-lake-200 hover:underline focus-visible:outline focus-visible:outline-3 focus-visible:outline-lake-400"
                >
                  {SITE.phone}
                </a>
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-block text-sm font-semibold text-lake-300 underline-offset-4 hover:text-lake-200 hover:underline focus-visible:outline focus-visible:outline-3 focus-visible:outline-lake-400"
                aria-label="Plan your visit to Lake Sonoma Marina"
              >
                Plan your visit →
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
