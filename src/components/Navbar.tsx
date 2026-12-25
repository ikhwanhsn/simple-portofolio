"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandMark from "@/components/BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = ["Work", "About", "Blog", "Agents", "Now", "Assets"] as const;

const Navbar = () => {
  const pathname = usePathname();

  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 pt-4 sm:pt-6">
        <Link href="/" aria-label="Ikhwanul Husna home" className="py-1">
          <BrandMark className="size-11 sm:size-12" title="" />
        </Link>
        <nav
          aria-label="Main"
          className="order-3 w-full sm:order-none sm:ml-auto sm:w-auto"
        >
          <ul className="flex justify-between max-[350px]:text-base sm:justify-end sm:gap-7">
            {links.map((item) => {
              const href = item === "Work" ? "/" : `/${item.toLowerCase()}`;
              const active =
                href === "/"
                  ? pathname === "/"
                  : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={item}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className="inline-block py-2 font-bold"
                  >
                    <span
                      className="slit slit-quiet"
                      style={
                        active ? { backgroundSize: "100% 3px" } : undefined
                      }
                    >
                      {item}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Navbar;
