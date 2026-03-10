import { LIFECYCLES, formatValue } from "@/lib/data-processing";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { BarChartHorizontal } from "@/components/ui/BarChart";
import { Textarea } from "@/components/ui/textarea";
import { TimeSeries } from "@/components/ui/TimeSeries";
import { cn } from "@/lib/utils";
import { signals } from "@/signals/signals";
import { useMemo } from "react";
import { useParams } from "react-router-dom";

const versions = [
  {
    id: 1,
    description: "Initial version of the signal.",
    timestamp: new Date("2024-01-01T10:00:00Z"),
  },
  {
    id: 2,
    description: "Updated transformation logic in node A.",
    timestamp: new Date("2024-02-15T14:30:00Z"),
  },
  {
    id: 3,
    description: "Made Golden",
    timestamp: new Date("2024-03-20T09:45:00Z"),
  },
];

export function SignalOverview() {
  const { signalId } = useParams();

  const signal = useMemo(() => {
    return signals.value.find((s) => s.id === signalId);
  }, [signalId]);

  const handleDescriptionChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    if (signal) {
      signal.description = e.target.value;
    }
  };

  if (!signal) {
    return (
      <div className="flex flex-1 h-full rounded-md border border-input p-4">
        <p className="text-sm text-muted-foreground">
          Unknown Signal. Please go back to the Signals list and select a valid
          signal
        </p>
      </div>
    );
  }

  const MetricCard = ({
    title,
    value,
    trend,
  }: {
    title: string;
    value: number;
    trend?: number;
  }) => {
    return (
      <div className="flex flex-col flex-1 border border-input rounded-md shadow-2xl px-4 py-2 items-center justify-center gap-2 bg-accent-foreground/10">
        <div className="flex flex-row items-center gap-2">
          <p className="font-semibold text-2xl">{formatValue(value)}</p>
          {trend && (
            <p
              className={cn(
                "text-2xl",
                trend && trend > 0 ? "text-green-500" : "text-red-500",
              )}
            >
              {trend > 0 ? "+" : "-"}
              {formatValue(trend)} ({deltaLength})
            </p>
          )}
        </div>
        <p className="flex text-muted-foreground justify-center">{title}</p>
      </div>
    );
  };

  const meanIC = signal.metrics.summary.meanIC.meanIC;
  const delta = signal.metrics.summary.meanIC.delta.numeric;
  const deltaLength = signal.metrics.summary.meanIC.delta.length;
  const icTStat = signal.metrics.summary.icTStat;
  const stabilityScore = signal.metrics.stability.stabilityScore;
  const coverageRatio = signal.metrics.summary.coverageRatio;
  const timeSeriesData = signal.metrics.predictiveQuality.icTimeSeries;

  const icBySector = signal.metrics.breakdowns.bySector.map((item) => ({
    sector: item.sectorName,
    ic: item.meanIC.meanIC,
  }));
  const icByRegime = signal.metrics.breakdowns.byRegime.map((item) => ({
    regime: item.regimeName,
    ic: item.meanIC.meanIC,
  }));
  const lifecycle = LIFECYCLES.find((l) => l.stage === signal.status);

  return (
    <div className="flex flex-1 flex-col h-full rounded-md border border-input p-4 gap-4 overflow-auto">
      <div className="flex gap-8 flex-row">
        <h2
          className={cn(
            signal.isGolden && "text-yellow-500",
            "text-xl font-bold flex flex-row items-center gap-2",
          )}
        >
          {signal.name}
          <Tooltip>
            <TooltipTrigger asChild>
              <p className="text-muted-foreground">(v{signal.version})</p>
            </TooltipTrigger>
            <TooltipContent side="right" className="px-2 py-1 text-xs">
              <p>{versions[signal.version - 1].description}</p>
            </TooltipContent>
          </Tooltip>
          {lifecycle && (
            <span
              className={
                "inline-flex items-center rounded-full px-3 py-1 text-xs  uppercase"
              }
              style={{ backgroundColor: lifecycle.color + "CC" }}
            >
              {signal.status}
            </span>
          )}
        </h2>
        <div className="text-foreground text-xs flex flex-col items-end ml-auto">
          <p>{signal.createdAt.toLocaleDateString()}</p>
          <p className="text-muted-foreground">
            {signal.updatedAt.toLocaleTimeString()}
          </p>
        </div>
      </div>
      <div className="flex w-full gap-2 flex-col">
        <Textarea
          placeholder="Enter details on the signal output..."
          id="description"
          value={signal.description}
          onChange={handleDescriptionChange}
          className="h-12 bg-muted field-sizing-content resize-none"
        />
      </div>
      <div className="flex flex-row items-center gap-4 border-t border-input pt-4">
        {MetricCard({ title: "Mean IC", value: meanIC, trend: delta })}
        {MetricCard({ title: "IC t-stat", value: icTStat })}
        {MetricCard({ title: "Stability Score", value: stabilityScore })}
        {MetricCard({ title: "Coverage Ratio", value: coverageRatio })}
      </div>
      <TimeSeries chartData={timeSeriesData} />
      <div className="flex flex-row flex-1 gap-2 w-full">
        <div className="flex flex-1 ">
          <BarChartHorizontal
            chartData={icBySector}
            xKey="ic"
            yKey="sector"
            title="IC by Sector"
            description="Mean IC for each sector"
          />
        </div>
        <div className="flex flex-1 ">
          <BarChartHorizontal
            chartData={icByRegime}
            xKey="ic"
            yKey="regime"
            title="IC by Regime"
            description="Mean IC for each regime"
          />
        </div>
      </div>
    </div>
  );
}
