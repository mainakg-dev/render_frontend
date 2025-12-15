"use client";
import { useState, useEffect } from "react";
import {
  Cloud,
  Zap,
  Server,
  Database,
  Globe,
  ArrowRight,
  GitBranch,
  Activity,
  Settings,
  Plus,
  Search,
  Filter,
} from "lucide-react";

export default function RenderPlatform() {
  const [showDeploy, setShowDeploy] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    setAnimateIn(true);
  }, []);

  const services = [
    {
      name: "Portfolio API",
      type: "Web Service",
      status: "Live",
      region: "Oregon (US West)",
      lastDeploy: "2 hours ago",
      url: "portfolio-api.onrender.com",
    },
    {
      name: "Analytics Dashboard",
      type: "Static Site",
      status: "Live",
      region: "Frankfurt (EU)",
      lastDeploy: "1 day ago",
      url: "analytics.onrender.com",
    },
    {
      name: "Auth Service",
      type: "Private Service",
      status: "Building",
      region: "Singapore",
      lastDeploy: "5 mins ago",
      url: "auth-svc.onrender.com",
    },
    {
      name: "PostgreSQL DB",
      type: "Database",
      status: "Live",
      region: "Ohio (US East)",
      lastDeploy: "3 days ago",
      url: "postgres-db.onrender.com",
    },
  ];

  const deployOptions = [
    {
      icon: Globe,
      title: "Web Service",
      desc: "Deploy from Git with zero config",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Cloud,
      title: "Static Site",
      desc: "Lightning-fast static hosting",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Server,
      title: "Private Service",
      desc: "Internal services without public access",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Database,
      title: "PostgreSQL",
      desc: "Managed database with backups",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      {/* Navigation */}
      <nav
        className={`relative border-b border-white/10 backdrop-blur-xl bg-slate-900/50 transition-all duration-1000 ${
          animateIn
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold">Render</span>
            </div>
            <div className="flex gap-6 text-sm">
              <button className="hover:text-blue-400 transition-colors">
                Dashboard
              </button>
              <button className="hover:text-blue-400 transition-colors">
                Docs
              </button>
              <button className="hover:text-blue-400 transition-colors">
                Pricing
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 bg-linear-to-br from-pink-500 to-orange-500 rounded-full"></div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8 relative">
        {/* Header */}
        <div
          className={`mb-8 transition-all duration-1000 delay-200 ${
            animateIn ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h1 className="text-4xl font-bold mb-2 bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Your Services
          </h1>
          <p className="text-slate-400">Deploy and manage your applications</p>
        </div>

        {/* Quick Actions */}
        <div
          className={`mb-8 flex gap-4 transition-all duration-1000 delay-300 ${
            animateIn ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <button
            onClick={() => setShowDeploy(!showDeploy)}
            className="group px-6 py-3 bg-linear-to-r from-blue-600 to-purple-600 rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            New Service
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-medium backdrop-blur transition-all duration-300 border border-white/10">
            Import from GitHub
          </button>
        </div>

        {/* Deploy Options Modal */}
        {showDeploy && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-300">
            <div className="bg-slate-900 rounded-2xl p-8 max-w-4xl w-full mx-4 border border-white/10 shadow-2xl animate-in zoom-in duration-300">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Create New Service</h2>
                <button
                  onClick={() => setShowDeploy(false)}
                  className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {deployOptions.map((opt, i) => (
                  <button
                    key={i}
                    className="group p-6 bg-linear-to-br from-white/5 to-white/0 hover:from-white/10 hover:to-white/5 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 hover:shadow-xl text-left"
                  >
                    <div
                      className={`w-12 h-12 bg-linear-to-br ${opt.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <opt.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{opt.title}</h3>
                    <p className="text-sm text-slate-400">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Search & Filter */}
        <div
          className={`mb-6 flex gap-4 transition-all duration-1000 delay-400 ${
            animateIn ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search services..."
              className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all backdrop-blur"
            />
          </div>
          <button className="px-4 py-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filter
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid gap-4">
          {services.map((service, i) => (
            <div
              key={i}
              className={`group bg-linear-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-white/10 rounded-xl p-6 hover:border-white/20 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 hover:scale-[1.02] cursor-pointer ${
                animateIn
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-10 opacity-0"
              }`}
              style={{ transitionDelay: `${500 + i * 100}ms` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold group-hover:text-blue-400 transition-colors">
                      {service.name}
                    </h3>
                    <span
                      className={`px-3 py-1 text-xs rounded-full ${
                        service.status === "Live"
                          ? "bg-green-500/20 text-green-400 border border-green-500/30"
                          : service.status === "Building"
                          ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                          : "bg-slate-500/20 text-slate-400 border border-slate-500/30"
                      }`}
                    >
                      {service.status === "Live" && (
                        <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse"></span>
                      )}
                      {service.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-slate-400">
                    <span className="flex items-center gap-2">
                      <Server className="w-4 h-4" />
                      {service.type}
                    </span>
                    <span className="flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      {service.region}
                    </span>
                    <span className="flex items-center gap-2">
                      <Activity className="w-4 h-4" />
                      {service.lastDeploy}
                    </span>
                  </div>
                  <div className="mt-3 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                    {service.url}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-all hover:scale-110">
                    <Activity className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-all hover:scale-110">
                    <Settings className="w-5 h-5" />
                  </button>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                </div>
              </div>

              {/* Progress bar for building status */}
              {service.status === "Building" && (
                <div className="mt-4 h-1 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-linear-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"
                    style={{ width: "60%" }}
                  ></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Stats Footer */}
        <div
          className={`mt-8 grid grid-cols-4 gap-4 transition-all duration-1000 delay-700 ${
            animateIn ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {[
            {
              label: "Active Services",
              value: "4",
              icon: Server,
              color: "from-blue-500 to-cyan-500",
            },
            {
              label: "Deployments",
              value: "127",
              icon: GitBranch,
              color: "from-purple-500 to-pink-500",
            },
            {
              label: "Uptime",
              value: "99.9%",
              icon: Activity,
              color: "from-green-500 to-emerald-500",
            },
            {
              label: "Requests",
              value: "2.4M",
              icon: Zap,
              color: "from-orange-500 to-red-500",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur border border-white/10 rounded-xl p-4 hover:border-white/20 transition-all hover:scale-105"
            >
              <div
                className={`w-10 h-10 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center mb-2`}
              >
                <stat.icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
