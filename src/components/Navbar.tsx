"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandMark from "@/components/BrandMark";

const links = ["About", "Influence", "Blog", "Agents", "Now", "Assets"] as const;

const Navbar = () => {
  const pathname = usePathname();

  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 pt-4 sm:pt-5">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="hover-hot flex items-center gap-3 py-2 font-medium"
        >
          <BrandMark className="size-8" title="" />
          Ikhwanul Husna
        </Link>
        <a
          href="#contact"
          className="hover-hot py-2 font-medium sm:order-last sm:-ml-6 sm:pl-2"
        >
          Contact
        </a>
        <nav aria-label="Main" className="w-full sm:ml-auto sm:w-auto">
          <ul className="flex justify-between sm:gap-8">
            {links.map((item) => {
              const href = `/${item.toLowerCase()}`;
              const active =
                pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li
                  key={item}
                  className={item === "Now" ? "max-[379px]:hidden" : undefined}
                >
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`hover-hot inline-block py-2 font-medium ${active ? "text-hot" : ""}`}
                  >
                    {item}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
