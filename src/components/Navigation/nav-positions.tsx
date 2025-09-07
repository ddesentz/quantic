"use client";

import { ChevronRight } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { positions } from "@/signals/positions";
import { Icon } from "../ui/icon-picker";
import { Link, useParams } from "react-router-dom";

export function NavPositions() {
  const { positionId, candidateId } = useParams();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Positions</SidebarGroupLabel>
      <SidebarMenu>
        {positions.value.map((position) => (
          <Collapsible
            key={position.id}
            asChild
            defaultOpen={position.isOpen}
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  tooltip={position.title.value}
                  className={position.id === positionId ? "bg-accent/70!" : ""}
                >
                  <Link
                    to={`/${position.id}`}
                    className="flex flex-row gap-2 items-center group-data-[state=open]:max-w-[calc(100%-48px)] group-data-[state=open]:w-8"
                  >
                    <Icon name={position.icon.value} />

                    <span className="truncate block w-full gap-2">
                      {position.title.value}
                    </span>
                  </Link>

                  <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {position.candidates.value.map((candidate) => (
                    <SidebarMenuSubItem key={candidate.id}>
                      <SidebarMenuSubButton
                        asChild
                        className={
                          position.id === positionId &&
                          candidate.id === candidateId
                            ? "bg-accent/70!"
                            : ""
                        }
                      >
                        <Link to={`/${position.id}/${candidate.id}`}>
                          <span>
                            {candidate.firstName.value}{" "}
                            {candidate.lastName.value}
                          </span>
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
