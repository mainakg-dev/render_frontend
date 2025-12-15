"use client";
import { useState, useEffect } from "react";
import {
  Zap,
  Mail,
  Lock,
  Github,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  Cloud,
} from "lucide-react";

export default function RenderLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [animateIn, setAnimateIn] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setAnimateIn(true);
  }, []);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log("Login attempt:", { email, password });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden flex items-center justify-center p-4">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Floating Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <Cloud
          className="absolute top-20 left-20 w-8 h-8 text-blue-500/30 animate-bounce"
          style={{ animationDuration: "3s" }}
        />
        <Sparkles
          className="absolute top-40 right-32 w-6 h-6 text-purple-500/40 animate-pulse"
          style={{ animationDelay: "0.5s" }}
        />
        <Zap
          className="absolute bottom-32 left-1/3 w-7 h-7 text-pink-500/30 animate-bounce"
          style={{ animationDuration: "4s", animationDelay: "1s" }}
        />
        <Cloud
          className="absolute bottom-20 right-20 w-10 h-10 text-cyan-500/20 animate-bounce"
          style={{ animationDuration: "5s" }}
        />
      </div>

      {/* Main Container */}
      <div
        className={`relative w-full max-w-md transition-all duration-1000 ${
          animateIn ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        {/* Logo & Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div
              className={`w-16 h-16 bg-linear-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/50 transition-all duration-700 ${
                animateIn ? "rotate-0 scale-100" : "rotate-180 scale-0"
              }`}
            >
              <Zap className="w-9 h-9" />
            </div>
          </div>
          <h1
            className={`text-4xl font-bold mb-2 bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent transition-all duration-1000 delay-200 ${
              animateIn
                ? "translate-y-0 opacity-100"
                : "-translate-y-5 opacity-0"
            }`}
          >
            Welcome Back
          </h1>
          <p
            className={`text-slate-400 transition-all duration-1000 delay-300 ${
              animateIn
                ? "translate-y-0 opacity-100"
                : "-translate-y-5 opacity-0"
            }`}
          >
            Deploy your apps in seconds
          </p>
        </div>

        {/* Login Card */}
        <div
          className={`relative bg-linear-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl transition-all duration-1000 delay-400 ${
            animateIn ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <button className="group w-full px-6 py-3 bg-white text-slate-900 rounded-xl font-medium hover:shadow-lg hover:shadow-white/20 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 cursor-pointer">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button className="group w-full px-6 py-3 bg-slate-950 border border-white/10 rounded-xl font-medium hover:bg-slate-900 hover:border-white/20 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 cursor-pointer">
              <Github className="w-5 h-5" />
              Continue with GitHub
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Divider */}
          <div className="relative flex items-center my-6">
            <div className="flex-1 border-t border-white/10"></div>
            <span className="px-4 text-sm text-slate-400">
              Or continue with email
            </span>
            <div className="flex-1 border-t border-white/10"></div>
          </div>

          {/* Login Inputs */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-slate-300">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all backdrop-blur placeholder:text-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-slate-300">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all backdrop-blur placeholder:text-slate-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-white/10 bg-white/5 text-blue-500 focus:ring-blue-500/20"
                />
                <span className="text-slate-400 group-hover:text-slate-300 transition-colors">
                  Remember me
                </span>
              </label>
              <a
                href="#"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                Forgot password?
              </a>
            </div>

            <button
              onClick={handleSubmit}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="group w-full px-6 py-3 bg-linear-to-r from-blue-600 to-purple-600 rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 relative overflow-hidden cursor-pointer"
            >
              <div
                className={`absolute inset-0 bg-linear-to-r from-purple-600 to-pink-600 transition-opacity duration-300 ${
                  isHovered ? "opacity-100" : "opacity-0"
                }`}
              ></div>
              <span className="relative">Sign In</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative" />
            </button>
          </div>

          {/* Sign Up Link */}
          <p className="mt-6 text-center text-sm text-slate-400">
            Don't have an account?{" "}
            <a
              href="#"
              className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
            >
              Sign up for free
            </a>
          </p>
        </div>

        {/* Trust Indicators */}
        <div
          className={`mt-8 text-center transition-all duration-1000 delay-700 ${
            animateIn ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <p className="text-xs text-slate-500 mb-3">
            Trusted by developers worldwide
          </p>
          <div className="flex items-center justify-center gap-8 opacity-40">
            <div className="text-2xl font-bold">Vercel</div>
            <div className="text-2xl font-bold">Stripe</div>
            <div className="text-2xl font-bold">GitHub</div>
          </div>
        </div>

        {/* Footer */}
        <div
          className={`mt-8 text-center text-xs text-slate-500 transition-all duration-1000 delay-800 ${
            animateIn ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <a href="#" className="hover:text-slate-400 transition-colors">
            Terms
          </a>
          {" • "}
          <a href="#" className="hover:text-slate-400 transition-colors">
            Privacy
          </a>
          {" • "}
          <a href="#" className="hover:text-slate-400 transition-colors">
            Support
          </a>
        </div>
      </div>
    </div>
  );
}
