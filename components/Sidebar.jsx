import React from "react";
import { LayoutDashboard, StickyNote, Bell, Settings, Moon, Sun } from "lucide-react";

const Sidebar = ({ activeTab, setActiveTab, appMode, toggleAppMode }) => {
  const navItems = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "notes", icon: StickyNote, label: "Notes" },
    { id: "reminders", icon: Bell, label: "Reminders" },
    { id: "settings", icon: Settings, label: "Settings" },
  ];

  return (
    <aside
      className={`w-20 md:w-64 h-screen border-r flex flex-col transition-colors duration-300 ${
        appMode === "ramadan"
          ? "bg-slate-900 border-slate-800"
          : "bg-white border-slate-200"
      }`}
    >
      <div className="p-6 mb-8">
        <h1
          className={`text-xl font-bold hidden md:block ${
            appMode === "ramadan" ? "text-amber-500 font-serif" : "text-emerald-600"
          }`}
        >
          {appMode === "ramadan" ? "Ramadan Focus" : "FocusHub"}
        </h1>

        <div className="md:hidden flex justify-center">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              appMode === "ramadan" ? "bg-amber-500" : "bg-emerald-600"
            }`}
          >
            <span className="text-white text-xs">FH</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center p-3 rounded-xl transition-all ${
              activeTab === item.id
                ? appMode === "ramadan"
                  ? "bg-amber-500/20 text-amber-500"
                  : "bg-emerald-50 text-emerald-600"
                : appMode === "ramadan"
                ? "text-slate-400 hover:bg-slate-800"
                : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            <item.icon className="w-6 h-6" />
            <span className="ml-3 font-medium hidden md:block">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={toggleAppMode}
          className={`w-full flex items-center justify-center md:justify-start p-3 rounded-xl border transition-all ${
            appMode === "ramadan"
              ? "border-amber-500/30 text-amber-400 hover:bg-amber-500/10"
              : "border-slate-200 text-slate-600 hover:bg-slate-50"
          }`}
        >
          {appMode === "ramadan" ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
          <span className="ml-3 font-medium hidden md:block">
            {appMode === "ramadan" ? "Normal Mode" : "Ramadan Mode"}
          </span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
