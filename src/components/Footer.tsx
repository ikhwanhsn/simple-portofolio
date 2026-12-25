import Link from "next/link";
import Contact from "@/components/Contact";
import FooterStatus from "@/components/FooterStatus";
import Kayon from "@/components/art/Kayon";
import { profile } from "@/data/profile";

const collabMailto = `mailto:${profile.contact.email}?subject=${encodeURIComponent(
  "Let's build together",
)}&body=${encodeURIComponent("Hi Ikhwan,\n\nI'd like to collaborate on...")}`;

const Footer = () => (
  <footer className="mt-28 bg-ink text-cloth dark:bg-[#0f080b]">
    <div className="shell relative grid gap-12 pb-10 pt-20 md:grid-cols-[1fr_minmax(0,20rem)]">
      <div className="flex flex-col items-start">
        <h2 className="display title-lg max-w-[13ch]">
          Open to contribute and build together.
        </h2>
        <p className="lede mt-5">I can help with agents.</p>
        <a
          href={collabMailto}
          className="tag mt-8"
          style={
            {
              "--tag-fill": "rgb(var(--highlight))",
              "--tag-text": "rgb(var(--ink))",
            } as React.CSSProperties
          }
        >
          Let&apos;s build together
        </a>
        <Contact className="mt-8" />
      </div>

      <div
        className="mx-auto w-44 self-end [--cut:rgb(23_17_15)] [--leather:rgb(228_73_43)] md:-mt-36 md:w-full"
        data-sway
      >
        <div className="swing origin-bottom [--reach:3deg]">
          <Kayon />
        </div>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-cloth/25 pt-6 text-[1.0625rem] md:col-span-2">
        <p>© 2026 Ikhwanul Husna. Built by one human + agents.</p>
        <p className="max-w-[46ch] text-cloth/80">
          A kayon opens and closes every wayang show. This one has{" "}
          {profile.workforce.agents} cuts, one for each agent.
        </p>
        <FooterStatus>
          <Link href="/now" className="slit">
            Now
          </Link>
        </FooterStatus>
      </div>
    </div>
  </footer>
);

export default Footer;
