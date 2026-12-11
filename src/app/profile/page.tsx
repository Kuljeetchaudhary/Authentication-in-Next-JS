"use client";

import axios from "axios";
import Link from "next/link";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

const Profilepage = () => {
  const route = useRouter();

  const logoutUser = async () => {
    try {
      await axios.get("/api/user/logout");
      toast.success("User logout successfully");
      route.push("/frontend/signin");

      toast.success("Welcome ")
    } catch (err) {
      console.log(err);
      toast.error("SOME ERROR OCCURED WHILE LOGOUT THE USER");
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-10 text-center">
        <div className="mb-6">
          <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 flex items-center justify-center text-3xl">
            👤
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Visit Your Profile
        </h1>

        <p className="text-gray-500 mb-8">Welcome to your profile page.</p>

        <button
          className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
          type="submit"
          onClick={logoutUser}
        >
          LOGOUT
        </button>

        <button
          className="mt-8 w-full bg-green-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
          type="submit"
          onClick={()=>route.push("/profile/id")}
        >
          SHOW PROFILE
        </button>
      </div>
    </div>
  );
};
export default Profilepage;
