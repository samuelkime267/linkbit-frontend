import {
  Homepage,
  Login,
  Register,
  NotFound,
  Dashboard,
  Todos,
  User,
} from "@/page";

export const pages = [
  { name: "Home", path: "/", Component: Homepage },
  { name: "Login", path: "/login", Component: Login },
  { name: "Register", path: "/register", Component: Register },
  { name: "NotFound", path: "*", Component: NotFound },
  { name: "Dashboard", path: "/dashboard", Component: Dashboard },
  { name: "Todos", path: "/todos", Component: Todos },
  { name: "User", path: "/user", Component: User },
];
