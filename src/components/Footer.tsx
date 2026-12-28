import Link from "next/link";
import Contact from "@/components/Contact";
import FooterStatus from "@/components/FooterStatus";
import Still from "@/components/Still";
import { collaboration, telegram } from "@/data/contact";

const Footer = () => (
  <footer id="contact" className="relative isolate overflow-clip pt-[clamp(7rem,15vw,15rem)]">
    <Still
      name="steel"
      alt=""
      width={1100}
      height={957}
      className="foot-ring"
    />
    <div className="shell pb-8">
      <p className="lede text-soft" data-m="light">
        {collaboration}
      </p>
      <h2 className="display mt-5 text-[clamp(2.75rem,8.2vw,10rem)] !leading-[0.92]">
        <a
            href={telegram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-hot"
          >
          <span className="block" data-m="drop" data-span="0.36">
            Build something with me.
          </span>
        </a>
      </h2>
      <Contact className="mt-[clamp(3rem,6vw,6rem)]" />
      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-line pt-5 text-soft">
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
