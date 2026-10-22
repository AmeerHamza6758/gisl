"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import Button from "./Button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Programmes & Events", href: "/events" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 z-50 w-full px-[40px] pt-[24px] bg-transparent">
      <nav className="mx-auto rounded-[var(--radius-md)] p-[var(--space-12)] bg-[var(--color-bg-page)] 
      flex items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="w-[52px] h-[52px]">
          <Image src={'/images/Logo.svg'} alt="GISL" width={52} height={52} />
        </Link>

        {/* Desktop Nav */}
        {/* usePathname needs a Suspense boundary with cacheComponents (dynamic routes like /events/[slug]) */}
        <Suspense fallback={<NavLinks pathname={null} />}>
          <ActiveNavLinks />
        </Suspense>
        <Button variant="primary" size="md">
          Upcomming Forums
        </Button>

        {/* Mobile Toggle */}
        {/* <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-[var(--color-text-main)] md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            )}
          </svg>
        </button> */}
      </nav>

      {/* Mobile Menu */}
      {/* {mobileMenuOpen && (
        <div className="border-t border-[var(--color-border)] md:hidden">
          <ul className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-[var(--color-text-main)] transition-colors hover:bg-[var(--color-bg-section)]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )} */}
    </header>
  );
}

function ActiveNavLinks() {
  return <NavLinks pathname={usePathname()} />;
}

function NavLinks({ pathname }: { pathname: string | null }) {
  // Nested routes (e.g. /events/wsf-2027) keep their section highlighted
  const isActive = (href: string) =>
    pathname !== null &&
    (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <ul className="hidden gap-8 md:flex">
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            aria-current={isActive(link.href) ? "page" : undefined}
            className={`text-sm font-medium px-4 py-2 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--blue-100)] hover:text-[var(--color-primary)] ${
              isActive(link.href)
                ? "bg-[var(--blue-100)] text-[var(--color-primary)]"
                : "text-[var(--color-text-main)]"
            }`}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
