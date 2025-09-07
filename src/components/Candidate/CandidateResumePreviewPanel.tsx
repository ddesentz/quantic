import { Download } from "lucide-react";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import type { ICandidate, IPosition } from "@/signals/positions";
import { ResumePreview } from "./ResumePreview";
import { downloadComponentAsPDF } from "@/lib/pdf-export";

interface ICandidateResumePreview {
  candidate: ICandidate;
  position: IPosition;
}

export function CandidateResumePreviewPanel({
  candidate,
  position,
}: ICandidateResumePreview) {
  const downloadPDF = async () => {
    // This does not render the data table to the pdf. In prod this portion would be done on the backend and not handled by this frontend library
    await downloadComponentAsPDF(
      <div className="bg-background p-4 h-[100svh] overflow-visible">
        <ResumePreview candidate={candidate} position={position} />
      </div>,
      {
        filename: `${candidate.firstName.value}-${candidate.lastName.value}-${position.title.value}-Resume.pdf`,
        format: "letter",
        orientation: "portrait",
      }
    );
  };

  return (
    <div className="flex flex-1 gap-4 flex-col p-1 pr-7 overflow-hidden h-full max-h-full">
      <div className="flex flex-row justify-between items-center">
        <p className="text-muted-foreground text-2xl font-bold">
          GovStar Resume Preview
        </p>
        <Button
          variant={"outline"}
          onClick={downloadPDF}
          className="bg-accent w-fit ml-auto font-bold cursor-pointer"
        >
          Download PDF <Download />
        </Button>
      </div>
      <Separator />
      <ResumePreview candidate={candidate} position={position} />
    </div>
  );
}
