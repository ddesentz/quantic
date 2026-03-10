"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronsUpDown, LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { currentUser, users } from "@/signals/users";

export function NavUser({
  user,
}: {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}) {
  const { isMobile } = useSidebar();

  const handleUserChange = (userId: string) => {
    currentUser.value =
      users.value.find((u) => u.id === userId) || currentUser.value;
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs">{user.email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg px-3 py-2 gap-4"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <div className="border-b border-input pb-2 mb-2">
              <Select
                value={currentUser.value.id}
                onValueChange={handleUserChange}
              >
                <SelectTrigger
                  className="rounded-lg flex"
                  aria-label="Select a value"
                >
                  <SelectValue>
                    <div className="text-foreground text-xs flex flex-row items-center">
                      <Avatar className="h-8 w-8 rounded-lg flex items-center">
                        <AvatarImage
                          src={user.avatar}
                          alt={user.name}
                          className="size-6"
                        />
                        <AvatarFallback className="rounded-lg">
                          CN
                        </AvatarFallback>
                      </Avatar>
                      {user.name}
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {users.value.map((user) => (
                    <SelectItem
                      key={user.id}
                      value={user.id}
                      className="rounded-lg"
                    >
                      <div className="text-foreground text-xs flex flex-row items-center">
                        <Avatar className="h-8 w-8 rounded-lg flex items-center">
                          <AvatarImage
                            src={user.avatar}
                            alt={user.name}
                            className="size-6"
                          />
                          <AvatarFallback className="rounded-lg">
                            CN
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="truncate font-medium">
                            {user.name}
                          </span>
                          <span className="truncate text-xs text-muted-foreground">
                            {user.userRole}
                          </span>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <DropdownMenuItem>
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
