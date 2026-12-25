import type { ReactNode } from "react";

type Stat = {
  label: string;
  value: ReactNode;
};

const AssetStats = ({ stats }: { stats: Stat[] }) => {
  return (
    <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt className="text-greyText">{stat.label}</dt>
          <dd className="display title-md mt-1 py-1">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
};

export default AssetStats;
