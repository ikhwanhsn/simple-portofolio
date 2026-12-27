import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import { profile } from "@/data/profile";
import { companies, earlier, letters, links, nav } from "@/lib/directions";
import Chapters from "./Chapters";
import Ring from "./Ring";
import s from "./machine.module.css";

const archivo = Archivo({ subsets: ["latin"], weight: "variable", axes: ["wdth"], variable: "--archivo" });

export const metadata: Metadata = { title: "Direction B" };

const RINGS: Record<string, string> = {
  "Syra AI": "/directions/ring-syra.webp",
  Agentrail: "/directions/ring-none.webp",
  S3Labs: "/directions/ring-s3.webp",
};

export default function Machine() {
  const { agents } = profile.workforce;
  return (
    <main className={`${s.page} ${archivo.variable}`}>
      <section className={s.hero}>
        <Ring
          className={s.ring}
          alt={`A machined metal ring of ${agents} blades with a single light travelling from one blade to the next`}
        />
        <header className={s.head}>
          <p>{profile.name}</p>
          <nav aria-label="Main">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <div className={s.lead}>
          <h1>
            Scale with agents,
            <br />
            not headcount.
          </h1>
          <div className={s.sub}>
            <p>
              I&rsquo;m {profile.name}, founder of Syra AI and Agentrail and CTO of S3Labs. I build AI
              products end to end, from idea to launch.
            </p>
            <p>
              {agents} blades, one for each agent.
              <br />
              One human directing them.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="companies" className={s.companies}>
        <h2 id="companies">Companies</h2>
        <Chapters chapters={companies.map((company) => ({ ...company, ring: RINGS[company.org] }))} />
      </section>

      <section className={s.record}>
        <h2>Record</h2>
        <ul>
          {[...profile.misc.map((m) => ({ ...m, name: m.title })), ...earlier].map((item) => (
            <li key={item.name}>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <span>{item.name}</span>
                <time>{item.year}</time>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.record}>
        <h2>Writing</h2>
        <ul>
          {letters.slice(0, 5).map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>
                <span>{post.title}</span>
                <time dateTime={post.date}>{post.displayDate}</time>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <footer className={s.foot}>
        <p>
          <a href={links[0].href}>Build something with me.</a>
        </p>
        <ul>
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </main>
  );
}
