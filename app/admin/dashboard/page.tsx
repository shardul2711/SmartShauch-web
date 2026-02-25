"use client";

import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import data from "./data.json";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAlerts: 0,
    totalLostFound: 0,
    totalClubs: 0,
  });

  // Fetch real data for stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [
          { count: usersCount },
          { count: alertsCount },
          { count: lostFoundCount },
          { count: clubsCount }
        ] = await Promise.all([
          supabase.from("users").select("*", { count: "exact", head: true }).neq("userType", "admin"),
          supabase.from("alerts").select("*", { count: "exact", head: true }),
          supabase.from("lostFound").select("*", { count: "exact", head: true }),
          supabase.from("clubs").select("*", { count: "exact", head: true })
        ]);

        setStats({
          totalUsers: usersCount || 0,
          totalAlerts: alertsCount || 0,
          totalLostFound: lostFoundCount || 0,
          totalClubs: clubsCount || 0,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-1 flex-col"
    >
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          {/* Pass real stats to SectionCards if it accepts props */}
          <SectionCards />
          
          <div className="px-4 lg:px-6">
            <ChartAreaInteractive />
          </div>
          
          {/* You can add quick action cards here */}
          <div className="px-4 lg:px-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <QuickActionCard 
              title="Total Users"
              value={stats.totalUsers}
              color="bg-blue-500"
            />
            <QuickActionCard 
              title="Active Alerts"
              value={stats.totalAlerts}
              color="bg-red-500"
            />
            <QuickActionCard 
              title="Lost & Found"
              value={stats.totalLostFound}
              color="bg-green-500"
            />
          </div>
          
          <DataTable data={data} />
        </div>
      </div>
    </motion.div>
  );
}

// Optional: Quick action card component
function QuickActionCard({ title, value, color }: { title: string; value: number; color: string }) {
  return (
    <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-gray-200 dark:border-neutral-800">
      <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">{title}</h3>
      <p className="text-3xl font-bold">{value}</p>
      <div className={`h-1 w-full ${color} rounded-full mt-4`}></div>
    </div>
  );
}