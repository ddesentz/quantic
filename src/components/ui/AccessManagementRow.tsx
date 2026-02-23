import { Checkbox } from "./checkbox";

interface AccessManagementRowProps {
  accessLabel: string;
  researcherAccess: boolean;
  managerAccess: boolean;
  executiveAccess: boolean;
}

export function AccessManagementRow({
  accessLabel,
  researcherAccess,
  managerAccess,
  executiveAccess,
}: AccessManagementRowProps) {
  return (
    <div className="flex flex-row items-start w-full px-4 pt-2">
      <p className="flex flex-4">{accessLabel}</p>
      <div className="flex flex-1 justify-center">
        <Checkbox checked={researcherAccess} className="p-2" />
      </div>
      <div className="flex flex-1 justify-center">
        <Checkbox checked={managerAccess} className="p-2" />
      </div>
      <div className="flex flex-1 justify-center">
        <Checkbox checked={executiveAccess} className="p-2" />
      </div>
    </div>
  );
}
