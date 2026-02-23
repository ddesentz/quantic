"use client";

import { Activity, LayoutDashboard } from "lucide-react";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Link } from "react-router-dom";

export function NavCreate() {
  return (
    <SidebarGroup>
      <SidebarMenu className="gap-3">
        <SidebarMenuItem key={"Position"}>
          <SidebarMenuButton asChild tooltip={"Signal Dashboard"}>
            <Link to={"/"}>
              <LayoutDashboard />
              <span>Dashboard</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem key={"Resume"}>
          <SidebarMenuButton asChild tooltip={"Manage Signals"}>
            <Link to={"/signals"}>
              <Activity />
              <span>Signals</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}
