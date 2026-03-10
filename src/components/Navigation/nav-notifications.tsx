import {
  Activity,
  Bell,
  CheckCheck,
  KeyRound,
  TrendingDown,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Badge } from "../ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface INotification {
  title: string;
  time: string;
  icon: React.ReactNode;
}

const mockNotifications = [
  {
    title: "New Candidate Signal",
    time: "2 minutes ago",
    icon: <Activity className="h-5 w-5 text-blue-500" />,
  },
  {
    title: "Signal X was Approved!",
    time: "1 hour ago",
    icon: <CheckCheck className="h-5 w-5 text-green-500" />,
  },
  {
    title: "Grunt 1 requested access to Signal Y",
    time: "3 hours ago",
    icon: <KeyRound className="h-5 w-5" />,
  },
  {
    title: "Grunt 2 shared access to Signal X",
    time: "3 days ago",
    icon: <KeyRound className="h-5 w-5" />,
  },
  {
    title: "Signal Z Health drop -32.4%",
    time: "4 days ago",
    icon: <TrendingDown className="h-5 w-5 text-red-500" />,
  },
];

export const Notifications = () => (
  <Popover>
    <PopoverTrigger asChild>
      <Button className="relative" size="icon" variant="ghost">
        <Bell className="h-5 w-5" />
        <Badge className="-right-1 -top-1 absolute h-5 w-5 items-center justify-center rounded-full p-0 text-xs">
          {mockNotifications.length}
        </Badge>
      </Button>
    </PopoverTrigger>
    <PopoverContent className="w-80">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold">Notifications</h4>
          <Button size="sm" variant="ghost">
            Mark all as read
          </Button>
        </div>
        <Separator />
        <div className="space-y-2">
          {mockNotifications.map((notification, index) => (
            <NotificationItem key={index} {...notification} />
          ))}
        </div>
      </div>
    </PopoverContent>
  </Popover>
);

const NotificationItem = (notification: INotification) => (
  <div className="flex flex-row items-center text-sm gap-4 hover:bg-muted-foreground/40 rounded-md px-1 py-2 cursor-pointer">
    {notification.icon}
    <div className="flex flex-col">
      <p className="font-medium truncate no-wrap">{notification.title}</p>
      <p className="text-muted-foreground text-xs">{notification.time}</p>
    </div>
  </div>
);
