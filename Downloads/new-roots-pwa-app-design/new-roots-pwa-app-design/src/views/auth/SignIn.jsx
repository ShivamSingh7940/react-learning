import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "components/fields/InputField";
import Checkbox from "components/checkbox";
import Card from "components/card";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Mock signIn function
  const signIn = async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === "test@example.com" && password === "password123") {
          resolve({ token: "mock-token-123" }); // Mock token
        } else {
          reject(new Error("Invalid email or password"));
        }
      }, 1000); // Simulating network delay
    });
  };

  const handleSignIn = async () => {
    if (!email || !password) {
      alert("Email and Password are required!");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      alert("Enter a valid email address!");
      return;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters long!");
      return;
    }

    try {
      setLoading(true);
      const data = await signIn(email, password);

      if (data?.token) {
        localStorage.setItem("token", data.token); // Save token
        navigate("/admin/dashboard"); // Redirect to dashboard
      } else {
        alert("Sign-in failed. Please try again.");
      }
    } catch (error) {
      alert(error?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-auto w-full items-center justify-center px-4 space-x-4">
      <Card extra="w-full max-w-md p-8 bg-white dark:bg-navy-900 rounded-lg shadow-md">
        <h4 className="mb-4 text-3xl font-bold text-navy-700 dark:text-white text-center">
          Sign In
        </h4>
        <p className="mb-6 text-center text-gray-600 dark:text-gray-300">
          Enter your details to sign in!
        </p>

        {/* Email */}
        <InputField
          variant="auth"
          extra="mb-4"
          label="Email*"
          placeholder="mail@simmmple.com"
          id="email"
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <InputField
          variant="auth"
          extra="mb-4"
          label="Password*"
          placeholder="Min. 8 characters"
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Checkbox */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center">
            <Checkbox />
            <p className="ml-2 text-sm font-medium text-navy-700 dark:text-white">
              Remember Me
            </p>
          </div>
          <button
            className="text-sm font-medium text-brand-500 hover:text-brand-600 dark:text-white"
            onClick={() => navigate("/forgotpassword")}
          >
            Forgot Password?
          </button>
        </div>

        {/* Sign In Button */}
        <button
          className="w-full rounded-lg bg-brand-500 py-3 text-base font-medium text-white transition duration-200 hover:bg-brand-600 active:bg-brand-700 dark:bg-brand-400 dark:text-white dark:hover:bg-brand-300 dark:active:bg-brand-200"
          onClick={handleSignIn}
          disabled={loading}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </Card>
    </div>
  );
}
