// components/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  IconLayoutDashboard,
  IconBell,
  IconUsers,
  IconClipboardList,
  IconBook,
  IconChecklist,
  IconSettings,
  IconMessage,
  IconUser,
  IconLogout,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { href: "/admin/dashboard", label: "Dashboard", icon: IconLayoutDashboard },
  { href: "/admin/Alerts", label: "Alerts", icon: IconBell },
  { href: "/admin/all-users", label: "All Users", icon: IconUsers },
  { href: "/admin/LostFound", label: "Lost & Found", icon: IconClipboardList },
  { href: "/admin/resource-management", label: "Resources", icon: IconBook },
  { href: "/admin/verify-clubs", label: "Verify Clubs", icon: IconChecklist },
  { href: "/admin/feedback", label: "Feedback", icon: IconMessage },
  { href: "/admin/profile", label: "Profile", icon: IconUser },
];

interface NavLinkProps {
  item: NavItem;
  isActive: boolean;
}

function NavLink({ item, isActive }: NavLinkProps) {
  const Icon = item.icon;
  
  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200",
        isActive 
          ? "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white" 
          : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
      )}
    >
      <Icon className={cn("w-5 h-5", isActive ? "text-neutral-900 dark:text-white" : "text-neutral-500 dark:text-neutral-500")} />
      <span className="font-medium text-sm">{item.label}</span>
    </Link>
  );
}

function UserProfile() {
  return (
    <div className="flex items-center space-x-3 px-2 py-3">
      <div className="w-8 h-8 bg-neutral-200 dark:bg-neutral-700 rounded-full flex items-center justify-center">
        <span className="text-neutral-700 dark:text-neutral-300 text-sm font-medium">A</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-neutral-900 dark:text-white truncate">
          Admin User
        </p>
        <p className="text-xs text-neutral-500 dark:text-neutral-500 truncate">
          administrator
        </p>
      </div>
      <button className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
        <IconLogout className="w-4 h-4 text-neutral-500 dark:text-neutral-500" />
      </button>
    </div>
  );
}

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 h-screen sticky top-0 flex flex-col">
      {/* Logo/Header */}
      <div className="p-6 border-b border-neutral-200 dark:border-neutral-800">
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">
          Admin Panel
        </h2>
        <p className="text-xs text-neutral-500 dark:text-neutral-500 mt-1">
          University Management
        </p>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              isActive={pathname === item.href}
            />
          ))}
        </div>
      </nav>

      {/* User Profile Section */}
      <div className="border-t border-neutral-200 dark:border-neutral-800 p-4">
        <UserProfile />
      </div>
    </aside>
  );
}