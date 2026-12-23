"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TbMenu2, TbX } from "react-icons/tb";

const links = [
  { href: "#alur", label: "Cara pakai" },
  { href: "#peran", label: "Fitur" },
  { href: "#akses", label: "Ajukan akses" },
  { href: "/layanan-hosting", label: "Hosting" },
  { href: "/download", label: "Aplikasi Android" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-[3px] border-dark bg-secondary pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-h-11 items-center gap-2 rounded-lg sm:gap-3">
          <Image
            src="/icons/labkom-app-icon-192.png"
            alt=""
            width={44}
            height={44}
            priority
            className="rounded-lg border-2 border-dark"
          />
          <span className="font-heading text-lg font-semibold leading-none sm:text-xl">
            LabKom
            <span className="mt-1 block font-sans text-xs font-medium text-muted-foreground">UNMUH Babel</span>
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex min-h-11 items-center rounded-lg px-3 text-[0.9375rem] font-medium decoration-orange decoration-[3px] underline-offset-8 hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/login" className="neo-btn flex min-h-11 items-center bg-orange px-4 text-dark sm:px-5">
            Masuk
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="flex size-11 items-center justify-center rounded-lg border-2 border-dark bg-white lg:hidden"
          >
            {open ? <TbX className="size-6" /> : <TbMenu2 className="size-6" />}
          </button>
        </div>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Navigasi seluler"
        hidden={!open}
        className="border-t-2 border-dark bg-secondary px-4 pb-4 sm:px-6 lg:hidden"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="flex min-h-13 items-center border-b border-dark/20 font-medium last:border-b-0"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
