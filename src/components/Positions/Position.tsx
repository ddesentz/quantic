import { breadcrumbs } from "@/signals/navigation";
import { useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { positions } from "@/signals/positions";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../ui/resizable";
import { PositionDetailPanel } from "./PositionDetailPanel";
import { SearchX } from "lucide-react";
import { CandidatesDetailPanel } from "./CandidatesDetailsPanel";

export function Position() {
  const { positionId } = useParams();
  const currentPostion = useMemo(() => {
    if (positionId) {
      const currentPostion = positions.value.find(
        (pos) => pos.id === positionId
      );
      return currentPostion;
    }
    return undefined;
  }, [positionId, positions.value]);

  useEffect(() => {
    if (currentPostion) {
      breadcrumbs.value = ["Positions", currentPostion.title.value];
    }
  }, [currentPostion]);

  return (
    <div className="flex flex-1 gap-4 flex-col">
      {currentPostion ? (
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel defaultSize={50} minSize={20}>
            <PositionDetailPanel position={currentPostion} />
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel minSize={50}>
            <CandidatesDetailPanel position={currentPostion} />
          </ResizablePanel>
        </ResizablePanelGroup>
      ) : (
        <div className="flex flex-1 items-center justify-center flex-col">
          <SearchX className="size-1/3 text-accent" />
          <p className="text-muted-foreground text-4xl">Position not found</p>
        </div>
      )}
    </div>
  );
}
