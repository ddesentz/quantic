import {
  Activity,
  AppWindowIcon,
  GitBranch,
  KeyRound,
  Lock,
  Workflow,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "../../ui/tabs";
import { currentUser, users } from "@/signals/users";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { ActionBanner } from "@/components/Action/ActionBanner";
import { Button } from "@/components/ui/button";
import { SignalAccess } from "./SignalAccess";
import { SignalLineage } from "./SignalLineage";
import { SignalOverview } from "./SignalOverview";
import { SignalWorkflow } from "./SignalWorkflow";
import { TabsContent } from "@radix-ui/react-tabs";
import { breadcrumbs } from "@/signals/navigation";
import { signals } from "@/signals/signals";

const mockAction = {
  title: "Candidate Approval - Signal X",
  requestedBy: users.value[3],
  icon: <Activity className="h-5 w-5 text-blue-500" />,
  for: "sig-2",
};

export function Signal() {
  const navigate = useNavigate();
  const { signalId } = useParams();
  const [currentTab, setCurrentTab] = useState("overview");

  useEffect(() => {
    if (signalId) {
      breadcrumbs.value = ["Signals", signalId];
    }
  }, [signalId]);

  const handleTabChange = (value: string) => {
    setCurrentTab(value);
  };

  const currentUserId = currentUser.value.id;

  const hasAccess = useMemo(() => {
    const signal = signals.value.find((s) => s.id === signalId);
    if (!signal) return false;

    if (signal.status === "Draft" && currentUserId !== signal.author.id) {
      return false;
    }

    return true;
  }, [signalId, currentUserId]);

  if (!hasAccess) {
    return (
      <div className="flex flex-1 flex-col w-full h-full items-center justify-center gap-4">
        <Lock className="size-20" />
        <p className="text-xl">No Access to Signal</p>
        <p className="text-md text-muted-foreground text-center">
          You do not have the proper permissions to view this Signal. <br />
          If you believe this is a mistake, please contact your Manager
        </p>
        <div className="flex flex-row gap-8 pt-4">
          <Button variant="outline" onClick={() => navigate(`/signals/`)}>
            Go to Signals
          </Button>
          <Button>Request Access</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {mockAction.for === signalId && <ActionBanner action={mockAction} />}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Tabs
          value={currentTab}
          onValueChange={handleTabChange}
          className="flex flex-1 flex-col gap-4 overflow-hidden"
        >
          <TabsList className="w-full gap-2 bg-accent-foreground/10 p-1">
            <TabsTrigger value="overview" className="flex-1 gap-2">
              <AppWindowIcon />
              Overview
            </TabsTrigger>
            <TabsTrigger value="workflow" className="flex-1 gap-2">
              <Workflow />
              Workflow
            </TabsTrigger>
            <TabsTrigger value="lineage" className="flex-1 gap-2">
              <GitBranch />
              Lineage
            </TabsTrigger>
            <TabsTrigger value="access" className="flex-1 gap-2">
              <KeyRound />
              Access
            </TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="flex flex-1 overflow-hidden">
            <SignalOverview />
          </TabsContent>
          <TabsContent value="workflow" className="flex flex-1">
            <SignalWorkflow workflow />
          </TabsContent>
          <TabsContent value="lineage" className="flex flex-1">
            <SignalLineage />
          </TabsContent>
          <TabsContent value="access" className="flex flex-1">
            <SignalAccess />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
