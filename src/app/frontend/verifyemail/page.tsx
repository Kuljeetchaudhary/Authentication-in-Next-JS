"use client";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function VerifyEmailPage() {
  const [token, setToken] = useState("");
  const [verified, setVerifies] = useState(false);
  const [error, setError] = useState(false);

  const verifyUserEmail = async () => {
    try {
      await axios.post("/api/user/verifyemail", { token });
      setVerifies(true);
    } catch (error: any) {
      setError(true);
      console.log(error.response.data);
    }
  };

  useEffect(() => {
    console.log(window.location.search);
    console.log(window.location);
    const urltoken = window.location.search.split("=")[1];
    console.log("token is",urltoken)
    setToken(urltoken || " ");
  }, []);

  useEffect(() => {
    if (token.length > 0) {
      verifyUserEmail();
    }
  }, [token]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Verify your email
      </h1>

      <h2 className="p-3 bg-amber-500 text-black rounded-lg shadow-md break-all">
        {token ? `${token}` : "no token"}
      </h2>

      {verified && (
        <div className="mt-5 text-center">
          <h2 className="text-2xl font-semibold text-green-600 mb-3">
            Email verifies
          </h2>
          <Link
            href="/frontend/signin"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
          >
            Login
          </Link>
        </div>
      )}

      {error && (
        <div className="mt-5">
          {!verified && !error && (
            <h2 className="p-2 bg-amber-500 text-black rounded-lg">
              {token ? `${token}` : "no token"}
            </h2>
          )}
        </div>
      )}
    </div>
  );
}
