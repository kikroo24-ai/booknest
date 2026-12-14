import { useState } from "react";
import { NavLink, Link, Outlet } from "react-router-dom";
import { IconSearch, IconFacebook, IconInstagram, IconYouTube } from "./Shared";

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/books", label: "Books" },
  { to: "/categories", label: "Categories" },
  { to: "/writers", label: "Writers" },
  { to: "/pricing", label: "Pricing" },
];

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#ffbd20] text-black">
      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        .animate-fade-in { animation: fadeIn 0.7s ease-in-out; }
        :focus-visible { outline: 2px solid currentColor; outline-offset: 3px; border-radius: 6px; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .animate-fade-in { animation: none; }
          * { transition: none !important; }
        }
      `}</style>

      <header className="px-4 pt-3 sm:px-6">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
          <Link to="/" className="text-2xl font-black">BookNest</Link>

          <div className="hidden items-center gap-6 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white md:flex">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end}
                className={({ isActive }) => `transition hover:text-[#ffbd20] ${isActive ? "text-[#ffbd20]" : ""}`}>
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3 text-sm font-semibold">
            <button type="button" aria-label="Search" className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition hover:bg-neutral-800">
              <IconSearch />
            </button>
            <Link to="/login" className="hidden hover:underline sm:inline">Log In</Link>
            <Link to="/signup" className="hidden rounded-full bg-black px-5 py-2.5 text-white transition hover:bg-neutral-800 sm:inline-block">
              Sign Up
            </Link>
            <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white md:hidden">
              {open ? "✕" : "☰"}
            </button>
          </div>
        </nav>

        {open && (
          <div className="mx-auto mt-3 max-w-[1440px] rounded-2xl bg-black p-5 text-white md:hidden">
            <ul className="space-y-3 text-sm font-semibold">
              {[...navLinks, { to: "/login", label: "Log In" }, { to: "/signup", label: "Sign Up" }].map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.end} onClick={() => setOpen(false)}
                    className={({ isActive }) => `block rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-[#ffbd20] ${isActive ? "text-[#ffbd20]" : ""}`}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <main><Outlet /></main>

      <footer className="mt-16 w-full bg-[#101010] px-6 py-12 text-white">
        <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-4">
          <div>
            <h2 className="text-2xl font-black">BookNest</h2>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">
              Your digital reading destination. Discover, explore and enjoy unlimited stories with BookNest.
            </p>
          </div>
          <div>
            <h3 className="mb-4 font-bold text-[#ffbd20]">Quick Links</h3>
            <ul className="space-y-3 text-sm text-white/70">
              {navLinks.map((l) => (
                <li key={l.to}><Link to={l.to} className="hover:text-[#ffbd20]">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-bold text-[#ffbd20]">Support</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li><a href="#help" className="hover:text-[#ffbd20]">Help Center</a></li>
              <li><a href="#privacy" className="hover:text-[#ffbd20]">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-[#ffbd20]">Terms & Conditions</a></li>
              <li><a href="#contact" className="hover:text-[#ffbd20]">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-bold text-[#ffbd20]">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#facebook" aria-label="Facebook" className="transition hover:text-[#ffbd20]"><IconFacebook /></a>
              <a href="#instagram" aria-label="Instagram" className="transition hover:text-[#ffbd20]"><IconInstagram /></a>
              <a href="#youtube" aria-label="YouTube" className="transition hover:text-[#ffbd20]"><IconYouTube /></a>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-[1440px] border-t border-white/20 pt-6 text-center text-xs text-white/50">
          © 2026 BookNest. All rights reserved.
        </div>
      </footer>
    </div>
  );
}