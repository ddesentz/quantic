import "@xyflow/react/dist/style.css";
import { Button } from "@/components/ui/button";
import { Activity } from "lucide-react";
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
import { useReactFlow } from "@xyflow/react";
import { outputSignals, type IOutputSignalJSON } from "@/signals/signals";

export function AddWorkflowSignalDialog() {
  const { setNodes, fitView } = useReactFlow();
  const [selectedSignal, setSelectedSignal] = useState<
    IOutputSignalJSON | undefined
  >(undefined);

  const signalList = useMemo(() => {
    const jsonList = unwrapSignalsDeep(outputSignals);
    return jsonList;
  }, [outputSignals.value]);

  const handleAddSignal = () => {
    if (selectedSignal) {
      setNodes((currentNodes) => {
        const transformationNodes = currentNodes.filter(
          (nodes) => nodes.type === "transformation",
        );
        const minX = transformationNodes.reduce((max, node) => {
          return Math.min(max, node.position.x);
        }, 0);
        const { maxY, maxYHeight } = transformationNodes.reduce(
          (max, node) => {
            return {
              maxY: Math.max(max.maxY, node.position.y),
              maxYHeight: Math.max(max.maxYHeight, node.measured!.height!),
            };
          },
          { maxY: 0, maxYHeight: 0 },
        );

        const inputFields = selectedSignal.inputFields.map((field) => ({
          [field.fieldName]: field.fieldType,
        }));

        const newSignalNode = {
          id: selectedSignal.id,
          type: "inputSignal",
          data: {
            title: selectedSignal.title,
            description: selectedSignal.description,
            input: Object.assign({}, ...inputFields),
            isGolden: selectedSignal.isGolden,
          },
          position: { x: minX, y: maxY + maxYHeight },
        };

        return [...currentNodes, newSignalNode];
      });
      fitView({ duration: 500, padding: 0.2 });
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="m-2 cursor-pointer">
          <Activity /> Add Signal
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader className="border-b border-input pb-2">
          <DialogTitle className="flex flex-row gap-2 items-center">
            <Activity /> Add Signal
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-1">
          <SearchSelect
            label="Signal"
            options={signalList}
            value={selectedSignal}
            setValue={setSelectedSignal}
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
              disabled={!selectedSignal}
              onClick={handleAddSignal}
            >
              Add
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
