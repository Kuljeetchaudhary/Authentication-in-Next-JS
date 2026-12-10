"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  _id: string;
  username: string;
  email: string;
}

export default function UserDetails() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const router = useRouter();

  const getMe = async () => {
    try {
      const response = await axios.get("/api/user/getme");
      setUser(response.data.user);
    } catch (err) {
      console.log("GET ME ERROR:", err);
      setError("Unable to fetch user details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-white">
        Loading your profile...
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-[#0b1120] flex flex-col items-center justify-center text-white gap-4">
        <h2 className="text-2xl font-bold">Profile not available</h2>
        <p className="text-gray-400">{error}</p>
        <button
          onClick={() => router.push("/profile")}
          className="bg-blue-600 px-6 py-3 rounded-xl"
        >
          Back to Profile
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0b1120] text-white px-5 py-12">
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-10 flex items-center justify-between">
        <div>
          <p className="text-blue-400 uppercase tracking-[3px] text-xs font-semibold">
            Personal Dashboard
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mt-2">My Details</h1>
        </div>

        <button
          onClick={() => router.push("/profile")}
          className="border border-gray-700 hover:bg-gray-800 px-5 py-3 rounded-xl transition"
        >
          ← Back
        </button>
      </div>

      {/* Profile Card */}
      <div className="max-w-5xl mx-auto bg-[#151f32] border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
        {/* Cover */}
        <div className="h-44 bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-700 relative">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,white,transparent_50%)]"></div>
        </div>

        {/* Profile Content */}
        <div className="px-7 md:px-12 pb-12">
          {/* Avatar */}
          <div className="-mt-16 relative mb-6">
            <div className="w-32 h-32 rounded-3xl bg-[#253550] border-4 border-[#151f32] flex items-center justify-center text-5xl shadow-xl">
              👤
            </div>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-bold">{user.username}</h2>
            <p className="text-gray-400 mt-2">
              Welcome to your personal profile
            </p>
            <span className="inline-flex mt-4 items-center gap-2 bg-green-500/10 text-green-400 border border-green-500/20 px-4 py-2 rounded-full text-sm">
              <span className="w-2 h-2 rounded-full bg-green-400"></span>
              Authenticated User
            </span>
          </div>

          {/* User Information */}
          <div className="border-t border-gray-700 pt-8">
            <h3 className="text-xl font-semibold mb-6">Account Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-[#0b1120] p-6 rounded-2xl border border-gray-800">
                <p className="text-gray-400 text-sm mb-3">Username</p>
                <h4 className="text-lg font-semibold break-all">
                  {user.username}
                </h4>
              </div>

              <div className="bg-[#0b1120] p-6 rounded-2xl border border-gray-800">
                <p className="text-gray-400 text-sm mb-3">Email Address</p>
                <h4 className="text-lg font-semibold break-all">
                  {user.email}
                </h4>
              </div>

              <div className="bg-[#0b1120] p-6 rounded-2xl border border-gray-800 md:col-span-2">
                <p className="text-gray-400 text-sm mb-3">User ID</p>
                <h4 className="text-sm md:text-base font-mono text-blue-300 break-all">
                  {user._id}
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-center text-gray-600 text-sm mt-8">
        Your account information is securely displayed.
      </p>
    </main>
  );
}
