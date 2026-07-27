import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/img.png";

import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  ClipboardCheck,
  Users,
  Building2,
  User,
} from "lucide-react";

const roleLabels = {
  admin: "Administrateur",
  chef: "Chef de département",
  employee: "Employé",
};

// Kept consistent with the navbar's role badge colors
const roleStyles = {
  admin: "bg-amber-50 text-amber-700",
  chef: "bg-sky-50 text-sky-700",
  employee: "bg-slate-100 text-slate-600",
};

export default function Sidebar() {
  const { user } = useAuth();

  const menus = {
    employee: [
      {
        name: "Tableau de bord",
        path: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "Mes rapports",
        path: "/reports",
        icon: FileText,
      },
      {
        name: "Créer un rapport",
        path: "/reports/create",
        icon: PlusCircle,
      },
      {
        name: "Rapports assignés",
        path: "/employee/assigned-reports",
        icon: ClipboardCheck,
      },
      {
        name: "Mon profil",
        path: "/profile",
        icon: User,
      },
    ],

    chef: [
      {
        name: "Tableau de bord",
        path: "/chef/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "Mes rapports",
        path: "/reports",
        icon: FileText,
      },
      {
        name: "Créer un rapport",
        path: "/reports/create",
        icon: PlusCircle,
      },
      {
        name: "Assigner les rapports",
        path: "/chef/AssignedReports",
        icon: ClipboardCheck,
      },
      {
        name: "Mon profil",
        path: "/profile",
        icon: User,
      },
    ],

    admin: [
      {
        name: "Tableau de bord",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "Tous les rapports",
        path: "/admin/reports",
        icon: ClipboardCheck,
      },
      {
        name: "Utilisateurs",
        path: "/admin/users",
        icon: Users,
      },
      {
        name: "Départements",
        path: "/admin/departments",
        icon: Building2,
      },
      {
        name: "Mon profil",
        path: "/profile",
        icon: User,
      },
    ],
  };

  const links = menus[user?.role] || [];
  const roleStyle = roleStyles[user?.role] ?? roleStyles.employee;

  return (
<aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-slate-200 bg-slate-50 md:flex md:flex-col">    {/* Logo */}
<div className="flex items-center justify-center h-30 border-b border-gray-100 p-6">
        <img
          src={logo}
          alt="Logo"
          className="h-24 object-contain"
        />

      </div>

  

    {/* Navigation */}
    <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">

      {links.map((link) => {
        const Icon = link.icon;

        return (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 text-white shadow-lg"
                  : "text-slate-600 hover:bg-white hover:text-indigo-600 hover:shadow-sm"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={20}
                  className={
                    isActive
                      ? "text-white"
                      : "text-slate-400 group-hover:text-indigo-600"
                  }
                />

                <span className="flex-1">
                  {link.name}
                </span>
              </>
            )}
          </NavLink>
        );
      })}

    </nav>
        {/* Footer */}
    <div className="border-t border-slate-200 px-5 py-4">
        <div className="rounded-xl bg-slate-200 p-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Site Web
            </p>

            <a
                href="https://www.classquiz.tn"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-800 hover:underline break-all"
            >
                https://www.classquiz.tn
            </a>
        </div>
    </div>

    
  </aside>
);
}