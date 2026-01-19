"use client";

import { cn } from "@/lib/utils";
import {
  IconTools,
  IconFolder,
  IconChartBar,
  IconSettings,
  IconChevronsLeft,
  IconChevronsRight,
  IconLayoutDashboard,
} from "@tabler/icons-react";

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: IconLayoutDashboard },
  { id: "library", label: "Biblioteca de Reportes", icon: IconFolder },
  { id: "builder", label: "Constructor de Reportes", icon: IconTools },
  { id: "analytics", label: "Análisis", icon: IconChartBar },
  { id: "settings", label: "Configuración", icon: IconSettings },
];

export function Sidebar({
  activeSection,
  onSectionChange,
  collapsed,
  onToggleCollapse,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center  bg-primary">
              <span className="text-sm font-bold text-primary-foreground">
                IS
              </span>
            </div>
            <span className="text-sm font-semibold text-sidebar-foreground">
              Dashboard de Reportes
            </span>
          </div>
        )}
        {collapsed && (
          <div className="mx-auto flex h-8 w-8 items-center justify-center  bg-primary">
            <span className="text-xs font-bold text-primary-foreground">
              SGS
            </span>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              type="button"
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={cn(
                "flex w-full items-center gap-3  px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-sidebar-accent text-primary"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
              )}
            >
              <Icon
                size={20}
                className={cn(
                  "shrink-0 transition-colors",
                  isActive ? "text-primary" : "text-sidebar-foreground/60",
                )}
              />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <button
          type="button"
          onClick={onToggleCollapse}
          className="flex w-full items-center justify-center gap-2  px-3 py-2 text-sm text-sidebar-foreground/60 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
        >
          {collapsed ? (
            <IconChevronsRight size={16} />
          ) : (
            <IconChevronsLeft size={16} />
          )}
          {!collapsed && <span>Colapsar</span>}
        </button>
      </div>
    </aside>
  );
}
