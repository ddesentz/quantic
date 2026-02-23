"use client";

import * as React from "react";
// @ts-ignore
import WalleyeLogoFull from "@/assets/WalleyeLogoFull.svg?react";
// @ts-ignore
import WalleyeLogoIcon from "@/assets/WalleyeLogoIcon.svg?react";
import { NavCreate } from "@/components/Navigation/nav-create";
import { NavUser } from "@/components/Navigation/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { currentUser } from "@/signals/users";
import { Link } from "react-router-dom";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <Link to={"/"}>
        <SidebarHeader>
          <WalleyeLogoFull className="w-full h-12 text-primary block group-data-[collapsible=icon]:hidden hover:drop-shadow-xs hover:drop-shadow-accent" />
          <WalleyeLogoIcon className="w-full h-12 text-primary hidden group-data-[collapsible=icon]:block hover:drop-shadow-xs hover:drop-shadow-accent-foreground" />
        </SidebarHeader>
      </Link>
      <SidebarContent>
        <NavCreate />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={currentUser.value} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
