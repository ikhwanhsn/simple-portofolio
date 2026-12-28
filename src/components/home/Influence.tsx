import Row from "@/components/Row";
import Still from "@/components/Still";
import { influence } from "@/data/influence";

const current = influence.roles.filter((role) => role.current);
const past = influence.roles.filter((role) => !role.current);

const Influence = () => (
  <section id="influence" aria-labelledby="influence-title">
    <div className="band">
      <Still name="now" alt="" width={1800} height={800} />
      <div className="shell absolute inset-x-0 bottom-[8%] z-[1]">
        <h2 id="influence-title" className="display title-xl">
          Influence
        </h2>
        <p className="lede mt-6 max-w-[40ch]">
          The other half of my work is public: speaking for tools I use, and
          mentoring people who build.
        </p>
      </div>
    </div>

    <div className="shell">
      <div className="split !mt-[clamp(2.5rem,5vw,5rem)]">
        <h3>Now</h3>
        <div className="space-y-12">
          {current.map((role) => (
            <div key={role.org}>
              <h4 className="display title-lg">
                <a
                  href={role.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-hot"
                >
                  {role.org} {role.title}
                </a>
              </h4>
              <p className="mt-4 text-soft">Since {role.period}</p>
              <p className="lede mt-5 max-w-[46ch]">{role.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="split">
        <h3>Before</h3>
        <ul className="rows">
          {past.map((role) => (
            <Row
              key={role.org}
              name={`${role.title}, ${role.org}`}
              note={role.period}
              href={role.url}
            >
              {role.description}
            </Row>
          ))}
        </ul>
      </div>

      {influence.projects.length > 0 ? (
        <div className="split">
          <h3>Projects I&rsquo;ve helped</h3>
          <ul className="rows">
            {influence.projects.map((project) => (
              <Row
                key={project.name}
                name={project.name}
                note={project.year}
                href={project.url}
                image={project.image}
              >
                {project.contribution}
              </Row>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  </section>
);

export default Influence;
