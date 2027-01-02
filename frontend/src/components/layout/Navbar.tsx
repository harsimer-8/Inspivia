"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import InspiviaLogo from "@/components/ui/InspiviaLogo";
import { Menu, X } from "lucide-react";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/team", label: "Our Team" },
  { href: "/community", label: "Community" },
  { href: "/webinars", label: "Webinars" },
  { href: "/plans", label: "Plans" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        mobileMenuOpen
          ? "py-3 bg-forest-green border-b border-beige/10"
          : scrolled
          ? "py-3 bg-forest-green/85 backdrop-blur-md border-b border-beige/10 shadow-lg"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <InspiviaLogo href="/" size="sm" />

        {/* Desktop Navigation Links */}
        <nav
          className="hidden xl:flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-midnight-green/35 border border-beige/15 backdrop-blur-md"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${
                  isActive
                    ? "bg-beige/15 text-rosy-brown font-semibold"
                    : "text-beige/80 hover:text-beige hover:bg-beige/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2 rounded-xl bg-midnight-green/40 border border-beige/15 text-beige hover:text-rosy-brown transition-colors"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
          <div className="xl:hidden absolute left-0 right-0 top-full h-[calc(100dvh-100%)] bg-forest-green p-6 overflow-y-auto">          <nav className="space-y-3 pt-4">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-5 py-3.5 rounded-2xl text-base font-serif font-bold transition-all ${
                    isActive
                      ? "bg-rosy-brown/20 text-rosy-brown border border-rosy-brown/30"
                      : "text-beige/85 hover:text-beige hover:bg-beige/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
