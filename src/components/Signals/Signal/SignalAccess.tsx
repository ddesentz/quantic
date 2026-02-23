import { Button } from "@/components/ui/button";
import { Activity, Database, Plus, Rotate3d } from "lucide-react";
import { UserRoles } from "@/signals/users";
import { AccessManagementRow } from "@/components/ui/AccessManagementRow";

const signalAccessSettings = [
  {
    accessLabel: "Dataset Management",
    researcherAccess: false,
    managerAccess: true,
    executiveAccess: true,
  },
  {
    accessLabel: "Workflow Editing",
    researcherAccess: false,
    managerAccess: true,
    executiveAccess: true,
  },
  {
    accessLabel: "Signal Lineage Viewing",
    researcherAccess: true,
    managerAccess: true,
    executiveAccess: true,
  },
  {
    accessLabel: "Version History Viewing",
    researcherAccess: true,
    managerAccess: true,
    executiveAccess: true,
  },
  {
    accessLabel: "Signal Publishing",
    researcherAccess: false,
    managerAccess: true,
    executiveAccess: true,
  },
  {
    accessLabel: "Team Management",
    researcherAccess: false,
    managerAccess: true,
    executiveAccess: true,
  },
  {
    accessLabel: "External Sharing",
    researcherAccess: false,
    managerAccess: false,
    executiveAccess: true,
  },
];

const transformationAccessSettings = [
  {
    accessLabel: "Transformation Editing",
    researcherAccess: false,
    managerAccess: true,
    executiveAccess: true,
  },
  {
    accessLabel: "Transformation Versioning",
    researcherAccess: true,
    managerAccess: true,
    executiveAccess: true,
  },
];

const datasetAccessSettings = [
  {
    accessLabel: "Dataset Editing",
    researcherAccess: false,
    managerAccess: true,
    executiveAccess: true,
  },
  {
    accessLabel: "Dataset Versioning",
    researcherAccess: true,
    managerAccess: true,
    executiveAccess: true,
  },
];

export function SignalAccess() {
  return (
    <div className="flex flex-1 flex-col gap-4 h-full rounded-md border border-input p-4">
      <div className="flex flex-row h-fit w-full gap-4 border border-input rounded-md p-4 shadow-2xl">
        <div className="flex flex-col flex-4">
          <p className="font-bold text-lg">Team Members</p>
          <p className="text-sm text-muted-foreground">
            Invite or Manage your team
          </p>
        </div>
        <Button>
          <Plus className="size-4" />
          Add Members
        </Button>
      </div>
      <div className="flex flex-col h-full w-full border border-input rounded-md shadow-2xl">
        <div className="flex flex-row items-start w-full px-4 pt-2 pb-1 border-b border-input">
          <p className="flex flex-4">Access</p>
          <p className="flex flex-1 justify-center">{UserRoles.Researcher}</p>
          <p className="flex flex-1 justify-center">{UserRoles.Manager}</p>
          <p className="flex flex-1 justify-center">{UserRoles.Executive}</p>
        </div>
        <div className="flex flex-row items-start w-full  bg-accent-foreground/10 px-4 py-2 gap-4 my-1">
          <Activity className="text-blue-500" />
          <p className="text-md">Signal Management</p>
        </div>
        {signalAccessSettings.map((setting) => (
          <AccessManagementRow
            key={setting.accessLabel}
            accessLabel={setting.accessLabel}
            researcherAccess={setting.researcherAccess}
            managerAccess={setting.managerAccess}
            executiveAccess={setting.executiveAccess}
          />
        ))}
        <span className="border-b border-input w-full pt-2" />

        <div className="flex flex-row items-start w-full  bg-accent-foreground/10 px-4 py-2 gap-4 my-1">
          <Rotate3d className="text-blue-500" />
          <p className="text-md">Workflow & Transformation Management</p>
        </div>
        {transformationAccessSettings.map((setting) => (
          <AccessManagementRow
            key={setting.accessLabel}
            accessLabel={setting.accessLabel}
            researcherAccess={setting.researcherAccess}
            managerAccess={setting.managerAccess}
            executiveAccess={setting.executiveAccess}
          />
        ))}
        <span className="border-b border-input w-full pt-2" />
        <div className="flex flex-row items-start w-full  bg-accent-foreground/10 px-4 py-2 gap-4 my-1">
          <Database className="text-blue-500" />
          <p className="text-md">Dataset Management</p>
        </div>
        {datasetAccessSettings.map((setting) => (
          <AccessManagementRow
            key={setting.accessLabel}
            accessLabel={setting.accessLabel}
            researcherAccess={setting.researcherAccess}
            managerAccess={setting.managerAccess}
            executiveAccess={setting.executiveAccess}
          />
        ))}
      </div>
    </div>
  );
}
