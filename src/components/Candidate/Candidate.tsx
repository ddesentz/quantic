import { breadcrumbs } from "@/signals/navigation";
import { useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { positions } from "@/signals/positions";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../ui/resizable";
import { CandidateResumePreviewPanel } from "./CandidateResumePreviewPanel";
import { AdditionalContextPanel } from "./AdditionalContextPanel";

export function Candidate() {
  const { positionId, candidateId } = useParams();

  const { currentCandidate, currentPostion } = useMemo(() => {
    const currentPostion = positions.value.find((pos) => pos.id === positionId);
    if (currentPostion) {
      return {
        currentCandidate: currentPostion.candidates.value.find(
          (candidate) => candidate.id === candidateId
        ),
        currentPostion: currentPostion,
      };
    }
    return { currentCandidate: undefined, currentPostion: undefined };
  }, [[positionId, candidateId]]);

  useEffect(() => {
    if (currentCandidate && currentPostion) {
      breadcrumbs.value = [
        "Positions",
        currentPostion.title.value,
        `${currentCandidate.firstName.value} ${currentCandidate.lastName.value}`,
      ];
    }
  }, [currentCandidate, currentPostion]);

  return (
    <div className="flex flex-1 gap-4 flex-col">
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel defaultSize={50} minSize={50}>
          {currentCandidate && currentPostion && (
            <CandidateResumePreviewPanel
              candidate={currentCandidate}
              position={currentPostion}
            />
          )}
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel minSize={50}>
          {currentCandidate && currentPostion && (
            <AdditionalContextPanel
              candidate={currentCandidate}
              position={currentPostion}
            />
          )}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
