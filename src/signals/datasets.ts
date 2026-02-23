import { Signal, signal } from "@preact/signals-react";
import type { IDataField, IDataFieldJSON } from "./common";

export interface IDataset {
  id: string;
  title: Signal<string>;
  description: Signal<string>;
  outputFields: Signal<IDataField[]>;
}

export interface IDatasetJSON {
  id: string;
  title: string;
  description: string;
  outputFields: IDataFieldJSON[];
}

export const datasets = signal<IDataset[]>([
  {
    id: "dataset-1",
    title: signal("Dataset 1"),
    description: signal("This is the first dataset."),
    outputFields: signal([
      { fieldName: signal("field1"), fieldType: signal("string") },
      { fieldName: signal("field2"), fieldType: signal("number") },
      { fieldName: signal("timestamp"), fieldType: signal("Date") },
    ]),
  },
  {
    id: "dataset-2",
    title: signal("Dataset 2"),
    description: signal("This is the second dataset."),
    outputFields: signal([
      { fieldName: signal("a"), fieldType: signal("string") },
      { fieldName: signal("b"), fieldType: signal("number") },
      { fieldName: signal("c"), fieldType: signal("number") },
      { fieldName: signal("d"), fieldType: signal("number") },
      { fieldName: signal("timestamp"), fieldType: signal("Date") },
    ]),
  },
]);
