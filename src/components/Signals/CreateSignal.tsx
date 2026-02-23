import { breadcrumbs } from "@/signals/navigation";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { SignalWorkflow } from "./Signal/SignalWorkflow";
import { Button } from "../ui/button";
import { CloudUpload } from "lucide-react";

export function CreateSignal() {
  const { signalId } = useParams();

  useEffect(() => {
    if (signalId) {
      breadcrumbs.value = ["Create New Signal"];
    }
  }, [signalId]);

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex flex-row justify-between items-center gap-8">
        <p className="text-foreground text-lg font-bold">Create New Signal</p>
        <Button
          variant={"outline"}
          onClick={() => {}}
          className="bg-accent w-fit ml-auto font-bold cursor-pointer"
        >
          <CloudUpload /> Publish Signal
        </Button>
      </div>
      <SignalWorkflow editable />
    </div>
  );
}
