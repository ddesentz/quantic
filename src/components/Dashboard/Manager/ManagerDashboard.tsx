import ActionRequired from "./ActionRequired";
import { ManagerLifeCycleBanner } from "./ManagerLifeCycleBanner";
import { ManagerSharingMetrics } from "./ManagerSharingMetrics";
import TeamSignalActivity from "./TeamSignalActivity";

export function ManagerDashboard() {
  return (
    <div className="flex flex-1 w-full flex-col gap-4 overflow-hidden">
      <ManagerLifeCycleBanner />
      <ManagerSharingMetrics />
      <div className="flex flex-row gap-4 flex-1 h-full overflow-hidden">
        <ActionRequired />
        <TeamSignalActivity />
      </div>
    </div>
  );
}
