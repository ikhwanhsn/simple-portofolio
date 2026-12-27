import { Emblem, Figure } from "@/components/art/Puppet";
import WorkStage from "@/components/home/WorkStage";
import { profile } from "@/data/profile";

const art: Record<string, React.ReactNode> = {
  "Syra AI": <Figure name="syra" />,
  Agentrail: <Figure name="agentrail" />,
  S3Labs: <Figure name="s3labs" />,
  "Tabriiz Crowdfunding": <Emblem name="tabriiz" />,
  "Nation Trading": <Emblem name="nation" />,
  GoUMKM: <Emblem name="goumkm" />,
};

const SelectedWork = () => (
  <section
    className="mt-28 bg-ink text-cloth dark:bg-[#0f080b] md:mt-36"
    data-sway
  >
    <div className="shell pb-24 pt-20 md:pb-36 md:pt-28">
      <h2 className="display title-xl">Selected work</h2>
      <WorkStage className="mt-10 grid gap-x-16 md:mt-16 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="sticky top-0 z-[1] -mx-5 h-[42svh] self-start bg-ink pb-4 dark:bg-[#0f080b] md:top-[7vh] md:mx-0 md:h-[86vh] md:max-h-[44rem] md:pb-0">
          <div className="screen relative h-full overflow-clip" aria-hidden>
            {profile.projects.map((project) => (
              <div key={project.name} className="act">
                {art[project.name]}
              </div>
            ))}
          </div>
        </div>
        <ul className="md:py-[14vh]">
          {profile.projects.map((project) => {
            const body = (
              <>
                <h3 className="display title-lg">
                  <span className={project.url ? "slit slit-quiet" : undefined}>
                    {project.name}
                  </span>
                </h3>
                <p className="mt-4 max-w-[46ch]">{project.description}</p>
                <p className="mt-3 font-bold text-highlight">{project.year}</p>
              </>
            );
            const box =
              "group flex min-h-[34svh] flex-col justify-center py-8 md:min-h-[17rem]";
            return (
              <li key={project.name} className="work-item">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={box}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={box}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </WorkStage>
    </div>
  </section>
);

export default SelectedWork;
