"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import Button from "./Button";
import { ROUTES } from "@/lib/routes";

interface NavLink {
  label: string;
  href: string;
  /** Path that marks the link active, when it differs from `href` */
  activePath?: string;
}

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  // Lands on the home page's "Upcoming Forums" section; highlighted on /events/* pages
  { label: "Programmes & Events", href: ROUTES.upcomingForums, activePath: "/events" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMobileMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header ref={headerRef} className="absolute top-0 z-50 w-full bg-transparent pt-4 lg:pt-6">
      <div className="container-page">
        {/* Figma: 1200 × 76, padding 12/12/12/16 */}
        <nav className="flex items-center justify-between rounded-[var(--radius-md)] bg-[var(--color-bg-page)] py-3 pl-4 pr-3 shadow-[0px_8px_32px_rgba(11,31,68,0.12)]">
          {/* Logo */}
          <Link href="/" onClick={closeMenu} className="h-[52px] w-[52px] shrink-0">
            <Image src={'/images/Logo.svg'} alt="GISL" width={52} height={52} />
          </Link>

          {/* Desktop Nav */}
          {/* usePathname needs a Suspense boundary with cacheComponents (dynamic routes like /events/[slug]) */}
          <Suspense fallback={<NavLinks pathname={null} />}>
            <ActiveNavLinks />
          </Suspense>

          <div className="flex items-center gap-2">
            {/* Visibility on a wrapper: Button.css (unlayered) would override a `hidden` utility */}
            <div className="hidden sm:block">
              <Button variant="primary" size="md" href={ROUTES.upcomingForums} onClick={closeMenu}>
                Upcoming Forums
              </Button>
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-main)] transition-colors hover:bg-[var(--blue-100)] lg:hidden"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="mt-2 rounded-[var(--radius-md)] bg-[var(--color-bg-page)] p-3 shadow-[0px_8px_32px_rgba(11,31,68,0.12)] lg:hidden"
          >
            <Suspense fallback={<NavLinks pathname={null} mobile onNavigate={closeMenu} />}>
              <ActiveNavLinks mobile onNavigate={closeMenu} />
            </Suspense>
            <div className="mt-3 sm:hidden">
              <Button
                variant="primary"
                size="md"
                className="w-full"
                href={ROUTES.upcomingForums}
                onClick={closeMenu}
              >
                Upcoming Forums
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

interface NavLinksProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

function ActiveNavLinks(props: NavLinksProps) {
  return <NavLinks pathname={usePathname()} {...props} />;
}

function NavLinks({ pathname, mobile = false, onNavigate }: NavLinksProps & { pathname: string | null }) {
  const isActive = ({ href, activePath }: NavLink) => {
    if (pathname === null) return false;
    const path = activePath ?? href;
    return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <ul className={mobile ? "flex flex-col gap-1" : "hidden items-center gap-1 lg:flex"}>
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            onClick={onNavigate}
            aria-current={isActive(link) ? "page" : undefined}
            className={`text-sm font-medium leading-5 px-4 py-2 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--blue-100)] hover:text-[var(--color-primary)] ${mobile ? "block py-3" : ""
              } ${isActive(link)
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
