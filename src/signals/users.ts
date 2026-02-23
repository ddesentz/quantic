import { signal } from "@preact/signals-react";
import Avatar from "@/assets/WalleyeLogoIcon.svg";

export const UserRoles = {
  Researcher: "Researcher",
  Manager: "Manager",
  Executive: "Executive",
} as const;

export type UserRole = (typeof UserRoles)[keyof typeof UserRoles];

export interface IUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  userRole: UserRole;
}

export const users = signal<IUser[]>([
  {
    id: `usr-${1}`,
    name: "Big Boss",
    email: "ceo@walleye.com",
    avatar: Avatar,
    userRole: UserRoles.Executive,
  },
  {
    id: `usr-${2}`,
    name: "Malcolm",
    email: "mm@walleye.com",
    avatar: Avatar,
    userRole: UserRoles.Manager,
  },
  {
    id: `usr-${3}`,
    name: "Grunt 1",
    email: "g1@walleye.com",
    avatar: Avatar,
    userRole: UserRoles.Researcher,
  },
  {
    id: `usr-${4}`,
    name: "Grunt 2",
    email: "g2@walleye.com",
    avatar: Avatar,
    userRole: UserRoles.Researcher,
  },
]);

export const currentUser = signal<IUser>(users.value[0]);
