import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Directions" };

const options = [
  { key: "A", name: "Private office", href: "/directions/office", shot: "/directions/pick-a.webp" },
  { key: "B", name: "Tech founder", href: "/directions/machine", shot: "/directions/pick-b.webp" },
  { key: "C", name: "Operator", href: "/directions/operator", shot: "/directions/pick-c.webp" },
];

export default function Directions() {
  return (
    <main className="min-h-screen bg-white px-5 py-10 font-[system-ui] text-[#111] md:px-10">
      <h1 className="text-2xl font-semibold">Pilih arah desain homepage</h1>
      <p className="mt-2 text-[#555]">Buka satu-satu, gerakin mouse atau scroll biar animasinya jalan.</p>
      <ul className="mt-8 grid gap-8 md:grid-cols-3">
        {options.map((option) => (
          <li key={option.key}>
            <Link href={option.href} className="block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={option.shot} alt="" width={1440} height={900} className="w-full" />
              <span className="mt-3 block text-lg font-medium">
                {option.key}. {option.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
