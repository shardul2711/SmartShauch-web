// app/admin/profile/page.tsx
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { IconUser, IconMail, IconPhone, IconMapPin, IconCalendar, IconEdit, IconX } from "@tabler/icons-react";
import { format } from "date-fns";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  profile_picture?: string;
  created_at: string;
  last_login?: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<Partial<UserProfile>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) return;

      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("userid", user.id)
        .single();

      if (error) throw error;
      setProfile(data);
      setEditedProfile(data);
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from("users")
        .update({
          name: editedProfile.name,
          phone: editedProfile.phone,
          address: editedProfile.address,
        })
        .eq("userid", profile?.id);

      if (error) throw error;

      setProfile(editedProfile as UserProfile);
      setEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditedProfile(profile || {});
    setEditing(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-neutral-900 rounded-2xl shadow-xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="bg-white rounded-full p-4">
                <IconUser className="w-16 h-16 text-blue-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">{profile?.name || "Admin User"}</h1>
                <p className="text-blue-100 mt-1">Administrator</p>
              </div>
            </div>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <IconEdit className="w-5 h-5" />
                <span>Edit Profile</span>
              </button>
            )}
          </div>
        </div>

        {/* Profile content */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                  <IconMail className="w-5 h-5" />
                  <span className="flex-1">Email</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {profile?.email}
                  </span>
                </div>

                <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                  <IconPhone className="w-5 h-5" />
                  <span className="flex-1">Phone</span>
                  {editing ? (
                    <input
                      type="tel"
                      value={editedProfile.phone || ""}
                      onChange={(e) => setEditedProfile({ ...editedProfile, phone: e.target.value })}
                      className="px-3 py-1 border rounded-lg dark:bg-neutral-800 dark:border-neutral-700"
                      placeholder="Enter phone number"
                    />
                  ) : (
                    <span className="font-medium text-gray-900 dark:text-white">
                      {profile?.phone || "Not provided"}
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                  <IconMapPin className="w-5 h-5" />
                  <span className="flex-1">Address</span>
                  {editing ? (
                    <input
                      type="text"
                      value={editedProfile.address || ""}
                      onChange={(e) => setEditedProfile({ ...editedProfile, address: e.target.value })}
                      className="px-3 py-1 border rounded-lg dark:bg-neutral-800 dark:border-neutral-700"
                      placeholder="Enter address"
                    />
                  ) : (
                    <span className="font-medium text-gray-900 dark:text-white">
                      {profile?.address || "Not provided"}
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                  <IconCalendar className="w-5 h-5" />
                  <span className="flex-1">Member since</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {profile?.created_at ? format(new Date(profile.created_at), "MMMM dd, yyyy") : "N/A"}
                  </span>
                </div>
              </div>
            </div>

            {/* Account Statistics */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold mb-4">Account Statistics</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-neutral-800 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Last Login</p>
                  <p className="text-lg font-semibold">
                    {profile?.last_login ? format(new Date(profile.last_login), "MMM dd, yyyy") : "Today"}
                  </p>
                </div>
                
                <div className="bg-gray-50 dark:bg-neutral-800 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Account Status</p>
                  <p className="text-lg font-semibold text-green-600">Active</p>
                </div>
              </div>
            </div>
          </div>

          {/* Edit mode actions */}
          {editing && (
            <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200 dark:border-neutral-800">
              <button
                onClick={handleCancel}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 dark:hover:bg-neutral-800 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <IconX className="w-5 h-5" />
                <span>Cancel</span>
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center space-x-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <>
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}