"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/auth-provider";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const supabase = createClient();
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      // Fetch user data if needed
      setUserData(user);
    }
  }, [user]);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) {
      router.push('/');
      router.refresh();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center">
        <div className="text-cyan-400 text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="relative min-h-screen bg-[#1a1a1a] overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      ></div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent mb-2">
              Dashboard
            </h1>
            <p className="text-gray-400">Welcome back, {user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 hover:bg-red-500/20 transition-all duration-300"
          >
            Logout
          </button>
        </div>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* User Info Card */}
          <div className="backdrop-blur-xl bg-white/5 border border-cyan-500/20 rounded-2xl p-6 hover:bg-white/10 hover:border-cyan-500/40 transition-all duration-300">
            <h2 className="text-xl font-semibold text-cyan-400 mb-4">User Information</h2>
            <div className="space-y-2 text-gray-300">
              <p><span className="text-gray-400">Email:</span> {user.email}</p>
              <p><span className="text-gray-400">User ID:</span> {user.id.slice(0, 8)}...</p>
              <p><span className="text-gray-400">Created:</span> {new Date(user.created_at).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="backdrop-blur-xl bg-white/5 border border-violet-500/20 rounded-2xl p-6 hover:bg-white/10 hover:border-violet-500/40 transition-all duration-300">
            <h2 className="text-xl font-semibold text-violet-400 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-lg text-cyan-400 hover:bg-cyan-500/20 transition-all duration-300">
                Start Interview Practice
              </button>
              <button className="w-full px-4 py-2 bg-violet-500/10 border border-violet-500/20 rounded-lg text-violet-400 hover:bg-violet-500/20 transition-all duration-300">
                View Past Sessions
              </button>
              <button className="w-full px-4 py-2 bg-white/5 border border-gray-500/20 rounded-lg text-gray-300 hover:bg-white/10 transition-all duration-300">
                Update Profile
              </button>
            </div>
          </div>

          {/* Stats Card */}
          <div className="backdrop-blur-xl bg-white/5 border border-cyan-500/20 rounded-2xl p-6 hover:bg-white/10 hover:border-cyan-500/40 transition-all duration-300">
            <h2 className="text-xl font-semibold text-cyan-400 mb-4">Statistics</h2>
            <div className="space-y-4">
              <div>
                <p className="text-gray-400 text-sm mb-1">Interviews Completed</p>
                <p className="text-3xl font-bold text-cyan-400">0</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Average Score</p>
                <p className="text-3xl font-bold text-violet-400">-</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

