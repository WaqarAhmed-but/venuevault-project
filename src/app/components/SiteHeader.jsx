"use client";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
export default function SiteHeader() 
{
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#C5A46D]/30 bg-[var(--background)]/95 backdrop-blur-md">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold tracking-wide">
                Venue<span className="text-[#C5A46D]">Vault</span>
            </Link>
            {/* Navigation */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                <Link href="/" className="hover:text-[#C5A46D] transition">
                    Home
                </Link>
                <Link href="/venues" className="hover:text-[#C5A46D] transition">
                    Venues
                </Link>
                <Link href="/categories" className="hover:text-[#C5A46D] transition">
                    Categories
                </Link>
                <Link href="/about" className="hover:text-[#C5A46D] transition">
                    About Us
                </Link>
                <Link href="/contact" className="hover:text-[#C5A46D] transition">
                    Contact
                </Link>
            </div>
            {/* Actions */}
            <div className="flex items-center gap-4">
                <ThemeToggle />
                <Link
                    href="/venues"
                    className="hidden sm:inline-flex px-5 py-3 rounded-full bg-[#C5A46D] text-white font-semibold hover:opacity-90 transition"
                >
                    Explore Venues
                </Link>
            </div>
        </nav>
    </header>);
}