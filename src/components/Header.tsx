import { useAuth } from "@/stores";
import { NavLink, useLocation } from "react-router-dom";
import { hideHeaderPaths } from "@/data/header.data";

export default function Header() {
  const { name, email } = useAuth();
  const { pathname } = useLocation();
  const hideSide = hideHeaderPaths.includes(pathname);
  if (hideSide) return null;

  return (
    <header className="p-4 flex items-center justify-between gap-4 w-full">
      <div>
        {/* <Button className="w-fit">
          <Plus className="size-4" /> Create Todo
        </Button> */}
      </div>

      <NavLink to={"/user"} className="flex items-center justify-center gap-2 ">
        <div className="bg-sky-200 size-12 rounded-full flex items-center justify-center text-sky-900 text-lg font-medium">
          {(name || "").at(0)?.toUpperCase()}
        </div>
        <div>
          <p className="text-g font-medium">{name}</p>
          <p className="text-xs">{email}</p>
        </div>
      </NavLink>
    </header>
  );
}
