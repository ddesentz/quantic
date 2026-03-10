"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { ChevronDown, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { signals, SignalStatus, type ISignal } from "@/signals/signals";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { users } from "@/signals/users";
import { deltaTime, LIFECYCLES } from "@/lib/data-processing";
import { useNavigate } from "react-router-dom";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function TeamSignalActivity() {
  const navigate = useNavigate();

  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(
    new Set(users.value.map((user) => user.id)),
  );

  const toggleGroup = (category: string) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedGroups(newExpanded);
  };

  const groupedSignals = signals.value.reduce(
    (acc, item) => {
      if (!acc[item.author.id]) {
        acc[item.author.id] = [];
      }
      acc[item.author.id].push(item);
      return acc;
    },
    {} as Record<string, ISignal[]>,
  );

  const renderStatus = (status: SignalStatus) => {
    const lifecycle = LIFECYCLES.find((l) => l.stage === status);
    if (!lifecycle) return status;
    return (
      <span
        className={
          "inline-flex items-center rounded-full px-3 py-1 text-xs  uppercase"
        }
        style={{ backgroundColor: lifecycle.color + "CC" }}
      >
        {status}
      </span>
    );
  };

  const renderHealth = (healthScore: number) => {
    let color = "bg-green-500";
    if (healthScore < 60) {
      color = "bg-red-500";
    } else if (healthScore < 70) {
      color = "bg-yellow-500";
    } else if (healthScore < 80) {
      color = "bg-orange-500";
    } else if (healthScore < 90) {
      color = "bg-lime-500";
    }
    return (
      <div className="flex items-center gap-2">
        <div className={`h-2 w-2 rounded-full ${color}`}></div>
        {healthScore}%
      </div>
    );
  };

  const handleSignalSelect = (signalId: string) => {
    navigate(`/signals/${signalId}`);
  };

  return (
    <div className="flex flex-2 flex-col border border-input rounded-md bg-accent-foreground/10 ">
      <p className="font-semibold text-foreground mb-4 w-full px-4 pt-4 pb-0">
        Team Signal Activity
      </p>
      <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm h-full">
        <Table className="table-fixed" style={{ width: "100%" }}>
          <TableHeader>
            <TableRow>
              <TableHead className="font-semibold text-foreground">
                Signal
              </TableHead>
              <TableHead className="font-semibold text-foreground">
                Status
              </TableHead>
              <TableHead className="font-semibold text-foreground">
                Updated
              </TableHead>
              <TableHead className="font-semibold text-foreground flex flex-row gap-1 items-center">
                Health{" "}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="ml-1 h-3 w-3 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent
                    side="right"
                    className="px-2 py-3 text-xs w-60"
                  >
                    <p className="font-bold">Signal Health Score =</p>
                    <div className="flex flex-col gap-1 mt-1 pl-4 w-full">
                      <div className="flex flex-row w-full items-center justify-between">
                        <p className="flex flex-3 italic">Predictive Score</p>
                        <p className="flex flex-1 font-bold">35%</p>
                      </div>

                      <div className="flex flex-row w-full items-center justify-between">
                        <p className="flex flex-3 italic">Data Score</p>
                        <p className="flex flex-1 font-bold">25%</p>
                      </div>

                      <div className="flex flex-row w-full items-center justify-between">
                        <p className="flex flex-3 italic">
                          Implementation Score
                        </p>
                        <p className="flex flex-1 font-bold">25%</p>
                      </div>
                      <div className="flex flex-row w-full items-center justify-between">
                        <p className="flex flex-3 italic">Operational Score</p>
                        <p className="flex flex-1 font-bold">15%</p>
                      </div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Object.entries(groupedSignals).map(([authorId, signals]) => {
              const isExpanded = expandedGroups.has(authorId);
              const author =
                users.value.find((u) => u.id === authorId) || users.value[0];
              return [
                <TableRow
                  className="bg-muted-foreground/10 hover:bg-muted-foreground/40 cursor-pointer"
                  key={`header-${authorId}`}
                  onClick={() => toggleGroup(authorId)}
                >
                  <TableCell colSpan={4}>
                    <div className="flex items-center gap-3">
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          !isExpanded && "-rotate-90",
                        )}
                      />
                      <div className="text-foreground text-xs flex flex-row items-center">
                        <Avatar className="h-8 w-8 rounded-lg flex items-center">
                          <AvatarImage
                            src={author.avatar}
                            alt={author.name}
                            className="size-6"
                          />
                          <AvatarFallback className="rounded-lg">
                            CN
                          </AvatarFallback>
                        </Avatar>
                        {author.name}
                      </div>
                      <div className="ml-2 bg-accent-foreground/10 text-accent-foreground rounded-full px-2 text-xs">
                        {signals.length}
                      </div>
                    </div>
                  </TableCell>
                </TableRow>,
                ...(isExpanded
                  ? signals
                      .sort(
                        (a, b) => b.updatedAt.getTime() - a.updatedAt.getTime(),
                      )
                      .map((signal) => (
                        <TableRow
                          key={signal.id}
                          onClick={() => handleSignalSelect(signal.id)}
                          className="hover:bg-muted-foreground/40 cursor-pointer"
                        >
                          <TableCell className="pl-12 font-medium">
                            {signal.name}
                          </TableCell>
                          <TableCell className="font-mono font-semibold">
                            {renderStatus(signal.status)}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {deltaTime(signal.updatedAt)}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {renderHealth(signal.healthScore)}
                          </TableCell>
                        </TableRow>
                      ))
                  : []),
              ];
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
