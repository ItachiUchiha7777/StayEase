import React, { useState } from "react";
import { motion } from "motion/react";
import { UserType } from "../types";

interface LoginPageProps {
  onSuccess: (u: UserType) => void;
  onSwitch: () => void;
}

export function LoginPage({ onSuccess, onSwitch }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      console.log("API:", process.env.NEXT_PUBLIC_API_URL);
      const res = await fetch(`http://localhost:5000/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) onSuccess(data);
      else setError(data.error);
    } catch {
      setError("Failed to login");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const res = await fetch("/api/auth/google/url");
      const { url } = await res.json();
      const popup = window.open(url, "google_login", "width=500,height=600");
      const handleMessage = (event: MessageEvent) => {
        if (event.data?.type === "OAUTH_AUTH_SUCCESS") {
          window.removeEventListener("message", handleMessage);
          fetch("/api/auth/me")
            .then((r) => r.json())
            .then(onSuccess);
        }
      };
      window.addEventListener("message", handleMessage);
    } catch {
      setError("Failed to start Google login");
    }
  };

  return (
    <motion.div
      key="login"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-md mx-auto py-20"
    >
      <div className="bg-white p-10 rounded-[40px] border border-zinc-100 shadow-2xl space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-serif">Welcome Back</h2>
          <p className="text-zinc-500 text-sm">Login to manage your stay</p>
        </div>

        {error && (
          <div className="p-4 bg-red-50 text-red-500 text-sm rounded-2xl text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-4">
              Email Address
            </label>
            <input
              required
              type="email"
              className="w-full p-4 rounded-2xl border border-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-4">
              Password
            </label>
            <input
              required
              type="password"
              className="w-full p-4 rounded-2xl border border-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button disabled={loading} className="w-full btn-primary h-14">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-zinc-100"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-4 text-zinc-400 font-bold tracking-widest">
              Or continue with
            </span>
          </div>
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 p-4 rounded-2xl border border-zinc-100 hover:bg-zinc-50 transition-colors font-medium"
        >
          <img
            src="https://www.google.com/favicon.ico"
            alt="Google"
            className="w-5 h-5"
          />
          Google Account
        </button>

        <p className="text-center text-sm text-zinc-500">
          Don't have an account?{" "}
          <button
            onClick={onSwitch}
            className="text-zinc-900 font-bold underline underline-offset-4"
          >
            Register
          </button>
        </p>
      </div>
    </motion.div>
  );
}

interface RegisterPageProps {
  onSuccess: (u: UserType) => void;
  onSwitch: () => void;
}

export function RegisterPage({ onSuccess, onSwitch }: RegisterPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`http://localhost:5000/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // ✅ add this
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token); // ✅ add this too
        onSuccess(data);
      } else setError(data.error);
    } catch {
      setError("Failed to register");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      key="register"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-md mx-auto py-20"
    >
      <div className="bg-white p-10 rounded-[40px] border border-zinc-100 shadow-2xl space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-serif">Create Account</h2>
          <p className="text-zinc-500 text-sm">Join StayEase today</p>
        </div>

        {error && (
          <div className="p-4 bg-red-50 text-red-500 text-sm rounded-2xl text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-4">
              Full Name
            </label>
            <input
              required
              type="text"
              className="w-full p-4 rounded-2xl border border-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-4">
              Email Address
            </label>
            <input
              required
              type="email"
              className="w-full p-4 rounded-2xl border border-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 ml-4">
              Password
            </label>
            <input
              required
              type="password"
              className="w-full p-4 rounded-2xl border border-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button disabled={loading} className="w-full btn-primary h-14">
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-zinc-500">
          Already have an account?{" "}
          <button
            onClick={onSwitch}
            className="text-zinc-900 font-bold underline underline-offset-4"
          >
            Login
          </button>
        </p>
      </div>
    </motion.div>
  );
}
