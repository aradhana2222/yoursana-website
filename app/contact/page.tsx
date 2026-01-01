export default function Contact() {
  return (
    <main className="min-h-screen bg-[var(--color-deepBlack)] px-6 md:px-12 py-24 text-[var(--color-babyPink)]">
      <div className="max-w-3xl mx-auto">
        <h1>
        Contact
      </h1>
            <p className="mb-10 font-[--font-sans] opacity-80">
          For orders, sizing, or custom requests.
        </p>

       {/* Divider */}
        <div className="my-20 h-px w-24 bg-[var(--color-babyPink)]/40" />

        {/* Enquiries */}
        <h2 className="text-2xl mb-2 font-[--font-serif] tracking-wide">
          Enquiries
        </h2>
  

        {/* Form */}
        <form
          action="mailto:aradh.misha@icloud.com"
          method="POST"
          encType="text/plain"
          className="space-y-8 font-[--font-sans]"
        >
          <input
            type="text"
            name="Name"
            placeholder="Your name"
            required
            className="w-full bg-transparent border-b border-[var(--color-babyPink)]/50 px-1 py-3 outline-none placeholder:opacity-60 focus:border-[var(--color-babyPink)] transition"
          />

          <input
            type="email"
            name="Email"
            placeholder="Your email"
            required
            className="w-full bg-transparent border-b border-[var(--color-babyPink)]/50 px-1 py-3 outline-none placeholder:opacity-60 focus:border-[var(--color-babyPink)] transition"
          />

          <textarea
            name="Message"
            placeholder="Your message"
            rows={4}
            required
            className="w-full bg-transparent border-b border-[var(--color-babyPink)]/50 px-1 py-3 outline-none placeholder:opacity-60 focus:border-[var(--color-babyPink)] transition resize-none"
          />

          <button
            type="submit"
            className="inline-flex items-center gap-2 mt-8 px-10 py-3 border border-[var(--color-babyPink)] text-sm tracking-widest uppercase hover:bg-[var(--color-babyPink)] hover:text-black transition"
          >
            Send Enquiry →
          </button>
        </form>
        </div>
    </main>
  );
}
