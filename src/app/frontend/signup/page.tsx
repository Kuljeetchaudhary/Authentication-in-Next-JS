"use client";
import { useState } from "react";
import Link from "next/link"
import { useRouter } from "next/navigation"
import axios from "axios";
import toast from "react-hot-toast";


function SignUp() {
  const [user, setuser] = useState({
    username: "",
    email: "",
    password: "",
  });

  const singupUser = async () => {
      try {
        const response = await axios.post("/api/user/signup", {
          username: user.username,
          email: user.email,
          password: user.password
        });

       toast.success("User signUp successfully")        

      } catch(error) {
        console.log(error);
        toast.error("Something went wrong whike singingup the user")
      }
    
    };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-md bg-amber-50  rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
          SIGNUP PAGE
        </h1>

        <div className="space-y-5">
          {/* Username */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="username"
              className="text-sm font-semibold text-black"
            >
              USERNAME
            </label>

            <input
              type="text"
              placeholder="Enter your username"
              value={user.username}
              onChange={(e) => setuser({ ...user, username: e.target.value })}
              id="username"
              required
              name="username"
              className="w-full borderc bg-amber-50 rounded-lg px-4 py-3 outline-none  text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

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
              value={user.email}
              onChange={(e) => setuser({ ...user, email: e.target.value })}
              id="email"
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
              value={user.password}
              onChange={(e) => setuser({ ...user, password: e.target.value })}
              id="password"
              required
              name="password"
              className="text-black w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            onClick={singupUser}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
          >
            sign up
          </button>
        </div>
        <a href="/frontend/signin" className="text-blue-600  text-center">
          already have an account
        </a>
      </div>
    </div>
  );
}

export default SignUp;
