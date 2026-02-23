import { type Node, type NodeProps, Position } from "@xyflow/react";
import { useMemo } from "react";

import {
  BaseNode,
  BaseNodeContent,
  BaseNodeFooter,
  BaseNodeHeader,
  BaseNodeHeaderTitle,
} from "../base-node";
import { LabeledHandle } from "../labeled-handle";

import { EllipsisVertical, LogOut } from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { EditOutputNodeDialog } from "../Dialog/EditOutputNodeDialog";
import { cn } from "@/lib/utils";

export type OutputNode = Node<{
  title: string;
  description: string;
  input: {
    [key: string]: unknown;
  };
  isGolden: boolean;
}>;

export function OutputNode({ data }: NodeProps<OutputNode>) {
  const inputKeys = useMemo(() => {
    return Object.keys(data.input);
  }, [data]);

  return (
    <BaseNode
      golden={data.isGolden}
      className={cn(
        "border",
        data.isGolden ? " border-yellow-500" : "border-input",
      )}
    >
      <BaseNodeHeader className="border-b border-input py-1 px-2 gap-12">
        <BaseNodeHeaderTitle className="flex flex-row gap-1 items-center text-foreground">
          <LogOut className="size-4" />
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
            <EditOutputNodeDialog outputNode={data} />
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
      </BaseNodeFooter>
    </BaseNode>
  );
}
