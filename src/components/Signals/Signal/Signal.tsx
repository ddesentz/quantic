import { breadcrumbs } from "@/signals/navigation";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppWindowIcon, GitBranch, KeyRound, Workflow } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "../../ui/tabs";
import { TabsContent } from "@radix-ui/react-tabs";
import { SignalWorkflow } from "./SignalWorkflow";
import { SignalLineage } from "./SignalLineage";
import { SignalAccess } from "./SignalAccess";
import { SignalOverview } from "./SignalOverview";

export function Signal() {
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

  return (
    <div className="flex flex-1 flex-col">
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
  );
}
