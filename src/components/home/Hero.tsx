import Contact from "@/components/Contact";
import KelirStart from "@/components/KelirStart";
import { WalkAround } from "@/components/ThemeToggle";
import Kayon from "@/components/art/Kayon";
import { Shape } from "@/components/art/Puppet";
import { profile } from "@/data/profile";

const collabMailto = `mailto:${profile.contact.email}?subject=${encodeURIComponent(
  "Let's build together",
)}`;

const Hero = () => {
  const { agents } = profile.workforce;
  const [first, last] = profile.name.split(" ");

  return (
    <section className="md:flex md:h-[max(44rem,min(100svh,62rem))] md:flex-col">
      <div className="relative flex grow flex-col overflow-clip">
        <div data-kelir className="kelir lit absolute inset-0 touch-pan-y">
          <div className="scene absolute inset-0">
            <div
              data-kayon
              className="kayon absolute bottom-[-1.75rem] left-1/2 w-[min(78vw,21rem)] -translate-x-1/2 md:bottom-[-2.5vh] md:left-auto md:right-[max(3rem,calc(50vw-34rem))] md:w-[min(38vw,33rem,52vh)] md:translate-x-0"
            >
              <Kayon
                label={`A kayon, the leaf-shaped wayang puppet, pierced by ${agents} cuts: one for each agent. A single human stands in its gate.`}
              />
            </div>
            <div className="far">
              <Shape
                name="hexagon"
                rod={2000}
                className="absolute bottom-[19rem] left-[4%] w-16 md:bottom-auto md:left-[52%] md:top-[17%] md:w-24"
              />
              <Shape
                name="diamond"
                rod={2000}
                className="absolute bottom-[21rem] right-[5%] w-16 md:bottom-auto md:right-[4%] md:top-[22%] md:w-28"
              />
              <Shape
                name="triangle"
                rod={2000}
                className="absolute hidden w-24 md:right-[1.5%] md:top-[66%] md:block"
              />
            </div>
            <div className="near">
              <Shape
                name="square"
                rod={2000}
                className="absolute bottom-[8rem] left-[1%] w-20 md:bottom-auto md:left-[53%] md:top-[72%] md:w-28"
              />
              <Shape
                name="circle"
                rod={2000}
                className="absolute bottom-[6rem] right-[1%] w-20 md:bottom-auto md:right-[7%] md:top-[46%] md:w-24"
              />
              <Shape
                name="pentagon"
                rod={2000}
                className="absolute hidden w-20 md:left-[55%] md:top-[47%] md:block"
              />
            </div>
          </div>
        </div>
        <KelirStart />

        <div className="shell pointer-events-none relative flex grow flex-col justify-center pt-32 md:pb-24 md:pt-28">
          <div
            data-safe
            className="w-fit max-w-[21rem] md:max-w-[42vw] xl:max-w-[36rem]"
          >
            <h1 className="display text-[clamp(4.5rem,10.4vw,9.5rem)] leading-[0.8]">
              {first}
              <br />
              {last}
            </h1>
            <p className="lede mt-6 w-fit max-w-[25ch] font-bold">
              {profile.tagline}
            </p>
            <p className="pointer-events-auto mt-3 w-fit max-w-[36ch]">
              {profile.roles.map((role, index) => (
                <span key={role.org}>
                  {index > 0 ? ", " : null}
                  {role.title} of{" "}
                  <a
                    href={role.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="slit"
                  >
                    {role.org}
                  </a>
                </span>
              ))}
              .
            </p>
            <div className="pointer-events-auto mt-6 w-fit">
              <a href={collabMailto} className="tag">
                Open to collab
              </a>
              <Contact className="mt-4" />
            </div>
          </div>
        </div>

        <div className="h-[29rem] md:hidden" aria-hidden />
      </div>
      <div className="gedebog relative shrink-0" />
      <div className="relative bg-ink text-cloth dark:bg-[#0f080b]">
        <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-1 py-3">
          <p>
            <span className="motion-reduce:hidden">
              Your cursor or finger is the lamp. Hold to bring it closer.{" "}
            </span>
            {agents} cuts, {agents} agents, one human in the gate.
          </p>
          <WalkAround />
        </div>
      </div>
    </section>
  );
};

export default Hero;
