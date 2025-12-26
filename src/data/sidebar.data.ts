import { HomeIcon, ListTodoIcon, User } from "lucide-react";

export const navLinks = [
  {
    Icon: HomeIcon,
    name: "Dashboard",
    path: "/dashboard",
  },
  {
    Icon: ListTodoIcon,
    name: "Todos",
    path: "/todos",
  },
  {
    Icon: User,
    name: "User",
    path: "/user",
  },
];

export const hideSidebarPaths = ["/login", "/register"];
