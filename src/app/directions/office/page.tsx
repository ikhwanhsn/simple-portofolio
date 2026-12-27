import type { Metadata } from "next";
import localFont from "next/font/local";
import { Hanken_Grotesk } from "next/font/google";
import Link from "next/link";
import LiveCanvas from "@/components/LiveCanvas";
import { profile } from "@/data/profile";
import { companies, earlier, letters, links, nav } from "@/lib/directions";
import s from "./office.module.css";

const caslon = localFont({ src: "../fonts/caslon-condensed.woff2", weight: "400 700", variable: "--caslon" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: "variable", variable: "--hanken" });

export const metadata: Metadata = { title: "Direction A" };

export default function Office() {
  return (
    <main className={`${s.page} ${caslon.variable} ${hanken.variable}`}>
      <section className={s.hero}>
        <LiveCanvas
          scene="semeru"
          wide="/directions/semeru-wide.webp"
          tall="/directions/semeru-tall.webp"
          alt="Engraving of Mount Semeru rising behind the Bromo caldera in East Java"
          className={s.plate}
        />
        <nav className={s.nav} aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={s.masthead}>
          <h1>{profile.name}</h1>
          <p>
            Founder of {companies[0].org} and {companies[1].org}. CTO of {companies[2].org}.
          </p>
        </div>
        <p className={s.caption}>Mount Semeru, East Java. Drawn from elevation data.</p>
      </section>

      <section className={s.statement}>
        <p>
          I build AI products end to end, from idea to launch, with a small team of agents. One human
          directing, products that research, ship, earn, and execute.
        </p>
      </section>

      <section className={s.companies} aria-labelledby="companies">
        <h2 id="companies" className={s.label}>
          Companies
        </h2>
        {companies.map((company) => (
          <article key={company.org} className={s.company}>
            <div className={s.words}>
              <h3>
                <a href={company.url} target="_blank" rel="noopener noreferrer">
                  {company.org}
                </a>
              </h3>
              <p className={s.role}>
                {company.title}, since {company.since}
              </p>
              <p className={s.about}>{company.description}</p>
            </div>
            <a
              href={company.url}
              target="_blank"
              rel="noopener noreferrer"
              className={s.print}
              tabIndex={-1}
              aria-hidden
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={company.shot} alt="" width={1400} height={777} loading="lazy" decoding="async" />
            </a>
          </article>
        ))}
      </section>

      <section className={s.register}>
        <div>
          <h2 className={s.label}>Earlier work</h2>
          <ul>
            {earlier.map((item) => (
              <li key={item.name}>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  <span>{item.name}</span>
                  <time>{item.year}</time>
                </a>
              </li>
            ))}
            {profile.experience.map((item) =>
              item.url && earlier.some((e) => e.url === item.url) ? null : (
                <li key={item.name}>
                  <div>
                    <span>{item.name}</span>
                    <time>{item.year}</time>
                  </div>
                </li>
              ),
            )}
          </ul>
        </div>
        <div>
          <h2 className={s.label}>Recognition</h2>
          <ul>
            {profile.misc.map((item) => (
              <li key={item.title}>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  <span>{item.title}</span>
                  <time>{item.year}</time>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.letters}>
        <h2 className={s.label}>Writing</h2>
        <ul>
          {letters.slice(0, 4).map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>
                <h3>{post.title}</h3>
                <time dateTime={post.date}>{post.displayDate}</time>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <footer className={s.foot}>
        <p className={s.sign}>{profile.thesis}.</p>
        <ul>
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p>{profile.location}</p>
      </footer>
    </main>
  );
}
