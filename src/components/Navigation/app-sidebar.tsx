"use client";

import * as React from "react";
// @ts-ignore
import GovStarTextLogo from "@/assets/GovStarTextLogo.svg?react";
// @ts-ignore
import GovStarLogo from "@/assets/GovStarLogo.svg?react";
import { NavPositions } from "@/components/Navigation/nav-positions";
import { NavCreate } from "@/components/Navigation/nav-create";
import { NavUser } from "@/components/Navigation/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Separator } from "../ui/separator";
import { currentUser } from "@/signals/users";
import { Link } from "react-router-dom";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <Link to={"/"}>
        <SidebarHeader>
          <GovStarTextLogo className="w-full h-12 text-primary block group-data-[collapsible=icon]:hidden hover:drop-shadow-xs hover:drop-shadow-accent" />
          <GovStarLogo className="w-full h-12 text-primary hidden group-data-[collapsible=icon]:block hover:drop-shadow-xs hover:drop-shadow-accent-foreground" />
        </SidebarHeader>
      </Link>
      <SidebarContent>
        <NavCreate />
        <Separator className="mx-2 mt-2 w-[calc(100%-16px)]!" />
        <NavPositions />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={currentUser.value} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
