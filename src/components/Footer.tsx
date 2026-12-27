import Link from "next/link";
import Contact from "@/components/Contact";
import FooterStatus from "@/components/FooterStatus";
import Still from "@/components/Still";
import { profile } from "@/data/profile";

const collabMailto = `mailto:${profile.contact.email}?subject=${encodeURIComponent(
  "Let's build together",
)}&body=${encodeURIComponent("Hi Ikhwan,\n\nI'd like to collaborate on...")}`;

const Footer = () => (
  <footer className="relative isolate overflow-clip pt-[clamp(7rem,15vw,15rem)]">
    <Still
      name="steel"
      alt=""
      width={1100}
      height={957}
      className="foot-ring"
    />
    <div className="shell pb-8">
      <p className="lede text-soft">
        Open to contribute and build together. I can help with agents.
      </p>
      <h2 className="display mt-5 text-[clamp(2.75rem,8.2vw,10rem)] !leading-[0.92]">
        <a href={collabMailto} className="hover-hot">
          Build something with me.
        </a>
      </h2>
      <Contact className="mt-[clamp(3rem,6vw,6rem)] font-medium" />
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-line pt-5 text-soft">
        <p>© 2026 Ikhwanul Husna. Built by one human + agents.</p>
        <FooterStatus>
          <Link href="/now" className="link">
            Now
          </Link>
        </FooterStatus>
      </div>
    </div>
  </footer>
);

export default Footer;
