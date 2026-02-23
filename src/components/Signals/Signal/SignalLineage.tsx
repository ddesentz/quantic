import { Button } from "@/components/ui/button";
import { SignalWorkflow } from "./SignalWorkflow";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { CopyPlus, FolderGit } from "lucide-react";

const versions = [
  {
    id: "v1",
    description: "Initial version of the signal.",
    timestamp: new Date("2024-01-01T10:00:00Z"),
  },
  {
    id: "v2",
    description: "Updated transformation logic in node A.",
    timestamp: new Date("2024-02-15T14:30:00Z"),
  },
  {
    id: "v3",
    description: "Added new input field to node B.",
    timestamp: new Date("2024-03-20T09:45:00Z"),
  },
];

export function SignalLineage() {
  const [activeVersion, setActiveVersion] = useState(
    versions[versions.length - 1],
  );
  const [description, setDescription] = useState<string>("");

  const handleDescriptionChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setDescription(e.target.value);
  };

  return (
    <div className="flex flex-1 h-full rounded-md border border-input p-4">
      <div className="flex flex-1 flex-col gap-4 pr-4 border-r border-input mr-2">
        <p className="font-bold text-lg">Version History</p>
        <div className="flex flex-col-reverse gap-1">
          {versions.map((version) => (
            <div
              className={`flex flex-row items-center justify-between hover:bg-accent/50 rounded-md py-2 px-4 cursor-pointer ${
                version.id === activeVersion.id ? "bg-accent" : ""
              }`}
              key={version.id}
              onClick={() => setActiveVersion(version)}
            >
              <p className="text-lg font-bold">{version.id}</p>
              <div>
                <p className="text-sm text-muted-foreground">
                  {version.timestamp.toLocaleDateString()}
                </p>
                <p className="text-sm text-muted-foreground">
                  {version.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-4 flex-col gap-1">
        <div className="flex flex-4">
          <SignalWorkflow />
        </div>
        <div className="flex flex-1 flex-col gap-1 h-full rounded-md border border-input p-4">
          <div className="flex flex-row justify-between items-center">
            <p>Version Notes</p>
            <div className="flex flex-row gap-4 ml-auto">
              <Button variant="outline" size="sm">
                <CopyPlus /> Duplicate
              </Button>
              <Button variant="outline" size="sm">
                <FolderGit /> Checkout Version
              </Button>
            </div>
          </div>
          <Textarea
            placeholder="Enter version details on the signal output..."
            id="description"
            value={description}
            onChange={handleDescriptionChange}
            className="flex-1 bg-muted field-sizing-content resize-none"
          />
        </div>
      </div>
    </div>
  );
}
