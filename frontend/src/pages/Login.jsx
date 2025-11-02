// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import { loginUser } from "../api/api"; // We will add this to api.js in the next step

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // 1. Call the login API
      const { data } = await loginUser({ email, password });

      // 2. THIS IS THE MOST IMPORTANT PART
      // Save both the token AND the userId to local storage
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.userId); // We added this to the backend response

      // 3. Reset state and redirect to the dashboard
      setLoading(false);
      navigate("/"); // Redirect to your dashboard page

    } catch (err) {
      // 4. Handle login errors
      setLoading(false);
      const errorMsg = err.response?.data?.msg || "Login failed. Please check your credentials.";
      setError(errorMsg);
      console.error("Login error:", err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">
          Welcome Back!
        </h2>
        <p className="text-gray-500 text-center mb-6">
          Sign in to continue to your Fitfare account.
        </p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Field */}
          <div>
            <label className="text-gray-600 text-sm font-medium">Email</label>
            <div className="flex items-center border rounded-xl p-3 mt-1">
              <FaUser className="text-gray-400 mr-3" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full outline-none text-gray-700"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="text-gray-600 text-sm font-medium">Password</label>
            <div className="flex items-center border rounded-xl p-3 mt-1">
              <FaLock className="text-gray-400 mr-3" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full outline-none text-gray-700"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-all ${
              loading ? "bg-gray-400 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Signing In..." : "Sign In →"}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Don't have an account?{" "}
          <a href="/register" className="text-blue-600 font-medium">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;