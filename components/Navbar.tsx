"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  User as UserIcon,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useCart } from "@/components/CartProvider";
import { LogoutButton } from "@/components/LogoutButton";
import { SearchModal } from "@/components/SearchModal";
import { authClient } from "@/lib/auth-client";
import { getInitials } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/profile", label: "My Profile" },
];

interface SessionUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();

  const [user, setUser] = useState<SessionUser | null>(null);
  const [isPending, setIsPending] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadSession() {
      try {
        const res = await authClient.getSession();
        if (!active) return;
        setUser((res?.data?.user as SessionUser | undefined) ?? null);
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setIsPending(false);
      }
    }
    loadSession();

    const onAuthChanged = () => {
      loadSession();
    };
    window.addEventListener("suncart:auth-changed", onAuthChanged);
    return () => {
      active = false;
      window.removeEventListener("suncart:auth-changed", onAuthChanged);
    };
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-cream/95 backdrop-blur-md border-b border-forest/10 shadow-[0_6px_24px_-16px_rgba(23,59,53,0.18)]"
            : "bg-cream/90 backdrop-blur-sm border-b border-forest/8"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: SunCart Logo */}
          <Link
            href="/"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40 rounded-lg"
            aria-label="SunCart Home"
          >
            <BrandMark />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1 rounded-full bg-cream-soft/80 px-2 py-1.5 border border-forest/8"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-forest text-cream shadow-sm"
                      : "text-ink hover:text-forest hover:bg-forest/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-forest/8 hover:text-forest transition-colors cursor-pointer"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag with ${totalItems} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-forest/8 hover:text-forest transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {totalItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-sunshine px-1 text-[11px] font-bold text-forest shadow-sm">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            {/* Desktop Auth Actions */}
            <div className="hidden md:flex items-center gap-2 pl-2 border-l border-forest/12">
              {isPending ? (
                <div className="h-9 w-28 rounded-full bg-forest/8 animate-pulse" />
              ) : user ? (
                <div className="flex items-center gap-2.5">
                  <Link
                    href="/profile"
                    title={user.name || user.email || "My Profile"}
                    className="group flex items-center gap-2 rounded-full border border-forest/15 bg-white/80 pl-1 pr-3 py-1 hover:border-forest/35 transition-colors"
                  >
                    {user.image ? (
                      <img
                        src={user.image}
                        alt={user.name || "User avatar"}
                        className="h-7 w-7 rounded-full object-cover bg-cream-deep"
                      />
                    ) : (
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest text-[11px] font-semibold text-sunshine">
                        {getInitials(user.name)}
                      </span>
                    )}
                    <span className="max-w-24 truncate text-xs font-medium text-forest">
                      {user.name?.split(" ")[0] || "Account"}
                    </span>
                  </Link>
                  <LogoutButton className="inline-flex items-center gap-1.5 rounded-full border border-forest/18 bg-transparent px-3.5 py-2 text-xs font-medium text-forest hover:bg-forest hover:text-cream transition-colors cursor-pointer" />
                </div>
              ) : (
                <>
                  <Link
                    href="/login"
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      pathname === "/login"
                        ? "bg-forest/10 text-forest"
                        : "text-forest hover:bg-forest/6"
                    }`}
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="rounded-full bg-forest px-4.5 py-2 text-sm font-medium text-cream shadow-sm hover:bg-forest-light transition-colors"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-forest/12 bg-white/60 text-forest hover:bg-forest/8 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-forest/10 bg-cream-soft/98 backdrop-blur-lg animate__animated animate__fadeInDown animate__faster">
            <div className="mx-auto max-w-7xl px-4 py-5 space-y-4">
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        active
                          ? "bg-forest text-cream"
                          : "text-ink hover:bg-forest/6"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="border-t border-forest/10 pt-4">
                {user ? (
                  <div className="space-y-3">
                    <Link
                      href="/profile"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-xl bg-white/80 p-3 border border-forest/10"
                    >
                      {user.image ? (
                        <img
                          src={user.image}
                          alt={user.name || "User avatar"}
                          className="h-10 w-10 rounded-full object-cover bg-cream-deep"
                        />
                      ) : (
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-sm font-semibold text-sunshine">
                          {getInitials(user.name)}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-forest">
                          {user.name || "SunCart Member"}
                        </p>
                        <p className="truncate text-xs text-ink-muted">
                          {user.email}
                        </p>
                      </div>
                    </Link>
                    <LogoutButton
                      onLoggedOut={() => setMobileOpen(false)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-forest/20 bg-white py-2.5 text-sm font-medium text-forest hover:bg-forest hover:text-cream transition-colors"
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-forest/25 bg-white py-2.5 text-sm font-medium text-forest"
                    >
                      <UserIcon className="h-4 w-4" />
                      Login
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center justify-center rounded-full bg-forest py-2.5 text-sm font-medium text-cream"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
