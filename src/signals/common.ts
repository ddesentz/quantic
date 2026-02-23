import type { ChartConfig } from "@/components/ui/chart";
import type { Signal } from "@preact/signals-react";

export interface IDataField {
  fieldName: Signal<string>;
  fieldType: Signal<string>;
}

export interface IDataFieldJSON {
  fieldName: string;
  fieldType: string;
}

export const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  ic: {
    label: "IC",
    color: "var(--chart-1)",
  },
  rollingMean: {
    label: "Rolling Mean",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;
