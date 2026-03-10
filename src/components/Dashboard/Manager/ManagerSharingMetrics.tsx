import { TrendingDown, TrendingUp } from "lucide-react";

import { formatValue } from "@/lib/data-processing";

interface MetricData {
  id: string;
  title: string;
  currentValue: number;
  sparklineData: number[];
}

const metrics: MetricData[] = [
  {
    id: "1",
    title: "Intrateam",
    currentValue: 22,
    sparklineData: [14, 10, 6, 8, 10, 8, 6, 12, 15, 18, 16, 22],
  },
  {
    id: "2",
    title: "External Outbound",
    currentValue: 8,
    sparklineData: [15, 15, 28, 25, 24, 22, 20, 18, 15, 12, 10, 8],
  },
  {
    id: "3",
    title: "External Inbound",
    currentValue: 7,
    sparklineData: [3, 9, 8, 7, 6, 5, 4, 5, 4, 3, 2, 7],
  },
];

export function ManagerSharingMetrics() {
  const MetricCard = ({ metric }: { metric: MetricData }) => {
    const trend =
      metric.sparklineData[metric.sparklineData.length - 1] >
      metric.sparklineData[0]
        ? "up"
        : "down";

    const trendDiff =
      metric.sparklineData[metric.sparklineData.length - 1] -
      metric.sparklineData[0];
    const trendPercentage = (
      (trendDiff / metric.sparklineData[0]) *
      100
    ).toFixed(1);
    return (
      <div className="flex flex-col flex-1 border border-input rounded-md shadow-2xl px-4 py-2 items-center justify-center gap-2 bg-accent-foreground/10">
        <div className="flex flex-row items-center gap-6">
          <p className="font-semibold text-2xl">
            {formatValue(metric.currentValue)}
          </p>

          <div className="flex flex-row gap-1 items-center">
            {trend === "up" ? (
              <TrendingUp
                className="text-green-500"
                aria-label="Increasing trend"
              />
            ) : (
              <TrendingDown
                className="text-red-500"
                aria-label="Decreasing trend"
              />
            )}

            <p
              className={`${trend === "up" ? "text-green-500" : "text-red-500"}`}
            >
              {trendPercentage}%
            </p>
          </div>
        </div>
        <p className="flex text-muted-foreground justify-center">
          {metric.title}
        </p>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-1 border border-input rounded-md p-2">
      <p className="text-muted-foreground text-sm">Signal Sharing</p>
      <div className="flex flex-row items-center gap-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>
    </div>
  );
}
