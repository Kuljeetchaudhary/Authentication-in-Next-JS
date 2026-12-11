"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

function SignIn() {
  const router = useRouter()
  const [user, setuser] = useState({
    email: "",
    password: "",
  });

  const signinUser = async () => {
    try {
      console.log("SIGNIN BUTTON CLICKED");

      const response = await axios.post("/api/user/signin", {
        email: user.email,
        password: user.password,
      });

      if (response.data.success) {
        router.push("/profile")
      }
  
      toast.success("USER LOGEDIN SUCEESSFULLY")
    } catch (error) {
      console.error("SIGNIN ERROR:", error);
      toast.error("Something went wrong whule singing the user")
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-md bg-amber-50  rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
          SIGNIN PAGE
        </h1>

        <div className="space-y-5">
          {/* Email */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="text-sm font-semibold text-gray-700"
            >
              EMAIL
            </label>

            <input
              type="email"
              placeholder="Enter your email address"
              id="email"
              value={user.email}
              onChange={(e) => setuser({ ...user, email: e.target.value })}
              required
              name="email"
              className="text-black w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="password"
              className="text-sm font-semibold text-gray-700"
            >
              PASSWORD
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              id="password"
              value={user.password}
              onChange={(e) => setuser({ ...user, password: e.target.value })}
              required
              name="password"
              className="text-black w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            onClick={signinUser}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
          >
            Login
          </button>
        </div>
        <a href="/frontend/signup" className="text-blue-600  text-center">
          Don`&apos;t have account
        </a>
      </div>
    </div>
  );
}

export default SignIn;
