import { Button } from "../ui/button";
import { Sparkles } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../ui/resizable";
import ResumeUpload from "../ui/resume-upload";
import { SearchSelect } from "../ui/SearchSelect/SearchSelect";
import { useEffect, useMemo, useState } from "react";
import {
  type ICandidate,
  type IPositionJSON,
  positions,
} from "@/signals/positions";
import { unwrapSignalsDeep } from "@/lib/data-processing";
import { Label } from "../ui/label";
import { ReadOnlyDetail } from "../ui/read-only-detail";
import { breadcrumbs } from "@/signals/navigation";
import type { FileWithPreview } from "@/hooks/use-file-upload";
import { signal } from "@preact/signals-react";
import { getRandomNumber } from "@/lib/utils";
// @ts-ignore
import GovStarLogoAlt from "@/assets/GovStarLogoAlt.svg?react";

const loadInit = () => {
  const jsonList = unwrapSignalsDeep(positions);
  const searchParams = new URLSearchParams(window.location.search);
  const positionId = searchParams.get("positionId");
  return jsonList.find((pos) => pos.id === positionId);
};

export function CreateCandidate() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [generating, setGenerating] = useState<boolean>(false);
  const [selectedPosition, setSelectedPosition] = useState<
    IPositionJSON | undefined
  >(loadInit());
  const [selectedFile, setSelectedFile] = useState<FileWithPreview | undefined>(
    undefined
  );
  const positionQueryId = searchParams.get("positionId");

  const positionList = useMemo(() => {
    const jsonList = unwrapSignalsDeep(positions);
    return jsonList;
  }, [positions.value]);

  useEffect(() => {
    setSelectedPosition(positionList.find((pos) => pos.id === positionQueryId));
  }, [positionQueryId]);

  useEffect(() => {
    breadcrumbs.value = ["New Candidate"];
  }, []);

  useEffect(() => {
    let generateTimeoutId: NodeJS.Timeout;
    // Mock AI API Results that takes 3s
    if (generating && selectedPosition) {
      generateTimeoutId = setTimeout(() => {
        const currentPostion = positions.value.find(
          (pos) => pos.id === selectedPosition.id
        );
        if (currentPostion) {
          const currentCandidates = currentPostion.candidates.value;
          const newCanId = `can-${currentCandidates.length + 1}`;
          const newCandidate = {
            id: newCanId,
            firstName: signal("FirstName"),
            lastName: signal("LastName"),
            score: signal(getRandomNumber(60, 99)),
          } as ICandidate;

          const updatePosition = {
            ...currentPostion,
            candidates: signal([...currentCandidates, newCandidate]),
          };

          const newPositions = positions.value.map((pos) => {
            if (pos.id === currentPostion.id) {
              return updatePosition;
            }
            return pos;
          });
          positions.value = [...newPositions];
          navigate(`/${updatePosition.id}/${newCanId}`);
        }
      }, 3000);
    }

    return () => {
      clearTimeout(generateTimeoutId);
    };
  }, [generating]);

  const handleGenerate = () => {
    setGenerating(true);
  };

  return (
    <div className="flex flex-1 gap-4 flex-col">
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel defaultSize={50} minSize={50}>
          <div className="flex flex-1 flex-col gap-4 p-1 pr-7 overflow-hidden h-full max-h-full justify-start">
            <p className="text-muted-foreground text-2xl font-bold">Position</p>
            <SearchSelect
              label="Position"
              options={positionList}
              value={selectedPosition}
              setValue={setSelectedPosition}
              setAction={() => {}}
              valueKey="id"
              labelKey="title"
              iconKey="icon"
              showLabel={false}
              className="max-h-fit"
            />
            {selectedPosition && (
              <>
                <div className="flex flex-1 gap-2 flex-col min-h-0">
                  <Label htmlFor="iconPicker">About</Label>
                  <div className="flex flex-1 w-full min-h-0">
                    <ReadOnlyDetail value={selectedPosition.about} />
                  </div>
                </div>
                <div className="flex flex-1 gap-2 flex-col min-h-0">
                  <Label htmlFor="iconPicker">Responsibilities</Label>
                  <div className="flex flex-1 w-full min-h-0">
                    <ReadOnlyDetail value={selectedPosition.responsibilites} />
                  </div>
                </div>
                <div className="flex flex-1 gap-2 flex-col min-h-0">
                  <Label htmlFor="iconPicker">Requirements</Label>
                  <div className="flex flex-1 w-full min-h-0">
                    <ReadOnlyDetail value={selectedPosition.requirements} />
                  </div>
                </div>
              </>
            )}
          </div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel minSize={40}>
          <div className="flex flex-1 flex-col gap-4 p-1 pl-7 overflow-hidden h-full max-h-full">
            <p className="text-muted-foreground text-2xl font-bold">
              Upload Candidate Resume
            </p>
            <ResumeUpload setSelectedFile={setSelectedFile} />
            <Button
              variant={"outline"}
              disabled={!selectedFile || !selectedPosition}
              onClick={handleGenerate}
              className="bg-accent w-full font-bold cursor-pointer text-sm"
            >
              Generate GovStar Resume{" "}
              {generating ? (
                <GovStarLogoAlt className="size-6 drop-shadow-xs drop-shadow-white animate-[spin_3s_linear_infinite]" />
              ) : (
                <Sparkles />
              )}
            </Button>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
