"use client";

import { BriefcaseBusiness, FileUser } from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Link } from "react-router-dom";

export function NavCreate() {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Create</SidebarGroupLabel>
      <SidebarMenu className="gap-3">
        <SidebarMenuItem key={"Position"}>
          <SidebarMenuButton asChild tooltip={"Create New Position"}>
            <Link
              to={"/new-position"}
              className="outline-accent hover:font-bold outline outline-offset-1 outline-solid hover:outline-2"
            >
              <BriefcaseBusiness />
              <span>New Position</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem key={"Resume"}>
          <SidebarMenuButton asChild tooltip={"Create New Candiate Resume"}>
            <Link
              to={"/new-candidate"}
              className="outline-accent hover:font-bold outline outline-offset-1 outline-solid hover:outline-2"
            >
              <FileUser />
              <span>New Candidate Resume</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}
