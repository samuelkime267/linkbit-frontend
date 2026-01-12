import { HomeIcon, ListTodoIcon, User } from "lucide-react";

export const navLinks = [
  {
    Icon: HomeIcon,
    name: "Dashboard",
    path: "/dashboard",
  },
  {
    Icon: ListTodoIcon,
    name: "URLS",
    path: "/urls",
  },
  {
    Icon: User,
    name: "User",
    path: "/user",
  },
];

export const hideSidebarPaths = ["/login", "/register", "/"];
