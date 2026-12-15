import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  CalendarDays,
  ChartNoAxesCombined,
  Timer,
  Settings,
  Zap,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Projects", path: "/projects", icon: FolderKanban },
  { label: "Tasks", path: "/tasks", icon: ListTodo },
  { label: "Calendar", path: "/calendar", icon: CalendarDays },
  { label: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
  { label: "Focus Mode", path: "/focus", icon: Timer },
];

export default function Sidebar() {
  return (
    <aside className="flex h-full w-full flex-col rounded-xl bg-secondary p-5">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-foreground text-white">
          <Zap size={22} />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">
          nexus
        </h1>
      </div>

      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-muted">
        Workspace
      </p>

      <nav className="flex flex-col gap-2">
        {menuItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-white text-black"
                  : "text-black/70 hover:bg-white"
              }`
            }
          >
            <Icon size={19} strokeWidth={1.8} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-black pt-4">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm hover:bg-background"
        >
          <Settings size={19} />
          Settings
        </NavLink>

        <div className="mt-5 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-white font-semibold">
            U
          </div>
          <div>
            <p className="text-sm font-semibold">My Workspace</p>
            <p className="text-xs text-muted">Free Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}