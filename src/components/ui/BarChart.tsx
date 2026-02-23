import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { chartConfig } from "@/signals/common";

interface TimeSeriesProps {
  chartData: any[];
  xKey: string;
  yKey: string;
  title: string;
  description: string;
}

export function BarChartHorizontal({
  chartData,
  xKey,
  yKey,
  title,
  description,
}: TimeSeriesProps) {
  return (
    <Card className="flex flex-1 flex-col border border-input shadow-2xl">
      <CardHeader className="flex flex-col! gap-2 space-y-0 border-b py-5 sm:flex-row items-start">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{
              right: 40,
            }}
          >
            <XAxis type="number" dataKey={xKey} hide />
            <YAxis
              dataKey={yKey}
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              width={100}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey={xKey} fill={`var(--color-${xKey})`} radius={5}>
              <LabelList
                position="right"
                offset={12}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
