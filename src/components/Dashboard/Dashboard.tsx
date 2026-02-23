import { breadcrumbs } from "@/signals/navigation";
import { useEffect } from "react";

export function Dashboard() {
  useEffect(() => {
    breadcrumbs.value = ["Dashboard"];
  }, []);

  return (
    <div className="flex flex-col flex-1 h-full gap-4">
      <div className="flex w-full flex-1 items-center justify-center text-center border border-input rounded-md p-4">
        Header & Quick Actions
      </div>
      <div className="flex w-full flex-1 items-center justify-center text-center border border-input rounded-md p-4">
        KPI STRIP (Health + Activity Metrics)
      </div>
      <div className="bg-muted flex-8 border border-input rounded-md p-4">
        <div className="flex flex-1 flex-row items-center justify-between w-full h-1/2">
          <div className="flex flex-1 border border-input rounded-md p-4 w-full items-center justify-center h-full">
            Work
          </div>
          <div className="flex flex-1 border border-input rounded-md p-4 w-full items-center justify-center h-full">
            Alerts
          </div>
        </div>
        <div className="flex flex-1 flex-row items-center justify-between w-full h-1/2">
          <div className="flex flex-1 border border-input rounded-md p-4 w-full items-center justify-center h-full">
            Performance
          </div>
          <div className="flex flex-1 border border-input rounded-md p-4 w-full items-center justify-center h-full">
            Sharing
          </div>
        </div>
      </div>
    </div>
  );
}
