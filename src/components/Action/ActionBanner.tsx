import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Check, X } from "lucide-react";

import { Button } from "../ui/button";
import type { IAction } from "@/lib/data-processing";
import { currentUser } from "@/signals/users";

interface ActionBannerProps {
  action: IAction;
}

export function ActionBanner({ action }: ActionBannerProps) {
  if (currentUser.value.userRole !== "Manager") {
    return null;
  }
  return (
    <div className="flex flex-row items-center text-sm gap-4 bg-accent px-4 py-2 border border-input rounded-md mb-4">
      {action.icon}
      <div className="flex flex-col">
        <p className="font-medium truncate no-wrap">{action.title}</p>
        <div className="text-foreground text-xs flex flex-row items-center">
          <p className="italic text-muted-foreground">requested by</p>
          <Avatar className="h-8 w-8 rounded-lg flex items-center px-2">
            <AvatarImage
              src={action.requestedBy.avatar}
              alt={action.requestedBy.name}
              className="size-6"
            />
            <AvatarFallback className="rounded-lg">CN</AvatarFallback>
          </Avatar>
          {action.requestedBy.name}
        </div>
      </div>
      <div className="flex flex-row ml-auto gap-2">
        <Button className="bg-green-500/80 hover:bg-green-500/80">
          Approve <Check className="size-4" />
        </Button>
        <Button className="bg-red-500/80 hover:bg-red-500/80">
          Reject <X className="size-4" />
        </Button>
      </div>
    </div>
  );
}
