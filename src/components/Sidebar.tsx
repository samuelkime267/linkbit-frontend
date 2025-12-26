import { hideSidebarPaths, navLinks } from "@/data/sidebar.data";
import { cn } from "@/lib/utils";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import Button from "./Button";
import { LogOutIcon } from "lucide-react";
import api from "@/lib/api";
import { toast } from "sonner";
import { useAuth } from "@/stores";

export default function Sidebar() {
  const { pathname } = useLocation();
  const hideSide = hideSidebarPaths.includes(pathname);
  const navigate = useNavigate();
  const { clearUser } = useAuth();
  if (hideSide) return null;

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      clearUser();
      navigate("/login");
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-w-48 w-48 h-screen bg-gray-100 p-4 flex flex-col gap-4 sticky top-0 left-0">
      <div>
        <h2 className="text-xl font-bold mb-6">Random Todo</h2>
      </div>
      <div className="w-full space-y-1">
        {navLinks.map(({ name, path, Icon }, i) => (
          <NavLink
            to={path}
            key={i}
            className={cn(
              "text-sm flex items-center gap-2 duration-300 transition-colors group hover:bg-sky-950 py-2 px-2.5 rounded-sm",
              {
                "bg-sky-950": pathname === path,
              }
            )}
          >
            <Icon
              className={cn(
                "size-4 text-white group-hover:text-white duration-300 transition-colors",
                {
                  "text-black": pathname !== path,
                }
              )}
            />
            <p
              className={cn(
                "text-white group-hover:text-white duration-300 transition-colors",
                {
                  "text-black": pathname !== path,
                }
              )}
            >
              {name}
            </p>
          </NavLink>
        ))}
      </div>

      <div className="mt-auto">
        <Button
          onClick={handleLogout}
          className="bg-neutral-400 hover:bg-neutral-500 text-black"
        >
          <LogOutIcon className="size-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}
//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MzdlYWE3MWZlNTMxYzY3Y2E1MTgxMiIsInR5cGUiOiJyZWZyZXNoIiwiaWF0IjoxNzY2NDE0MDkwLCJleHAiOjE3NjkwMDYwOTB9.dMMGu5cw1aAXMMbVg8CNCFMxmroYdQ2WMRzxXArZUxc
