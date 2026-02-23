import "@xyflow/react/dist/style.css";
import { Button } from "@/components/ui/button";
import { Database } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SearchSelect } from "../ui/SearchSelect/SearchSelect";
import { useMemo, useState } from "react";
import { unwrapSignalsDeep } from "@/lib/data-processing";
import { datasets, type IDatasetJSON } from "@/signals/datasets";
import { useReactFlow } from "@xyflow/react";

export function AddWorkflowDatasetDialog() {
  const { setNodes, fitView } = useReactFlow();
  const [selectedDataset, setSelectedDataset] = useState<
    IDatasetJSON | undefined
  >(undefined);

  const datasetList = useMemo(() => {
    const jsonList = unwrapSignalsDeep(datasets);
    return jsonList;
  }, [datasets.value]);

  const handleAddDataset = () => {
    if (selectedDataset) {
      setNodes((currentNodes) => {
        const datasetNodes = currentNodes.filter(
          (nodes) => nodes.type === "dataset",
        );
        const minX = datasetNodes.reduce((max, node) => {
          return Math.min(max, node.position.x);
        }, 0);
        const { maxY, maxYHeight } = datasetNodes.reduce(
          (max, node) => {
            return {
              maxY: Math.max(max.maxY, node.position.y),
              maxYHeight: Math.max(max.maxYHeight, node.measured!.height!),
            };
          },
          { maxY: 0, maxYHeight: 0 },
        );

        const dataFields = selectedDataset.outputFields.map((field) => ({
          [field.fieldName]: field.fieldType,
        }));

        const newDatasetNode = {
          id: selectedDataset.id,
          type: "dataset",
          data: {
            title: selectedDataset.title,
            description: selectedDataset.description,
            output: Object.assign({}, ...dataFields),
          },
          position: { x: minX, y: maxY + maxYHeight },
        };

        return [...currentNodes, newDatasetNode];
      });
      fitView({ duration: 500, padding: 0.2 });
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="m-2 cursor-pointer">
          <Database /> Add Dataset
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader className="border-b border-input pb-2">
          <DialogTitle className="flex flex-row gap-2 items-center">
            <Database /> Add Dataset
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-1">
          <SearchSelect
            label="Dataset"
            options={datasetList}
            value={selectedDataset}
            setValue={setSelectedDataset}
            setAction={() => {}}
            valueKey="id"
            labelKey="title"
            showLabel={true}
            className="max-h-fit"
          />
        </div>

        <DialogFooter className="mt-4">
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              type="submit"
              disabled={!selectedDataset}
              onClick={handleAddDataset}
            >
              Add
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
