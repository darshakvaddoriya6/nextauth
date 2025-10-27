"use client";
import axios from "axios";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { LogOut, User, Info } from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState("nothing");
  const [loading, setLoading] = useState(false);

  const logout = async () => {
    try {
      setLoading(true);
      await axios.get("/api/users/logout");
      toast.success("Logout successful");
      router.push("/login");
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const getUserDetails = async () => {
    try {
      setLoading(true);
      const res = await axios.post("/api/users/me");
      setData(res.data.data._id);
      toast.success("User details fetched!");
    } catch (error: any) {
      console.log(error.message);
      toast.error("Failed to fetch user details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-center animate-fadeIn">
        <div className="flex items-center justify-center gap-2 mb-6">
          <User className="w-8 h-8 text-indigo-600" />
          <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
        </div>

        <p className="text-gray-600 mb-8">Manage your account details below.</p>

        <div className="bg-gray-100 border border-gray-300 rounded-lg p-4 mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-1">User ID:</h2>
          {data === "nothing" ? (
            <p className="text-gray-500">No user data yet.</p>
          ) : (
            <Link
              href={`/profile/${data}`}
              className="text-indigo-600 font-mono break-all hover:underline"
            >
              {data}
            </Link>
          )}
        </div>

        <div className="flex flex-col space-y-4">
          <button
            onClick={getUserDetails}
            disabled={loading}
            className={`flex items-center justify-center gap-2 w-full py-2 rounded-lg font-semibold text-white transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 active:scale-95"
            }`}
          >
            <Info className="w-5 h-5" />
            {loading ? "Loading..." : "Get User Details"}
          </button>

          <button
            onClick={logout}
            disabled={loading}
            className={`flex items-center justify-center gap-2 w-full py-2 rounded-lg font-semibold text-white transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-red-600 hover:bg-red-700 active:scale-95"
            }`}
          >
            <LogOut className="w-5 h-5" />
            {loading ? "Processing..." : "Logout"}
          </button>
        </div>
      </div>
    </div>
  );
}
 