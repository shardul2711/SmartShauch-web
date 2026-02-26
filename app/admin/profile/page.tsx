// app/admin/profile/page.tsx
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { 
  IconUser, 
  IconMail, 
  IconPhone, 
  IconMapPin, 
  IconCalendar, 
  IconEdit, 
  IconX, 
  IconShield, 
  IconDeviceLaptop, 
  IconClock, 
  IconCheck,
  IconBuilding,
  IconBrandLinkedin,
  IconBrandTwitter,
  IconBrandGithub,
  IconCamera,
  IconBriefcase,
  IconUsers
} from "@tabler/icons-react";
import { format } from "date-fns";
import { toast } from "sonner";
import Image from "next/image";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
  address?: string;
  profile_picture?: string;
  created_at: string;
  last_login?: string;
  department?: string;
  position?: string;
  bio?: string;
  social?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<Partial<UserProfile>>({});
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError) throw userError;
      
      if (!user) {
        console.log("No user found");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", user.id)
        .single();

      if (error) throw error;

      setProfile(data);
      setEditedProfile(data);
    } catch (error: any) {
      console.error("Error fetching profile:", error);
      toast.error("Failed to load profile");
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
          department: editedProfile.department,
          position: editedProfile.position,
          bio: editedProfile.bio,
          social: editedProfile.social,
          updated_at: new Date().toISOString(),
        })
        .eq("id", profile?.id);

      if (error) throw error;

      setProfile(editedProfile as UserProfile);
      setEditing(false);
      toast.success("Profile updated successfully");
    } catch (error: any) {
      console.error("Error updating profile:", error);
      toast.error("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditedProfile(profile || {});
    setEditing(false);
  };

  const validatePhone = (phone: string) => {
    return /^[0-9]{10}$/.test(phone);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          </div>
          <p className="text-gray-600 text-lg">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
          <IconUser className="w-20 h-20 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Profile Not Found</h2>
          <p className="text-gray-600">Unable to load profile information</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: IconUser },
    { id: 'professional', label: 'Professional', icon: IconBriefcase },
    { id: 'social', label: 'Social', icon: IconUsers },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
              <p className="text-gray-600 mt-1">Manage your personal information and preferences</p>
            </div>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 shadow-sm"
              >
                <IconEdit className="w-5 h-5 mr-2" />
                Edit Profile
              </button>
            )}
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden sticky top-6">
              {/* Profile Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 h-24"></div>
              
              {/* Profile Image */}
              <div className="relative px-6 pb-6">
                <div className="flex justify-center">
                  <div className="relative -mt-12">
                    <div className="w-24 h-24 rounded-xl bg-white p-1 shadow-lg">
                      <div className="w-full h-full rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                        <IconUser className="w-12 h-12 text-blue-600" />
                      </div>
                    </div>
                    {editing && (
                      <button className="absolute bottom-0 right-0 p-1.5 bg-white rounded-lg border border-gray-200 shadow-sm hover:bg-gray-50">
                        <IconCamera className="w-4 h-4 text-gray-600" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="text-center mt-4">
                  <h2 className="text-xl font-semibold text-gray-900">{profile.name}</h2>
                  <div className="flex items-center justify-center mt-2 space-x-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      <IconShield className="w-3 h-3 mr-1" />
                      {profile.role}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      <IconCheck className="w-3 h-3 mr-1" />
                      Active
                    </span>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="space-y-3">
                    <div className="flex items-center text-sm">
                      <IconMail className="w-4 h-4 text-gray-400 mr-3" />
                      <span className="text-gray-600">{profile.email}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <IconPhone className="w-4 h-4 text-gray-400 mr-3" />
                      <span className="text-gray-600">{profile.phone || "Not provided"}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <IconCalendar className="w-4 h-4 text-gray-400 mr-3" />
                      <span className="text-gray-600">
                        Joined {profile.created_at ? format(new Date(profile.created_at), "MMM yyyy") : "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Content Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              {/* Tabs */}
              <div className="border-b border-gray-200 px-6">
                <nav className="flex space-x-6">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 flex items-center ${
                        activeTab === tab.id
                          ? "border-blue-600 text-blue-600"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      <tab.icon className="w-4 h-4 mr-2" />
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {/* Personal Information Tab */}
                {activeTab === 'personal' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name
                        </label>
                        {editing ? (
                          <input
                            type="text"
                            value={editedProfile.name || ""}
                            onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          />
                        ) : (
                          <div className="px-4 py-2 bg-gray-50 rounded-lg text-gray-900">
                            {profile.name}
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address
                        </label>
                        <div className="px-4 py-2 bg-gray-50 rounded-lg text-gray-900">
                          {profile.email}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        {editing ? (
                          <div>
                            <input
                              type="tel"
                              value={editedProfile.phone || ""}
                              onChange={(e) => {
                                const phone = e.target.value.replace(/\D/g, '').slice(0, 10);
                                setEditedProfile({ ...editedProfile, phone });
                              }}
                              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 transition-colors ${
                                editedProfile.phone && !validatePhone(editedProfile.phone) 
                                  ? 'border-red-300 focus:border-red-500' 
                                  : 'border-gray-300 focus:border-blue-500'
                              }`}
                              placeholder="Enter 10 digit phone number"
                            />
                            {editedProfile.phone && !validatePhone(editedProfile.phone) && (
                              <p className="mt-1 text-xs text-red-600">Phone number must be 10 digits</p>
                            )}
                          </div>
                        ) : (
                          <div className="px-4 py-2 bg-gray-50 rounded-lg text-gray-900">
                            {profile.phone || "Not provided"}
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Address
                        </label>
                        {editing ? (
                          <input
                            type="text"
                            value={editedProfile.address || ""}
                            onChange={(e) => setEditedProfile({ ...editedProfile, address: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="Enter your address"
                          />
                        ) : (
                          <div className="px-4 py-2 bg-gray-50 rounded-lg text-gray-900">
                            {profile.address || "Not provided"}
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bio
                      </label>
                      {editing ? (
                        <textarea
                          value={editedProfile.bio || ""}
                          onChange={(e) => setEditedProfile({ ...editedProfile, bio: e.target.value })}
                          rows={4}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Tell us about yourself"
                        />
                      ) : (
                        <div className="px-4 py-2 bg-gray-50 rounded-lg text-gray-900">
                          {profile.bio || "No bio provided"}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Professional Information Tab */}
                {activeTab === 'professional' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Department
                        </label>
                        {editing ? (
                          <input
                            type="text"
                            value={editedProfile.department || ""}
                            onChange={(e) => setEditedProfile({ ...editedProfile, department: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="e.g., Engineering"
                          />
                        ) : (
                          <div className="px-4 py-2 bg-gray-50 rounded-lg text-gray-900">
                            {profile.department || "Not specified"}
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Position
                        </label>
                        {editing ? (
                          <input
                            type="text"
                            value={editedProfile.position || ""}
                            onChange={(e) => setEditedProfile({ ...editedProfile, position: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="e.g., Senior Developer"
                          />
                        ) : (
                          <div className="px-4 py-2 bg-gray-50 rounded-lg text-gray-900">
                            {profile.position || "Not specified"}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center">
                        <IconBuilding className="w-5 h-5 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-600">Member since: {format(new Date(profile.created_at), "MMMM dd, yyyy")}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Social Links Tab */}
                {activeTab === 'social' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          LinkedIn Profile
                        </label>
                        {editing ? (
                          <input
                            type="url"
                            value={editedProfile.social?.linkedin || ""}
                            onChange={(e) => setEditedProfile({
                              ...editedProfile,
                              social: { ...editedProfile.social, linkedin: e.target.value }
                            })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="https://linkedin.com/in/username"
                          />
                        ) : (
                          <div className="px-4 py-2 bg-gray-50 rounded-lg text-gray-900">
                            {profile.social?.linkedin || "Not provided"}
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Twitter Profile
                        </label>
                        {editing ? (
                          <input
                            type="url"
                            value={editedProfile.social?.twitter || ""}
                            onChange={(e) => setEditedProfile({
                              ...editedProfile,
                              social: { ...editedProfile.social, twitter: e.target.value }
                            })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="https://twitter.com/username"
                          />
                        ) : (
                          <div className="px-4 py-2 bg-gray-50 rounded-lg text-gray-900">
                            {profile.social?.twitter || "Not provided"}
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          GitHub Profile
                        </label>
                        {editing ? (
                          <input
                            type="url"
                            value={editedProfile.social?.github || ""}
                            onChange={(e) => setEditedProfile({
                              ...editedProfile,
                              social: { ...editedProfile.social, github: e.target.value }
                            })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="https://github.com/username"
                          />
                        ) : (
                          <div className="px-4 py-2 bg-gray-50 rounded-lg text-gray-900">
                            {profile.social?.github || "Not provided"}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Edit Mode Actions */}
              {editing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end space-x-3"
                >
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                  >
                    {saving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                        Saving...
                      </>
                    ) : (
                      'Save Changes'
                    )}
                  </button>
                </motion.div>
              )}
            </div>

            {/* Activity Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 bg-white rounded-xl border border-gray-200 shadow-sm p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <IconClock className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">Profile Updated</p>
                      <p className="text-xs text-gray-500">You updated your profile information</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">2 days ago</span>
                </div>
                
                <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <IconShield className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">Security Settings Changed</p>
                      <p className="text-xs text-gray-500">Two-factor authentication enabled</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">1 week ago</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}