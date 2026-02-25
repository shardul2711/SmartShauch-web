// components/section-cards.tsx (modified version)
import { IconUsers, IconBell, IconClipboardList, IconBook } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export function SectionCards() {
  const [stats, setStats] = useState({
    users: 0,
    alerts: 0,
    lostFound: 0,
    clubs: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const [
        { count: users },
        { count: alerts },
        { count: lostFound },
        { count: clubs }
      ] = await Promise.all([
        supabase.from("users").select("*", { count: "exact", head: true }),
        supabase.from("alerts").select("*", { count: "exact", head: true }),
        supabase.from("lostFound").select("*", { count: "exact", head: true }),
        supabase.from("clubs").select("*", { count: "exact", head: true })
      ]);

      setStats({
        users: users || 0,
        alerts: alerts || 0,
        lostFound: lostFound || 0,
        clubs: clubs || 0,
      });
    };

    fetchStats();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-4 lg:px-6">
      <Card
        title="Total Users"
        value={stats.users}
        icon={<IconUsers className="h-6 w-6" />}
        color="bg-blue-500"
      />
      <Card
        title="Active Alerts"
        value={stats.alerts}
        icon={<IconBell className="h-6 w-6" />}
        color="bg-red-500"
      />
      <Card
        title="Lost & Found"
        value={stats.lostFound}
        icon={<IconClipboardList className="h-6 w-6" />}
        color="bg-green-500"
      />
      <Card
        title="Total Clubs"
        value={stats.clubs}
        icon={<IconBook className="h-6 w-6" />}
        color="bg-purple-500"
      />
    </div>
  );
}

function Card({ title, value, icon, color }: { title: string; value: number; icon: React.ReactNode; color: string }) {
  return (
    <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-gray-200 dark:border-neutral-800">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm text-gray-600 dark:text-gray-400">{title}</h3>
        <div className={`p-2 rounded-lg ${color} bg-opacity-10`}>
          {icon}
        </div>
      </div>
      <p className="text-2xl font-bold">{value.toLocaleString()}</p>
      <div className={`h-1 w-full ${color} rounded-full mt-4 opacity-50`}></div>
    </div>
  );
}