"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  Clapperboard,
  Folder,
  Mic,
  Image as ImageIcon,
  Music,
  Layout,
  Settings,
  Crown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const NAV = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/dashboard/create", label: "Create", icon: Clapperboard },
  { href: "/dashboard/projects", label: "Projects", icon: Folder },
  { href: "/dashboard/voices", label: "Voices", icon: Mic },
  { href: "/dashboard/images", label: "AI Images", icon: ImageIcon },
  { href: "/dashboard/music", label: "Music", icon: Music },
  { href: "/dashboard/templates", label: "Templates", icon: Layout },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border bg-card/60 backdrop-blur-xl transition-all duration-300 md:flex",
        collapsed ? "w-[76px]" : "w-64"
      )}
    >
      <div className="flex h-16 items-center gap-2 px-5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] gradient-bg">
          <Clapperboard className="h-4 w-4" />
        </span>
        {!collapsed && (
          <span className="font-display text-sm font-semibold">
            Story<span className="gradient-text">Video</span>
          </span>
        )}
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2">
        {NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 rounded-[14px] px-3 py-2.5 text-sm font-medium transition-colors",
                active ? "text-white" : "text-muted hover:bg-white/5 hover:text-white"
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-[14px] gradient-bg"
                  transition={{ type: "spring", duration: 0.4 }}
                />
              )}
              <item.icon className="relative z-10 h-4.5 w-4.5 shrink-0" />
              {!collapsed && <span className="relative z-10">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <div className={cn("glass flex items-center gap-3 rounded-[16px] p-3", collapsed && "justify-center")}>
          <Crown className="h-4.5 w-4.5 shrink-0 text-secondary" />
          {!collapsed && (
            <div className="min-w-0">
              <div className="text-xs font-medium">Go Premium</div>
              <div className="truncate text-[11px] text-muted">Unlock 4K exports</div>
            </div>
          )}
        </div>
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="mt-2 flex w-full items-center justify-center rounded-[12px] py-2 text-muted transition-colors hover:bg-white/5 hover:text-white"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </aside>
  );
}
