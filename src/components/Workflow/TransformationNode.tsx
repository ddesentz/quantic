import {
  type Node,
  type NodeProps,
  Position,
  useReactFlow,
} from "@xyflow/react";
import { useCallback, useMemo } from "react";

import {
  BaseNode,
  BaseNodeContent,
  BaseNodeFooter,
  BaseNodeHeader,
  BaseNodeHeaderTitle,
} from "../base-node";
import { LabeledHandle } from "../labeled-handle";

import { EllipsisVertical, Pencil, Rotate3d, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

export type TransformationNode = Node<{
  title: string;
  description: string;
  input: {
    [key: string]: unknown;
  };
  output: {
    [key: string]: unknown;
  };
}>;

export function TransformationNode({
  id,
  data,
}: NodeProps<TransformationNode>) {
  const { updateNodeData, setNodes } = useReactFlow();

  const { inputKeys, outputKeys } = useMemo(() => {
    const inputKeys = Object.keys(data.input);
    const outputKeys = Object.keys(data.output);
    return { inputKeys, outputKeys };
  }, [data]);

  const handleReset = useCallback(() => {
    updateNodeData(id, { value: 0 });
  }, [id, updateNodeData]);

  const handleDelete = useCallback(() => {
    setNodes((nodes) => nodes.filter((node) => node.id !== id));
  }, [id, setNodes]);

  return (
    <BaseNode className="border border-input">
      <BaseNodeHeader className="border-b border-input py-1 px-2 gap-12">
        <BaseNodeHeaderTitle className="flex flex-row gap-1 items-center">
          <Rotate3d className="size-4" />
          {data.title}
        </BaseNodeHeaderTitle>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="nodrag size-6 rounded-full p-1 cursor-pointer"
            >
              <EllipsisVertical />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="py-3 px-1">
            <DropdownMenuItem onSelect={handleReset}>
              <Pencil />
              Edit
            </DropdownMenuItem>
            <span className="border-t border-input my-1 block" />
            <DropdownMenuItem
              onSelect={handleDelete}
              className="text-destructive"
            >
              <Trash2 /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </BaseNodeHeader>

      <BaseNodeContent className="p-2">
        <p className="text-sm text-muted-foreground">{data.description}</p>
      </BaseNodeContent>

      <BaseNodeFooter className="flex flex-row px-0 py-1 w-full rounded-b-md">
        <div className="flex flex-col w-full items-start">
          {inputKeys.map((key) => (
            <LabeledHandle
              title={key}
              key={key}
              id={key}
              type="target"
              position={Position.Left}
              handleClassName="size-2! cursor-pointer!"
              labelClassName={
                data.input[key] === "string"
                  ? "text-green-500"
                  : data.input[key] === "number"
                    ? "text-blue-500"
                    : "text-gray-500"
              }
            />
          ))}
        </div>
        <div className="flex flex-col w-full items-end">
          {outputKeys.map((key) => (
            <LabeledHandle
              title={key}
              key={key}
              id={key}
              type="source"
              position={Position.Right}
              handleClassName="size-2! cursor-pointer!"
              labelClassName={
                data.output[key] === "string"
                  ? "text-green-500"
                  : data.output[key] === "number"
                    ? "text-blue-500"
                    : "text-gray-500"
              }
            />
          ))}
        </div>
      </BaseNodeFooter>
    </BaseNode>
  );
}
