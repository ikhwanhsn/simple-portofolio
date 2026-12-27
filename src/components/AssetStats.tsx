import type { ReactNode } from "react";

type Stat = {
  label: string;
  value: ReactNode;
};

const AssetStats = ({ stats }: { stats: Stat[] }) => {
  return (
    <dl className="mt-14 grid grid-cols-2 gap-x-8 md:mt-20 md:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="border-t border-line pb-10 pt-4">
          <dt className="text-soft">{stat.label}</dt>
          <dd className="display title-md mt-2 tabular-nums">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
};

export default AssetStats;
