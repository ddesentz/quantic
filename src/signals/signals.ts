import { signal, type Signal } from "@preact/signals-react";
import type { IDataField, IDataFieldJSON } from "./common";
import { users, type IUser } from "./users";

export interface ISignal {
  id: string;
  version: number;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  author: IUser;
  status: SignalStatus;
  metrics: SignalMetrics;
  isGolden: boolean;
  healthScore: number;
}

export interface SignalMetrics {
  signalId: string;
  versionNumber: number;
  asOfDate: string; // ISO timestamp

  summary: SignalSummaryMetrics;
  predictiveQuality: PredictiveQualityMetrics;
  breakdowns: SignalBreakdowns;
  stability: StabilityMetrics;
  implementation?: ImplementationMetrics; // optional but common
}

export interface MeanIC {
  meanIC: number;
  delta: {
    numeric: number; // e.g., +0.002
    length: string; // e.g., 1Y
  };
}

export interface SignalSummaryMetrics {
  meanIC: MeanIC;
  icTStat: number;
  icStdDev: number;
  hitRate: number; // % of periods with positive IC
  coverageRatio: number; // % of universe covered
  valueScore?: number; // composite score for execs
}

export interface PredictiveQualityMetrics {
  icTimeSeries: ICPoint[];
  icDistribution: ICDistribution;
  icDecay: ICDecayPoint[];
}

export interface ICPoint {
  date: string;
  ic: number;
  rollingMean: number;
}

export interface ICDistribution {
  mean: number;
  median: number;
  stdDev: number;
  skew?: number;
  kurtosis?: number;
  histogramBins: HistogramBin[];
}

export interface HistogramBin {
  binStart: number;
  binEnd: number;
  frequency: number;
}

export interface ICDecayPoint {
  lag: number; // e.g., 1, 5, 10, 20
  ic: number;
  tStat?: number;
}

export interface SignalBreakdowns {
  bySector: SectorIC[];
  byRegime: RegimeIC[];
}

export interface SectorIC {
  sectorName: string;
  meanIC: MeanIC;
  icTStat?: number;
  coverage?: number;
}

export interface RegimeIC {
  regimeName: string; // e.g., "High Vol", "Bull Market"
  meanIC: MeanIC;
  icTStat?: number;
  periodStart?: string;
  periodEnd?: string;
}

export interface StabilityMetrics {
  rollingICVolatility: number;
  percentPositivePeriods: number;
  worstDrawdownIC?: number;
  subperiodIC: SubperiodIC[];
  stabilityScore: number; // composite grade
}

export interface SubperiodIC {
  periodLabel: string; // e.g., "2008–2012"
  meanIC: MeanIC;
  icTStat?: number;
}

export interface ImplementationMetrics {
  averageTurnover: number;
  estimatedCapacityUSD?: number;
  netSharpe?: number;
  grossSharpe?: number;
  avgHoldingPeriodDays?: number;
}

export const SignalStatus = {
  Draft: "Draft",
  Candidate: "Candidate",
  Approved: "Approved",
  Production: "Production",
  Deprecated: "Deprecated",
  Error: "Error",
} as const;

export type SignalStatus = (typeof SignalStatus)[keyof typeof SignalStatus];

export const SignalTransformation = {
  ZScore: "Z-Score",
  Rank: "Rank",
  Residualization: "Residualization",
} as const;

type SignalTransformation =
  (typeof SignalTransformation)[keyof typeof SignalTransformation];

export interface IOutputSignal {
  id: string;
  title: Signal<string>;
  description: Signal<string>;
  inputFields: Signal<IDataField[]>;
  isGolden: Signal<boolean>;
}

export interface IOutputSignalJSON {
  id: string;
  title: string;
  description: string;
  inputFields: IDataFieldJSON[];
  isGolden: boolean;
}

const exampleMetric: SignalMetrics = {
  signalId: "sig-1",
  versionNumber: 1,
  asOfDate: "2026-03-23T00:00:00Z",

  summary: {
    meanIC: {
      meanIC: 0.024,
      delta: {
        numeric: 0.002,
        length: "1Y",
      },
    },
    icTStat: 3.1,
    icStdDev: 0.08,
    hitRate: 0.58,
    coverageRatio: 0.95,
    valueScore: 78,
  },

  predictiveQuality: {
    icTimeSeries: [
      { date: "2024-04-01", ic: 0.0056, rollingMean: 0.0056 },
      { date: "2024-04-03", ic: -0.0246, rollingMean: -0.0095 },
      { date: "2024-04-03", ic: -0.0307, rollingMean: -0.0166 },
      { date: "2024-04-04", ic: -0.0381, rollingMean: -0.022 },
      { date: "2024-04-05", ic: -0.0125, rollingMean: -0.0201 },
      { date: "2024-04-06", ic: 0.0008, rollingMean: -0.019 },
      { date: "2024-04-07", ic: -0.0163, rollingMean: -0.0174 },
      { date: "2024-04-08", ic: -0.0134, rollingMean: -0.0169 },
      { date: "2024-04-09", ic: -0.0374, rollingMean: -0.0201 },
      { date: "2024-04-10", ic: -0.0104, rollingMean: -0.0191 },
      { date: "2024-04-11", ic: 0.0131, rollingMean: -0.0142 },
      { date: "2024-04-12", ic: 0.0016, rollingMean: -0.013 },
      { date: "2024-04-13", ic: 0.0157, rollingMean: -0.0098 },
      { date: "2024-04-14", ic: -0.0064, rollingMean: -0.0096 },
      { date: "2024-04-15", ic: -0.0112, rollingMean: -0.0102 },
      { date: "2024-04-16", ic: -0.0088, rollingMean: -0.0101 },
      { date: "2024-04-17", ic: 0.0211, rollingMean: -0.0063 },
      { date: "2024-04-18", ic: 0.0264, rollingMean: -0.0027 },
      { date: "2024-04-19", ic: -0.0111, rollingMean: -0.003 },
      { date: "2024-04-20", ic: -0.0241, rollingMean: -0.0051 },
      { date: "2024-04-21", ic: -0.0064, rollingMean: -0.0052 },
      { date: "2024-04-22", ic: 0.0043, rollingMean: -0.0046 },
      { date: "2024-04-23", ic: -0.0096, rollingMean: -0.005 },
      { date: "2024-04-24", ic: 0.0282, rollingMean: -0.0016 },
      { date: "2024-04-25", ic: 0.0097, rollingMean: -0.0002 },
      { date: "2024-04-26", ic: -0.0316, rollingMean: -0.004 },
      { date: "2024-04-27", ic: 0.0274, rollingMean: -0.0003 },
      { date: "2024-04-28", ic: -0.0094, rollingMean: -0.001 },
      { date: "2024-04-29", ic: 0.0193, rollingMean: 0.0006 },
      { date: "2024-04-30", ic: 0.0349, rollingMean: 0.0032 },
      { date: "2024-05-01", ic: -0.0098, rollingMean: 0.0019 },
      { date: "2024-05-03", ic: 0.0173, rollingMean: 0.003 },
      { date: "2024-05-03", ic: 0.0113, rollingMean: 0.0031 },
      { date: "2024-05-04", ic: 0.0296, rollingMean: 0.0064 },
      { date: "2024-05-05", ic: 0.0346, rollingMean: 0.0102 },
      { date: "2024-05-06", ic: 0.044, rollingMean: 0.016 },
      { date: "2024-05-07", ic: 0.0274, rollingMean: 0.0174 },
      { date: "2024-05-08", ic: -0.0061, rollingMean: 0.014 },
      { date: "2024-05-09", ic: 0.0016, rollingMean: 0.0128 },
      { date: "2024-05-10", ic: 0.0176, rollingMean: 0.0134 },
      { date: "2024-05-11", ic: 0.0216, rollingMean: 0.0146 },
      { date: "2024-05-12", ic: 0.0034, rollingMean: 0.0138 },
      { date: "2024-05-13", ic: 0.0033, rollingMean: 0.0127 },
      { date: "2024-05-14", ic: 0.0369, rollingMean: 0.0174 },
      { date: "2024-05-15", ic: 0.0331, rollingMean: 0.0202 },
      { date: "2024-05-16", ic: 0.0178, rollingMean: 0.0201 },
      { date: "2024-05-17", ic: 0.0444, rollingMean: 0.0242 },
      { date: "2024-05-18", ic: 0.0197, rollingMean: 0.0236 },
      { date: "2024-05-19", ic: 0.0029, rollingMean: 0.0216 },
      { date: "2024-05-20", ic: -0.0058, rollingMean: 0.0196 },
      { date: "2024-05-21", ic: -0.0286, rollingMean: 0.0163 },
      { date: "2024-05-22", ic: -0.0294, rollingMean: 0.0136 },
      { date: "2024-05-23", ic: 0.0208, rollingMean: 0.0151 },
      { date: "2024-05-24", ic: 0.0227, rollingMean: 0.016 },
      { date: "2024-05-25", ic: 0.0066, rollingMean: 0.0158 },
      { date: "2024-05-26", ic: 0.0088, rollingMean: 0.0152 },
      { date: "2024-05-27", ic: 0.0357, rollingMean: 0.0188 },
      { date: "2024-05-28", ic: 0.0088, rollingMean: 0.0181 },
      { date: "2024-05-29", ic: -0.0282, rollingMean: 0.015 },
      { date: "2024-05-30", ic: 0.0234, rollingMean: 0.016 },
      { date: "2024-05-31", ic: -0.0064, rollingMean: 0.0149 },
      { date: "2024-06-01", ic: -0.0067, rollingMean: 0.0139 },
      { date: "2024-06-03", ic: 0.0472, rollingMean: 0.0185 },
      { date: "2024-06-03", ic: -0.0201, rollingMean: 0.0164 },
      { date: "2024-06-04", ic: 0.0374, rollingMean: 0.0184 },
      { date: "2024-06-05", ic: -0.0255, rollingMean: 0.0158 },
      { date: "2024-06-06", ic: 0.0161, rollingMean: 0.0153 },
      { date: "2024-06-07", ic: 0.0266, rollingMean: 0.0168 },
      { date: "2024-06-08", ic: 0.021, rollingMean: 0.0169 },
      { date: "2024-06-09", ic: 0.0392, rollingMean: 0.0201 },
      { date: "2024-06-10", ic: -0.0063, rollingMean: 0.0182 },
      { date: "2024-06-11", ic: -0.0178, rollingMean: 0.0166 },
      { date: "2024-06-12", ic: 0.0485, rollingMean: 0.0213 },
      { date: "2024-06-13", ic: -0.0296, rollingMean: 0.0181 },
      { date: "2024-06-14", ic: 0.0366, rollingMean: 0.0196 },
      { date: "2024-06-15", ic: 0.0239, rollingMean: 0.02 },
      { date: "2024-06-16", ic: 0.0288, rollingMean: 0.0206 },
      { date: "2024-06-17", ic: 0.0463, rollingMean: 0.0246 },
      { date: "2024-06-18", ic: -0.0224, rollingMean: 0.0222 },
      { date: "2024-06-19", ic: 0.0224, rollingMean: 0.0218 },
      { date: "2024-06-20", ic: 0.0346, rollingMean: 0.0235 },
      { date: "2024-06-21", ic: -0.0094, rollingMean: 0.0223 },
      { date: "2024-06-22", ic: 0.025, rollingMean: 0.0225 },
      { date: "2024-06-23", ic: 0.0478, rollingMean: 0.0264 },
      { date: "2024-06-24", ic: -0.0164, rollingMean: 0.0243 },
      { date: "2024-06-25", ic: -0.0144, rollingMean: 0.0228 },
      { date: "2024-06-26", ic: 0.0366, rollingMean: 0.0242 },
      { date: "2024-06-27", ic: 0.0412, rollingMean: 0.0269 },
      { date: "2024-06-28", ic: -0.0123, rollingMean: 0.0251 },
      { date: "2024-06-29", ic: -0.0368, rollingMean: 0.0238 },
      { date: "2024-06-30", ic: -0.0492, rollingMean: 0.0227 },
    ],
    icDistribution: {
      mean: 0.024,
      median: 0.022,
      stdDev: 0.08,
      histogramBins: [
        { binStart: -0.1, binEnd: -0.05, frequency: 5 },
        { binStart: -0.05, binEnd: 0, frequency: 12 },
        { binStart: 0, binEnd: 0.05, frequency: 30 },
      ],
    },
    icDecay: [
      { lag: 1, ic: 0.024 },
      { lag: 5, ic: 0.018 },
      { lag: 10, ic: 0.012 },
    ],
  },

  breakdowns: {
    bySector: [
      {
        sectorName: "Technology",
        meanIC: { meanIC: 0.025, delta: { numeric: 0.002, length: "1Y" } },
      },
      {
        sectorName: "Healthcare",
        meanIC: { meanIC: 0.015, delta: { numeric: -0.001, length: "1Y" } },
      },
    ],
    byRegime: [
      {
        regimeName: "High Vol",
        meanIC: { meanIC: 0.028, delta: { numeric: 0.003, length: "1Y" } },
      },
      {
        regimeName: "Low Vol",
        meanIC: { meanIC: 0.018, delta: { numeric: -0.002, length: "1Y" } },
      },
    ],
  },

  stability: {
    rollingICVolatility: 0.07,
    percentPositivePeriods: 0.62,
    subperiodIC: [
      {
        periodLabel: "2015–2019",
        meanIC: { meanIC: 0.021, delta: { numeric: 0.001, length: "1Y" } },
      },
      {
        periodLabel: "2020–2024",
        meanIC: { meanIC: 0.026, delta: { numeric: 0.003, length: "1Y" } },
      },
    ],
    stabilityScore: 82,
  },
};

export const createOutputSignal = (
  id: string,
  title: string,
  description: string,
) => {
  const newOutputSignal: IOutputSignal = {
    id,
    title: signal(title),
    description: signal(description),
    inputFields: signal([
      { fieldName: signal("value"), fieldType: signal("number") },
    ]),
    isGolden: signal(false),
  };
  outputSignals.value.push(newOutputSignal);
  return newOutputSignal;
};

export const outputSignals = signal<IOutputSignal[]>([
  {
    id: "sig-1",
    title: signal("Core"),
    description: signal("Default Signal"),
    inputFields: signal([
      { fieldName: signal("value"), fieldType: signal("number") },
      { fieldName: signal("risk"), fieldType: signal("number") },
    ]),
    isGolden: signal(true),
  },
]);

export const signals = signal<ISignal[]>([
  {
    id: "sig-1",
    version: 3,
    name: "Core",
    description: "This is the core signal.",
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-01-01"),
    author: users.value[2],
    status: SignalStatus.Draft,
    metrics: exampleMetric,
    isGolden: true,
    healthScore: 75,
  },
  {
    id: "sig-2",
    version: 2,
    name: "Signal X",
    description: "This is the second signal.",
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-03-03"),
    author: users.value[2],
    status: SignalStatus.Draft,
    metrics: exampleMetric,
    isGolden: false,
    healthScore: 65,
  },
  {
    id: "sig-3",
    version: 3,
    name: "Signal 3",
    description: "This is the third signal.",
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-02-03"),
    author: users.value[2],
    status: SignalStatus.Production,
    metrics: exampleMetric,
    isGolden: false,
    healthScore: 80,
  },
  {
    id: "sig-4",
    version: 1,
    name: "Signal 4",
    description: "This is the fourth signal.",
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-03-05"),
    author: users.value[3],
    status: SignalStatus.Candidate,
    metrics: exampleMetric,
    isGolden: false,
    healthScore: 55,
  },
  {
    id: "sig-5",
    version: 1,
    name: "Signal 5",
    description: "This is the fifth signal.",
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-03-08"),
    author: users.value[3],
    status: SignalStatus.Candidate,
    metrics: exampleMetric,
    isGolden: false,
    healthScore: 55,
  },
  {
    id: "sig-6",
    version: 2,
    name: "Signal 6",
    description: "This is the sixth signal.",
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-03-09"),
    author: users.value[3],
    status: SignalStatus.Approved,
    metrics: exampleMetric,
    isGolden: false,
    healthScore: 98,
  },
]);
