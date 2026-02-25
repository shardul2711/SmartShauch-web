// components/AdminNav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  IconLayoutDashboard, 
  IconBell, 
  IconMessage, 
  IconUser,
  IconAlertCircle,
  IconUsers,
  IconBook,
  IconClipboardList
} from "@tabler/icons-react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: IconLayoutDashboard },
  { href: "/admin/alerts", label: "Alerts", icon: IconBell },
  { href: "/admin/feedback", label: "Feedback", icon: IconMessage },
  { href: "/admin/profile", label: "Profile", icon: IconUser },
  { href: "/admin/all-users", label: "Users", icon: IconUsers },
  { href: "/admin/LostAndFoundManagement", label: "Lost & Found", icon: IconClipboardList },
  { href: "/admin/clubs-management", label: "Clubs", icon: IconBook },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;
        
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800"
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}