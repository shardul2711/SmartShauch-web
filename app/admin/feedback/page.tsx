// app/admin/feedback/page.tsx
"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import { motion, AnimatePresence } from "framer-motion";
import { 
  IconStar, 
  IconMessage, 
  IconUser, 
  IconCalendar,
  IconBuildingCommunity,
  IconFilter,
  IconSearch,
  IconX,
  IconChevronDown,
  IconChevronUp,
  IconRefresh,
  IconMail,
  IconPhone,
  IconId,
  IconAlertCircle
} from "@tabler/icons-react";
import { format } from "date-fns";
import { toast } from "sonner";

interface Feedback {
  id: number;
  toilet_id: number;
  user_id: string;
  rating: number | null;
  cleanliness: number | null;
  comment: string | null;
  created_at: string;
  user_name?: string;
  user_email?: string;
  user_phone?: string;
  user_role?: string;
  toilet_name?: string;
}

interface Toilet {
  id: number;
  name: string;
}

export default function FeedbackPage() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [filteredFeedbacks, setFilteredFeedbacks] = useState<Feedback[]>([]);
  const [toilets, setToilets] = useState<Toilet[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedToilet, setSelectedToilet] = useState<number | "all">("all");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "rating">("newest");
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Check authentication first
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) throw error;
      
      if (!session) {
        setError("Not authenticated. Please log in.");
        setLoading(false);
      }
    } catch (err: any) {
      console.error("Auth check error:", err);
      setError("Authentication failed");
      setLoading(false);
    }
  };

  // Fetch toilets for filter
  useEffect(() => {
    if (!error) {
      fetchToilets();
    }
  }, [error]);

  // Fetch feedbacks
  useEffect(() => {
    if (!error) {
      fetchFeedbacks();
    }
  }, [error]);

  // Apply filters and sorting
  useEffect(() => {
    applyFiltersAndSort();
  }, [feedbacks, searchTerm, selectedToilet, sortBy]);

  const fetchToilets = async () => {
    try {
      console.log("Fetching toilets...");
      
      const { data, error } = await supabase
        .from("toilets")
        .select("id, name")  // Removed location
        .order("name");

      if (error) {
        console.error("Toilets fetch error details:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        });
        throw error;
      }

      console.log("Toilets fetched:", data);
      setToilets(data || []);
    } catch (error: any) {
      console.error("Error fetching toilets:", error);
      setError(`Failed to load toilets: ${error.message || 'Unknown error'}`);
      toast.error("Failed to load toilets");
    }
  };

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log("Fetching feedbacks...");

      // First fetch all feedbacks
      const { data: feedbackData, error: feedbackError } = await supabase
        .from("feedback")
        .select(`
          id,
          toilet_id,
          user_id,
          rating,
          cleanliness,
          comment,
          created_at
        `)
        .order("created_at", { ascending: false });

      if (feedbackError) {
        console.error("Feedback fetch error details:", {
          message: feedbackError.message,
          details: feedbackError.details,
          hint: feedbackError.hint,
          code: feedbackError.code
        });
        throw feedbackError;
      }

      console.log("Feedbacks fetched:", feedbackData);

      if (!feedbackData || feedbackData.length === 0) {
        console.log("No feedbacks found");
        setFeedbacks([]);
        setFilteredFeedbacks([]);
        setLoading(false);
        return;
      }

      // Get unique user IDs and toilet IDs
      const userIds = [...new Set(feedbackData.map(f => f.user_id))];
      const toiletIds = [...new Set(feedbackData.map(f => f.toilet_id))];

      console.log("Fetching users for IDs:", userIds);
      console.log("Fetching toilets for IDs:", toiletIds);

      // Fetch users data
      const { data: usersData, error: usersError } = await supabase
        .from("users")
        .select("id, name, email, phone, role")
        .in("id", userIds);

      if (usersError) {
        console.error("Users fetch error:", usersError);
        throw usersError;
      }

      console.log("Users fetched:", usersData);

      // Fetch toilets data - removed location
      const { data: toiletsData, error: toiletsError } = await supabase
        .from("toilets")
        .select("id, name")
        .in("id", toiletIds);

      if (toiletsError) {
        console.error("Toilets fetch error:", toiletsError);
        throw toiletsError;
      }

      console.log("Toilets fetched:", toiletsData);

      // Create maps for quick lookup
      const userMap = new Map(
        usersData?.map(user => [user.id, user]) || []
      );
      
      const toiletMap = new Map(
        toiletsData?.map(toilet => [toilet.id, toilet]) || []
      );

      // Combine all data
      const combinedFeedbacks = feedbackData.map(feedback => {
        const user = userMap.get(feedback.user_id);
        const toilet = toiletMap.get(feedback.toilet_id);
        
        return {
          ...feedback,
          user_name: user?.name || 'Unknown User',
          user_email: user?.email || '',
          user_phone: user?.phone || '',
          user_role: user?.role || 'user',
          toilet_name: toilet?.name || 'Unknown Toilet'
        };
      });

      console.log("Combined feedbacks:", combinedFeedbacks);
      setFeedbacks(combinedFeedbacks);
      setFilteredFeedbacks(combinedFeedbacks);

    } catch (error: any) {
      console.error("Error fetching feedbacks:", error);
      setError(`Failed to load feedbacks: ${error.message || 'Unknown error'}`);
      toast.error(error.message || "Failed to load feedbacks");
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    setError(null);
    await Promise.all([fetchToilets(), fetchFeedbacks()]);
    setRefreshing(false);
    toast.success("Feedbacks refreshed");
  };

  const applyFiltersAndSort = useCallback(() => {
    let filtered = [...feedbacks];

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(f => 
        f.user_name?.toLowerCase().includes(term) ||
        f.user_email?.toLowerCase().includes(term) ||
        f.comment?.toLowerCase().includes(term) ||
        f.toilet_name?.toLowerCase().includes(term)
      );
    }

    // Apply toilet filter
    if (selectedToilet !== "all") {
      filtered = filtered.filter(f => f.toilet_id === selectedToilet);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case "oldest":
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        case "rating":
          return (b.rating || 0) - (a.rating || 0);
        default:
          return 0;
      }
    });

    setFilteredFeedbacks(filtered);
    setCurrentPage(1);
  }, [feedbacks, searchTerm, selectedToilet, sortBy]);

  // Get current page items
  const currentItems = useMemo(() => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    return filteredFeedbacks.slice(indexOfFirstItem, indexOfLastItem);
  }, [filteredFeedbacks, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredFeedbacks.length / itemsPerPage);

  // Calculate stats
  const stats = useMemo(() => {
    const total = feedbacks.length;
    const ratings = feedbacks.filter(f => f.rating !== null).map(f => f.rating as number);
    const cleanliness = feedbacks.filter(f => f.cleanliness !== null).map(f => f.cleanliness as number);
    
    const avgRating = ratings.length > 0 
      ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)
      : "0.0";
    
    const avgCleanliness = cleanliness.length > 0 
      ? (cleanliness.reduce((a, b) => a + b, 0) / cleanliness.length).toFixed(1)
      : "0.0";

    return { total, avgRating, avgCleanliness };
  }, [feedbacks]);

  const renderStars = (rating: number | null) => {
    if (!rating) return null;
    
    return [...Array(5)].map((_, index) => (
      <IconStar
        key={index}
        className={`w-4 h-4 ${
          index < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
        }`}
      />
    ));
  };

  const getRatingColor = (rating: number | null) => {
    if (!rating) return "bg-gray-100 text-gray-600";
    if (rating >= 4) return "bg-green-100 text-green-700";
    if (rating >= 3) return "bg-yellow-100 text-yellow-700";
    return "bg-red-100 text-red-700";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          </div>
          <p className="text-gray-600 text-lg">Loading feedbacks...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
            <IconAlertCircle className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={handleRefresh}
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <IconRefresh className="w-5 h-5 mr-2" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Feedback Management</h1>
            <p className="mt-2 text-sm text-gray-600">
              View and manage all user feedback across toilets
            </p>
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            <IconRefresh className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Feedbacks</p>
                <p className="text-2xl font-semibold text-gray-900 mt-2">{stats.total}</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <IconMessage className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Rating</p>
                <p className="text-2xl font-semibold text-gray-900 mt-2">{stats.avgRating}</p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <IconStar className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Cleanliness Avg</p>
                <p className="text-2xl font-semibold text-gray-900 mt-2">{stats.avgCleanliness}</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <IconStar className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Toilets</p>
                <p className="text-2xl font-semibold text-gray-900 mt-2">{toilets.length}</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <IconBuildingCommunity className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <IconSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search users, toilets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  <IconX className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>

            {/* Toilet filter */}
            <select
              value={selectedToilet}
              onChange={(e) => setSelectedToilet(e.target.value === "all" ? "all" : Number(e.target.value))}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Toilets</option>
              {toilets.map(toilet => (
                <option key={toilet.id} value={toilet.id}>
                  {toilet.name}
                </option>
              ))}
            </select>

            {/* Sort by */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="rating">Highest Rating</option>
            </select>

            {/* Results count */}
            <div className="flex items-center px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
              <span className="text-sm text-gray-600">
                Showing <span className="font-semibold">{currentItems.length}</span> of{' '}
                <span className="font-semibold">{filteredFeedbacks.length}</span> results
              </span>
            </div>
          </div>
        </div>

        {/* Feedback List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {currentItems.length === 0 ? (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                <IconMessage className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500 text-lg">No feedbacks found</p>
              <p className="text-gray-400 text-sm mt-1">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {currentItems.map((feedback) => (
                <motion.div
                  key={feedback.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  {/* Compact View */}
                  <div className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        {/* Header with Toilet and User Info */}
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <div className="flex items-center space-x-2 bg-blue-50 px-3 py-1 rounded-full">
                            <IconId className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-medium text-blue-700">
                              Toilet #{feedback.toilet_id}
                            </span>
                          </div>
                          
                          {feedback.toilet_name && (
                            <div className="flex items-center space-x-1 text-sm text-gray-600">
                              <IconBuildingCommunity className="w-4 h-4" />
                              <span>{feedback.toilet_name}</span>
                            </div>
                          )}
                        </div>

                        {/* User Info */}
                        {feedback.user_name && (
                          <div className="flex items-center space-x-4 mb-3">
                            <div className="flex items-center space-x-2">
                              <div className="bg-gray-100 rounded-full p-2">
                                <IconUser className="w-4 h-4 text-gray-600" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-900">
                                  {feedback.user_name}
                                </p>
                                <div className="flex items-center space-x-3 text-xs text-gray-500">
                                  {feedback.user_email && (
                                    <span className="flex items-center">
                                      <IconMail className="w-3 h-3 mr-1" />
                                      {feedback.user_email}
                                    </span>
                                  )}
                                  {feedback.user_phone && (
                                    <span className="flex items-center">
                                      <IconPhone className="w-3 h-3 mr-1" />
                                      {feedback.user_phone}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                            {feedback.user_role && (
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                feedback.user_role === 'admin' 
                                  ? 'bg-purple-100 text-purple-700' 
                                  : 'bg-gray-100 text-gray-700'
                              }`}>
                                {feedback.user_role}
                              </span>
                            )}
                          </div>
                        )}

                        {/* Ratings */}
                        <div className="flex flex-wrap items-center gap-4 mb-3">
                          {feedback.rating && (
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-600">Rating:</span>
                              <div className="flex">{renderStars(feedback.rating)}</div>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${getRatingColor(feedback.rating)}`}>
                                {feedback.rating}/5
                              </span>
                            </div>
                          )}
                          
                          {feedback.cleanliness && (
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-600">Cleanliness:</span>
                              <div className="flex">{renderStars(feedback.cleanliness)}</div>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${getRatingColor(feedback.cleanliness)}`}>
                                {feedback.cleanliness}/5
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Comment */}
                        {feedback.comment && (
                          <div className="bg-gray-50 rounded-lg p-4 mb-3">
                            <p className="text-gray-700 text-sm italic">"{feedback.comment}"</p>
                          </div>
                        )}

                        {/* Timestamp */}
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <IconCalendar className="w-3 h-3" />
                          <time dateTime={feedback.created_at}>
                            {format(new Date(feedback.created_at), "MMMM d, yyyy 'at' h:mm a")}
                          </time>
                        </div>
                      </div>

                      {/* Expand/Collapse Button */}
                      <button
                        onClick={() => setExpandedId(expandedId === feedback.id ? null : feedback.id)}
                        className="flex-shrink-0 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        {expandedId === feedback.id ? (
                          <IconChevronUp className="w-5 h-5 text-gray-500" />
                        ) : (
                          <IconChevronDown className="w-5 h-5 text-gray-500" />
                        )}
                      </button>
                    </div>

                    {/* Expanded Details */}
                    <AnimatePresence>
                      {expandedId === feedback.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-xs text-gray-500 mb-1">Feedback ID</p>
                                <p className="text-sm font-medium text-gray-900">{feedback.id}</p>
                              </div>
                              <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-xs text-gray-500 mb-1">User ID</p>
                                <p className="text-sm font-mono text-gray-900 truncate">{feedback.user_id}</p>
                              </div>
                              <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-xs text-gray-500 mb-1">Toilet ID</p>
                                <p className="text-sm font-medium text-gray-900">{feedback.toilet_id}</p>
                              </div>
                              <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-xs text-gray-500 mb-1">Toilet Name</p>
                                <p className="text-sm text-gray-900">{feedback.toilet_name}</p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="text-sm text-gray-700">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}