
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  Network,
  Users,
  Package,
  Boxes,
  ClipboardList,
  BarChart3,
  Warehouse,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Offices", path: "/offices", icon: Building2 },
  { label: "Divisions", path: "/divisions", icon: Network },
  { label: "Users", path: "/users", icon: Users },
  { label: "Items", path: "/items", icon: Package },
  { label: "Stock Management", path: "/stock", icon: Boxes },
  { label: "Requisitions", path: "/requisitions", icon: ClipboardList },
  { label: "Reports", path: "/reports", icon: BarChart3 },
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-slate-300 flex flex-col shrink-0">
      <div className="h-20 px-6 flex items-center gap-3 border-b border-slate-700">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
          <Warehouse size={23} />
        </div>
        <div>
          <h1 className="text-white font-bold text-lg">Store Manager</h1>
          <p className="text-xs text-slate-400">Inventory System</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        <p className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Main Menu
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700 text-xs text-slate-500">
        Store Management System
        <p className="mt-1">Version 1.0</p>
      </div>
    </aside>
  );
}

export default Sidebar;
