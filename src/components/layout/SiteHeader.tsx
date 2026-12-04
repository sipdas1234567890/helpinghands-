"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";

interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
}

const SERVICES_ITEMS: NavDropdownItem[] = [
  {
    label: "All Services Overview",
    description: "Explore our three core business verticals",
    href: "/services",
  },
  {
    label: "Assistive Technology & Accessibility",
    description: "Wearables, GloveCom & hospital pilot studies",
    href: "/services#assistive-tech",
  },
  {
    label: "Hackathon & Startup Development",
    description: "MVP guidance, BMC & pitch readiness",
    href: "/services#hackathon-startup",
  },
  {
    label: "EdTech & Practical Training",
    description: "Embedded systems, IoT, robotics & hardware kits",
    href: "/services#edtech-training",
  },
];

const PRODUCTS_ITEMS: NavDropdownItem[] = [
  {
    label: "Product Portfolio",
    description: "Assistive communication hardware & roadmap",
    href: "/products",
  },
  {
    label: "GloveCom — Translator Glove",
    description: "Flagship customisable sign language translator",
    href: "/products/glovecom",
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [dropdownState, setDropdownState] = useState<{
    forPath: string;
    value: "services" | "products" | null;
  }>({ forPath: pathname, value: null });
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(null);

  const openDropdown = dropdownState.forPath === pathname ? dropdownState.value : null;
  const mobileOpen = mobileOpenForPath === pathname;

  const setOpenDropdown = (
    updater:
      | "services"
      | "products"
      | null
      | ((prev: "services" | "products" | null) => "services" | "products" | null)
  ) => {
    setDropdownState((prev) => {
      const current = prev.forPath === pathname ? prev.value : null;
      const next = typeof updater === "function" ? updater(current) : updater;
      return { forPath: pathname, value: next };
    });
  };

  const setMobileOpen = (updater: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenForPath((prev) => {
      const current = prev === pathname;
      const next = typeof updater === "function" ? updater(current) : updater;
      return next ? pathname : null;
    });
  };

  const navRef = useRef<HTMLElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  // Handle Escape and outside click for desktop dropdowns & mobile drawer
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownState({ forPath: pathname, value: null });
        if (mobileOpen) {
          setMobileOpenForPath(null);
          mobileMenuButtonRef.current?.focus();
        }
      }

      // Accessible focus trap inside open mobile drawer
      if (mobileOpen && event.key === "Tab" && mobileDrawerRef.current) {
        const focusable = mobileDrawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setDropdownState({ forPath: pathname, value: null });
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileOpen, pathname]);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      const firstFocusable = mobileDrawerRef.current?.querySelector<HTMLElement>("button, a");
      firstFocusable?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleDropdownEnter = (key: "services" | "products") => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(key);
  };

  const handleDropdownLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#7C3AED] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <header className="glass-header sticky top-0 z-40 h-[72px] w-full">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex min-h-[44px] items-center gap-3 rounded-lg pr-2 transition-opacity duration-200 hover:opacity-90"
          >
            <BrandLogo className="h-9 w-9 shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="font-heading text-base font-bold tracking-tight text-[#F8FAFC] sm:text-lg">
                Helping Hands
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C084FC]">
                A Voice for Voiceless
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <Link
              href="/"
              className={`inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors duration-200 ${
                isActive("/")
                  ? "text-[#F8FAFC] bg-white/[0.06]"
                  : "text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04]"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors duration-200 ${
                isActive("/about")
                  ? "text-[#F8FAFC] bg-white/[0.06]"
                  : "text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04]"
              }`}
            >
              About Us
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter("services")}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "services"}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === "services" ? null : "services"))
                }
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors duration-200 ${
                  isActive("/services")
                    ? "text-[#F8FAFC] bg-white/[0.06]"
                    : "text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04]"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 stroke-[1.6] transition-transform duration-200 ${
                    openDropdown === "services" ? "rotate-180 text-[#C084FC]" : ""
                  }`}
                />
              </button>

              {openDropdown === "services" && (
                <div
                  role="menu"
                  aria-label="Services submenu"
                  className="glass-card absolute left-0 top-[calc(100%+8px)] w-80 p-2 shadow-2xl shadow-black/70"
                >
                  {SERVICES_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3.5 py-2.5 transition-colors duration-150 hover:bg-[#7C3AED]/15"
                    >
                      <div className="text-sm font-medium text-[#F8FAFC]">{item.label}</div>
                      <div className="mt-0.5 text-xs text-[#A1A1AA]">{item.description}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter("products")}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "products"}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === "products" ? null : "products"))
                }
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors duration-200 ${
                  isActive("/products")
                    ? "text-[#F8FAFC] bg-white/[0.06]"
                    : "text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04]"
                }`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-4 w-4 stroke-[1.6] transition-transform duration-200 ${
                    openDropdown === "products" ? "rotate-180 text-[#C084FC]" : ""
                  }`}
                />
              </button>

              {openDropdown === "products" && (
                <div
                  role="menu"
                  aria-label="Products submenu"
                  className="glass-card absolute left-0 top-[calc(100%+8px)] w-80 p-2 shadow-2xl shadow-black/70"
                >
                  {PRODUCTS_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3.5 py-2.5 transition-colors duration-150 hover:bg-[#7C3AED]/15"
                    >
                      <div className="text-sm font-medium text-[#F8FAFC]">{item.label}</div>
                      <div className="mt-0.5 text-xs text-[#A1A1AA]">{item.description}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/programmes"
              className={`inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors duration-200 ${
                isActive("/programmes")
                  ? "text-[#F8FAFC] bg-white/[0.06]"
                  : "text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04]"
              }`}
            >
              Programmes
            </Link>

            <Link
              href="/achievements"
              className={`inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors duration-200 ${
                isActive("/achievements")
                  ? "text-[#F8FAFC] bg-white/[0.06]"
                  : "text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04]"
              }`}
            >
              Achievements
            </Link>

            <Link
              href="/collaborations"
              className={`inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors duration-200 ${
                isActive("/collaborations")
                  ? "text-[#F8FAFC] bg-white/[0.06]"
                  : "text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/[0.04]"
              }`}
            >
              Collaborations
            </Link>
          </nav>

          {/* Header CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden min-h-[44px] items-center gap-1.5 rounded-[10px] bg-[#7C3AED] px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#A855F7] sm:inline-flex"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
            </Link>

            <button
              ref={mobileMenuButtonRef}
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/10 bg-[#13131A] text-[#F8FAFC] transition-colors duration-200 hover:border-[#A855F7]/50 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5 stroke-[1.75]" />
              ) : (
                <Menu className="h-5 w-5 stroke-[1.75]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
            onClick={() => {
              setMobileOpen(false);
              mobileMenuButtonRef.current?.focus();
            }}
          />
          <div
            id="mobile-navigation-drawer"
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            data-lenis-prevent
            className="fixed right-0 top-0 flex h-full w-full max-w-sm flex-col overflow-y-auto border-l border-[#A855F7]/20 bg-[#0B0B0F] p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <BrandLogo className="h-8 w-8" />
                <span className="font-heading text-base font-bold text-[#F8FAFC]">
                  Helping Hands
                </span>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => {
                  setMobileOpen(false);
                  mobileMenuButtonRef.current?.focus();
                }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/10 bg-[#13131A] text-[#F8FAFC]"
              >
                <X className="h-5 w-5 stroke-[1.75]" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="mt-5 flex flex-1 flex-col gap-1.5">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services Overview", href: "/services" },
                { label: "— Assistive Technology", href: "/services#assistive-tech", sub: true },
                { label: "— Hackathon & Startup Dev", href: "/services#hackathon-startup", sub: true },
                { label: "— EdTech Training", href: "/services#edtech-training", sub: true },
                { label: "Products Portfolio", href: "/products" },
                { label: "— GloveCom Translator Glove", href: "/products/glovecom", sub: true },
                { label: "Programmes", href: "/programmes" },
                { label: "Achievements (2023–2026)", href: "/achievements" },
                { label: "Collaborations", href: "/collaborations" },
                { label: "FAQ", href: "/faq" },
                { label: "Events", href: "/events" },
                { label: "Blog & Insights", href: "/blog" },
                { label: "Careers", href: "/careers" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium transition-colors ${
                    link.sub ? "pl-6 text-[#A1A1AA]" : "text-[#F8FAFC]"
                  } ${isActive(link.href) ? "bg-[#7C3AED]/20 text-[#C084FC]" : "hover:bg-white/[0.05]"}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-6 border-t border-white/10 pt-4">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A855F7]"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
