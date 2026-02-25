// app/admin/alerts/page.tsx
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { IconAlertCircle, IconTrash, IconCheck, IconClock } from "@tabler/icons-react";
import { format } from "date-fns";

interface Alert {
  id: string;
  title: string;
  message: string;
  severity: "low" | "medium" | "high" | "critical";
  status: "active" | "resolved";
  created_at: string;
  created_by: string;
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "active" | "resolved">("all");
  
  // Commented out for testing - will be used for authentication later
  // const [isAdmin, setIsAdmin] = useState(false);
  // const [authLoading, setAuthLoading] = useState(true);
  // const router = useRouter();

  // Authentication check - COMMENTED OUT FOR TESTING
  /*
  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        
        if (!user) {
          router.push('/login');
          return;
        }

        const { data: userData } = await supabase
          .from("users")
          .select("usertype")
          .eq("userid", user.id)
          .single();

        if (userData?.usertype === "admin") {
          setIsAdmin(true);
        } else {
          router.push('/');
        }
      } catch (error) {
        console.error("Auth error:", error);
        router.push('/login');
      } finally {
        setAuthLoading(false);
      }
    };

    checkAdmin();
  }, [router]);
  */

  // Directly fetch alerts without auth check for testing
  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const { data, error } = await supabase
        .from("alerts")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setAlerts(data || []);
    } catch (error) {
      console.error("Error fetching alerts:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateAlertStatus = async (id: string, status: "active" | "resolved") => {
    try {
      const { error } = await supabase
        .from("alerts")
        .update({ status })
        .eq("id", id);

      if (error) throw error;
      fetchAlerts(); // Refresh the list
    } catch (error) {
      console.error("Error updating alert:", error);
    }
  };

  const deleteAlert = async (id: string) => {
    if (!confirm("Are you sure you want to delete this alert?")) return;

    try {
      const { error } = await supabase
        .from("alerts")
        .delete()
        .eq("id", id);

      if (error) throw error;
      fetchAlerts(); // Refresh the list
    } catch (error) {
      console.error("Error deleting alert:", error);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "high": return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200";
      case "medium": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      default: return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    if (filter === "all") return true;
    return alert.status === filter;
  });

  // Commented out auth loading check
  /*
  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }
  */

  // Commented out admin check
  /*
  if (!isAdmin) {
    return null;
  }
  */

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Alerts Management</h1>
        
        {/* Filter buttons */}
        <div className="flex space-x-2">
          {(["all", "active", "resolved"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg capitalize ${
                filter === f
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No alerts found
          </div>
        ) : (
          filteredAlerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border-l-4 ${
                alert.status === "active" ? "border-l-red-500" : "border-l-green-500"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <IconAlertCircle className={`w-6 h-6 ${
                      alert.status === "active" ? "text-red-500" : "text-green-500"
                    }`} />
                    <h3 className="text-xl font-semibold">{alert.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                      {alert.severity}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      alert.status === "active" 
                        ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                        : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                    }`}>
                      {alert.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-700 dark:text-gray-300 mb-3">
                    {alert.message}
                  </p>
                  
                  <div className="flex items-center text-sm text-gray-500 space-x-4">
                    <span className="flex items-center">
                      <IconClock className="w-4 h-4 mr-1" />
                      {format(new Date(alert.created_at), "MMM dd, yyyy HH:mm")}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  {alert.status === "active" ? (
                    <button
                      onClick={() => updateAlertStatus(alert.id, "resolved")}
                      className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                      title="Mark as resolved"
                    >
                      <IconCheck className="w-5 h-5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => updateAlertStatus(alert.id, "active")}
                      className="p-2 text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 rounded-lg transition-colors"
                      title="Reactivate"
                    >
                      <IconAlertCircle className="w-5 h-5" />
                    </button>
                  )}
                  <button
                    onClick={() => deleteAlert(alert.id)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <IconTrash className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}