// app/admin/feedback/page.tsx
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { IconStar, IconMessage, IconUser, IconCalendar } from "@tabler/icons-react";
import { format } from "date-fns";

interface Feedback {
  id: string;
  user_id: string;
  rating: number;
  comment: string;
  created_at: string;
  user_name?: string;
}

export default function FeedbackPage() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [averageRating, setAverageRating] = useState(0);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      // Fetch feedbacks with user information
      const { data, error } = await supabase
        .from("feedback")
        .select(`
          *,
          users:user_id (
            name,
            email
          )
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;

      const formattedFeedbacks = data?.map((item: any) => ({
        id: item.id,
        user_id: item.user_id,
        rating: item.rating,
        comment: item.comment,
        created_at: item.created_at,
        user_name: item.users?.name || "Anonymous",
      })) || [];

      setFeedbacks(formattedFeedbacks);

      // Calculate average rating
      if (formattedFeedbacks.length > 0) {
        const avg = formattedFeedbacks.reduce((acc, curr) => acc + curr.rating, 0) / formattedFeedbacks.length;
        setAverageRating(Number(avg.toFixed(1)));
      }
    } catch (error) {
      console.error("Error fetching feedbacks:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <IconStar
        key={index}
        className={`w-5 h-5 ${
          index < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header with stats */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Feedback Management</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Feedbacks</p>
                <p className="text-2xl font-bold">{feedbacks.length}</p>
              </div>
              <IconMessage className="w-10 h-10 text-blue-500" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Average Rating</p>
                <p className="text-2xl font-bold">{averageRating} / 5</p>
              </div>
              <div className="flex">{renderStars(Math.round(averageRating))}</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">5-Star Ratings</p>
                <p className="text-2xl font-bold">
                  {feedbacks.filter(f => f.rating === 5).length}
                </p>
              </div>
              <IconStar className="w-10 h-10 text-yellow-500 fill-yellow-500" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Feedback list */}
      <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-semibold">All Feedback</h2>
        </div>
        
        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {feedbacks.length === 0 ? (
            <div className="px-6 py-12 text-center text-gray-500">
              No feedback yet
            </div>
          ) : (
            feedbacks.map((feedback, index) => (
              <motion.div
                key={feedback.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="bg-gray-200 dark:bg-gray-700 rounded-full p-2">
                      <IconUser className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">{feedback.user_name}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <IconCalendar className="w-4 h-4" />
                        <span>{format(new Date(feedback.created_at), "MMM dd, yyyy")}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex">{renderStars(feedback.rating)}</div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mt-2 ml-11">
                  {feedback.comment}
                </p>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}