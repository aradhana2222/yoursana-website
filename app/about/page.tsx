export default function About() {
  return (
    <main className="min-h-screen bg-[var(--color-deepBlack)] px-6 md:px-12 py-24 text-[var(--color-babyPink)]">
      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl mb-8 font-[--font-serif] tracking-wide">
          About the Brand
        </h1>

        {/* Brand story */}
        <p className="leading-relaxed font-[--font-sans] opacity-90 text-lg">
          Yoursana was created with a focus on comfort,
          softness, and intentional design.
          <br /><br />
          Every piece is made to order — reducing waste
          and prioritizing quality over quantity.
        </p>

        {/* Divider */}
        <div className="my-20 h-px w-24 bg-[var(--color-babyPink)]/40" />
      </div>
    </main>
  );
}
