import {
  Activity,
  Check,
  Database,
  Eye,
  Share2,
  SquareArrowRight,
  X,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";
import type { IAction } from "@/lib/data-processing";
import { users } from "@/signals/users";

const mockActionItems: IAction[] = [
  {
    title: "Candidate Approval - Signal X",
    requestedBy: users.value[3],
    icon: <Activity className="h-5 w-5 text-blue-500" />,
  },
  {
    title: "Candidate Approval - Signal Y",
    requestedBy: users.value[2],
    icon: <Activity className="h-5 w-5 text-blue-500" />,
  },
  {
    title: "Dataset Access Approval - Dataset 1",
    requestedBy: users.value[2],
    icon: <Database className="h-5 w-5 text-gray-500" />,
  },
  {
    title: "View Access - Signal Z",
    requestedBy: users.value[3],
    icon: <Eye className="h-5 w-5 text-green-500" />,
  },
  {
    title: "Share Signal A with Team 2",
    requestedBy: users.value[0],
    icon: <Share2 className="h-5 w-5 text-amber-500" />,
  },
  {
    title: "Use Team 3's Signal B",
    requestedBy: users.value[0],
    icon: <SquareArrowRight className="h-5 w-5 text-yellow-500" />,
  },
  {
    title: "Candidate Approval - Signal B",
    requestedBy: users.value[2],
    icon: <Activity className="h-5 w-5 text-blue-500" />,
  },
  {
    title: "Dataset Access Approval - Dataset 2",
    requestedBy: users.value[2],
    icon: <Database className="h-5 w-5 text-gray-500" />,
  },
  {
    title: "View Access - Signal B",
    requestedBy: users.value[3],
    icon: <Eye className="h-5 w-5 text-green-500" />,
  },
  {
    title: "View Access - Signal D",
    requestedBy: users.value[3],
    icon: <Eye className="h-5 w-5 text-green-500" />,
  },
];

export default function ActionRequired() {
  return (
    <div className="flex flex-1 flex-col border border-input rounded-md bg-accent-foreground/10 ">
      <p className="font-semibold text-foreground mb-4 w-full px-4 pt-4 pb-0">
        Action Required
      </p>
      <div className="overflow-auto rounded-lg border border-border bg-card shadow-sm h-full p-2 max-h-full">
        {mockActionItems.map((action, index) => (
          <div
            key={index}
            className="flex flex-row items-center text-sm gap-4 hover:bg-muted-foreground/40 rounded-md px-1 py-2 cursor-pointer"
          >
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
              <Button className="bg-green-500 hover:bg-green-500">
                <Check className="size-4" />
              </Button>
              <Button className="bg-red-500 hover:bg-red-500">
                <X className="size-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
