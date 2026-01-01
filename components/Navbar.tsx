import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6 ">
      <Link
        href="/"
        className="text-2xl font-[--font-serif]"
      >
        Yoursana
      </Link>

      <div className="space-x-6 font-[--font-sans]">
        <Link href="/collection">Collection</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
