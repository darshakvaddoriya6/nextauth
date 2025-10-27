"use client";

import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

export default function VerifyEmailPage() {
  const [token, setToken] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const verifyUserEmail = async () => {
    try {
      setLoading(true);
      await axios.post("/api/users/verifyemail", { token });
      setVerified(true);
    } catch (error: any) {
      setError(true);
      console.log(error?.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const urlToken = window.location.search.split("=")[1];
    setToken(urlToken || "");
  }, []);

  useEffect(() => {
    if (token.length > 0) {
      verifyUserEmail();
    } else {
      setLoading(false);
    }
  }, [token]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-md w-full text-center animate-fadeIn">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Verify Your Email</h1>

        {/* --- Token Display Section --- */}
        <div className="bg-gray-100 border border-gray-300 rounded-md p-3 mb-6">
          <p className="text-sm text-gray-700 break-all">
            <span className="font-semibold text-gray-800">Token:</span>{" "}
            {token ? (
              <span className="text-blue-600">{token}</span>
            ) : (
              <span className="text-red-500">No token found in URL</span>
            )}
          </p>
        </div>

        {/* --- Loading State --- */}
        {loading && (
          <div className="flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
            <p className="text-gray-600 text-lg font-medium">Verifying your email...</p>
          </div>
        )}

        {/* --- Success State --- */}
        {!loading && verified && (
          <div className="flex flex-col items-center justify-center space-y-4">
            <CheckCircle className="w-14 h-14 text-green-500" />
            <h2 className="text-2xl font-semibold text-gray-800">Email Verified!</h2>
            <p className="text-gray-600">
              Your email has been successfully verified. You can now log in to your account.
            </p>
            <Link
              href="/login"
              className="mt-4 inline-block px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Go to Login
            </Link>
          </div>
        )}

        {/* --- Error State --- */}
        {!loading && error && (
          <div className="flex flex-col items-center justify-center space-y-4">
            <XCircle className="w-14 h-14 text-red-500" />
            <h2 className="text-2xl font-semibold text-gray-800">Verification Failed</h2>
            <p className="text-gray-600">
              The verification link may be invalid or expired. Please request a new one.
            </p>
            <Link
              href="/resend-verification"
              className="mt-4 inline-block px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Resend Verification
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
