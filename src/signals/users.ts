import { signal } from "@preact/signals-react";
import Nick from "@/assets/Nick.png";

export interface IUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export const users = signal<IUser[]>([
  {
    id: `usr-${1}`,
    name: "Nick (CCO)",
    email: "nick@govstar.us",
    avatar: Nick,
  },
]);

export const currentUser = signal<IUser>(users.value[0]);
