import { UserRoles, currentUser } from "@/signals/users";

import { ExecutiveDashboard } from "./Executive/ExecutiveDashboard";
import { ManagerDashboard } from "./Manager/ManagerDashboard";
import { ResearcherDashboard } from "./Researcher/ResearcherDashboard";
import { breadcrumbs } from "@/signals/navigation";
import { useEffect } from "react";

export function Dashboard() {
  useEffect(() => {
    breadcrumbs.value = ["Dashboard"];
  }, []);

  const DisplayDashboard = () => {
    if (!currentUser.value) {
      return <div>No user logged in</div>;
    }
    switch (currentUser.value.userRole) {
      case UserRoles.Researcher:
        return <ResearcherDashboard />;
      case UserRoles.Manager:
        return <ManagerDashboard />;
      case UserRoles.Executive:
        return <ExecutiveDashboard />;
      default:
        return <div>Role not recognized</div>;
    }
  };

  return <DisplayDashboard />;
}
