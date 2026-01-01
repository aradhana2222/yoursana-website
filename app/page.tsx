import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="relative min-h-[90vh] flex items-center px-6 md:px-12 bg-[var(--color-deepBlack)] overflow-hidden">

        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/hero.png"
            alt="Yoursana loungewear collection"
            fill
            priority
            className="object-cover object-center opacity-80"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-xl">
          <h1 className="text-4xl md:text-5xl leading-tight font-[--font-serif] text-[var(--color-babyPink)]">
            Soft silhouettes.<br />
            Bold comfort.
          </h1>

          <p className="mt-6 font-[--font-sans] text-[var(--color-babyPink)]/90">
            Limited-run tops & joggers. Made to order.
            Designed with intention.
          </p>

          <Link
            href="/collection"
            className="inline-block mt-8 px-10 py-3 border border-[var(--color-babyPink)] text-[var(--color-babyPink)] hover:bg-[var(--color-babyPink)] hover:text-black transition"
          >
            View Collection
          </Link>
        </div>

      </section>
    </main>
  );
}
