import { Signal, signal } from "@preact/signals-react";
import type { IDataField, IDataFieldJSON } from "./common";

export interface ITransformation {
  id: string;
  title: Signal<string>;
  description: Signal<string>;
  inputFields: Signal<IDataField[]>;
  outputFields: Signal<IDataField[]>;
}

export interface ITransformationJSON {
  id: string;
  title: string;
  description: string;
  inputFields: IDataFieldJSON[];
  outputFields: IDataFieldJSON[];
}

export const transformations = signal<ITransformation[]>([
  {
    id: "transform-1",
    title: signal("Rolling z-score"),
    description: signal(
      "Time-series transformation that normalizes data based on a rolling window",
    ),
    inputFields: signal([
      { fieldName: signal("asset_id"), fieldType: signal("string") },
      { fieldName: signal("date"), fieldType: signal("Date") },
      { fieldName: signal("volume"), fieldType: signal("number") },
    ]),
    outputFields: signal([
      { fieldName: signal("z-score"), fieldType: signal("number") },
    ]),
  },
  {
    id: "transform-2",
    title: signal("Volatility scaling"),
    description: signal(
      "Performs volatility scaling on financial time-series data to adjust for changing market conditions",
    ),
    inputFields: signal([
      { fieldName: signal("asset_id"), fieldType: signal("string") },
      { fieldName: signal("date"), fieldType: signal("Date") },
      { fieldName: signal("return_1d"), fieldType: signal("number") },
    ]),
    outputFields: signal([
      { fieldName: signal("volatility"), fieldType: signal("number") },
    ]),
  },
  {
    id: "transform-3",
    title: signal("Rolling STD"),
    description: signal(
      "Calculates the rolling standard deviation of a time-series dataset",
    ),
    inputFields: signal([
      { fieldName: signal("asset_id"), fieldType: signal("string") },
      { fieldName: signal("date"), fieldType: signal("Date") },
      { fieldName: signal("value"), fieldType: signal("number") },
    ]),
    outputFields: signal([
      { fieldName: signal("std"), fieldType: signal("number") },
    ]),
  },
]);
