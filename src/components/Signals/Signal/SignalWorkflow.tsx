import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import {
  ReactFlow,
  addEdge,
  useNodesState,
  useEdgesState,
  type OnConnect,
  Controls,
  Background,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { DataEdge } from "@/components/data-edge";

import { DatasetNode } from "@/components/Workflow/DatasetNode";
import { TransformationNode } from "@/components/Workflow/TransformationNode";
import { OutputNode } from "@/components/Workflow/OutputNode";
import { AddWorkflowDatasetDialog } from "@/components/Dialog/AddWorflowDatasetDialog";
import { AddWorkflowTransformationDialog } from "@/components/Dialog/AddWorkflowTransformationDialog";
import { createOutputSignal, outputSignals } from "@/signals/signals";
import { AddWorkflowSignalDialog } from "@/components/Dialog/AddWorkflowSignalDialog";
import { breadcrumbs } from "@/signals/navigation";
import { InputSignalNode } from "@/components/Workflow/InputSignalNode";
import { GitBranch, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";

const nodeTypes = {
  dataset: DatasetNode,
  transformation: TransformationNode,
  outputSignal: OutputNode,
  inputSignal: InputSignalNode,
};

const edgeTypes = {
  data: DataEdge,
};

const initialEdges: Edge[] = [
  {
    id: "a->c",
    type: "data",
    data: { key: "value" },
    source: "a",
    target: "c",
    targetHandle: "x",
  },
  {
    id: "b->c",
    type: "data",
    data: { key: "value" },
    source: "b",
    target: "c",
    targetHandle: "y",
  },
  {
    id: "c->e",
    type: "data",
    data: { key: "value" },
    source: "c",
    target: "e",
    targetHandle: "x",
  },
  {
    id: "d->e",
    type: "data",
    data: { key: "value" },
    source: "d",
    target: "e",
    targetHandle: "y",
  },
];

interface SignalWorkflowProps {
  editable?: boolean;
  workflow?: boolean;
}

export function SignalWorkflow({
  editable = false,
  workflow = false,
}: SignalWorkflowProps) {
  const location = useLocation();
  const { signalId } = useParams();
  const [editing, setEditing] = useState(editable);

  useEffect(() => {
    breadcrumbs.value = signalId ? ["Signal", signalId] : ["New Signal"];
  }, [signalId]);

  const outputNode = useMemo(() => {
    const outputSignalData = outputSignals.value.find((sig) => {
      if (location.pathname === "new-signal") {
        return sig.id === "sig-new";
      }
      return sig.id === signalId;
    });

    if (outputSignalData) {
      return {
        id: outputSignalData.id,
        type: "outputSignal",
        data: {
          title: outputSignalData.title.value,
          description: outputSignalData.description.value,
          input: Object.fromEntries(
            outputSignalData.inputFields.value.map((field) => [
              field.fieldName.value,
              field.fieldType.value,
            ]),
          ),
          isGolden: outputSignalData.isGolden.value,
        },
        position: { x: 600, y: 0 },
      };
    }

    const newOutputSignal = createOutputSignal(
      `sig-new`,
      "Output",
      "Base Signal",
    );
    return {
      id: newOutputSignal.id,
      type: "outputSignal",
      data: {
        title: newOutputSignal.title.value,
        description: newOutputSignal.description.value,
        input: Object.fromEntries(
          newOutputSignal.inputFields.value.map((field) => [
            field.fieldName.value,
            field.fieldType.value,
          ]),
        ),
        isGolden: newOutputSignal.isGolden.value,
      },
      position: { x: 600, y: 0 },
    };
  }, []);

  const [nodes, _setNodes, onNodesChange] = useNodesState([outputNode]);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect: OnConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  return (
    <div className="flex flex-1 h-full rounded-md border border-input p-4">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
      >
        <Controls className="[&>*]:bg-accent-foreground/10! rounded-md border border-input" />
        <Background gap={16} />
        {editing && (
          <div
            className="absolute top-0 left-0 bg-background rounded-md border border-input pointer-events-auto z-10"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <AddWorkflowDatasetDialog />
            <AddWorkflowTransformationDialog />
            <AddWorkflowSignalDialog />
          </div>
        )}
        {workflow && (
          <div className="absolute top-0 right-0 rounded-md border border-input z-10">
            <Button
              variant={"outline"}
              onClick={() => setEditing((e) => !e)}
              className={editing ? "bg-accent" : ""}
            >
              {editing ? (
                <>
                  <GitBranch /> Save Version
                </>
              ) : (
                <>
                  <Pencil /> Edit Workflow
                </>
              )}
            </Button>
          </div>
        )}
      </ReactFlow>
    </div>
  );
}
