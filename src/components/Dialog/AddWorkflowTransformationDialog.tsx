import "@xyflow/react/dist/style.css";
import { Button } from "@/components/ui/button";
import { Rotate3d } from "lucide-react";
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
import {
  transformations,
  type ITransformationJSON,
} from "@/signals/transformations";
import { useReactFlow } from "@xyflow/react";

export function AddWorkflowTransformationDialog() {
  const { setNodes, fitView } = useReactFlow();
  const [selectedTransformation, setSelectedTransformation] = useState<
    ITransformationJSON | undefined
  >(undefined);

  const transformationList = useMemo(() => {
    const jsonList = unwrapSignalsDeep(transformations);
    return jsonList;
  }, [transformations.value]);

  const handleAddTransformation = () => {
    if (selectedTransformation) {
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

        const inputFields = selectedTransformation.inputFields.map((field) => ({
          [field.fieldName]: field.fieldType,
        }));
        const outputFields = selectedTransformation.outputFields.map(
          (field) => ({
            [field.fieldName]: field.fieldType,
          }),
        );

        const newTransformationNode = {
          id: selectedTransformation.id,
          type: "transformation",
          data: {
            title: selectedTransformation.title,
            description: selectedTransformation.description,
            input: Object.assign({}, ...inputFields),
            output: Object.assign({}, ...outputFields),
          },
          position: { x: minX, y: maxY + maxYHeight },
        };

        return [...currentNodes, newTransformationNode];
      });
      fitView({ duration: 500, padding: 0.2 });
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="m-2 cursor-pointer">
          <Rotate3d /> Add Transform
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader className="border-b border-input pb-2">
          <DialogTitle className="flex flex-row gap-2 items-center">
            <Rotate3d /> Add Transform
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-1">
          <SearchSelect
            label="Transformation"
            options={transformationList}
            value={selectedTransformation}
            setValue={setSelectedTransformation}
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
              disabled={!selectedTransformation}
              onClick={handleAddTransformation}
            >
              Add
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
