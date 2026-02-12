import React from "react";
import { Flame, Trophy, Calendar } from "lucide-react";

const Stats = ({ stats, appMode, dailyGoal }) => {
  const today = new Date().toISOString().split("T")[0];
  const todayStats = stats.history.find((h) => h.date === today) || { sessionsCompleted: 0 };
  const dailyProgress = Math.min((todayStats.sessionsCompleted / dailyGoal) * 100, 100);

  const StatCard = ({ icon: Icon, label, value, subValue }) => (
    <div
      className={`p-6 rounded-3xl border transition-all ${
        appMode === "ramadan" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div
          className={`p-3 rounded-2xl ${
            appMode === "ramadan"
              ? "bg-amber-500/10 text-amber-500"
              : "bg-emerald-50 text-emerald-600"
          }`}
        >
          <Icon className="w-6 h-6" />
        </div>
        <span className={`text-2xl font-bold ${appMode === "ramadan" ? "text-amber-50" : "text-slate-900"}`}>
          {value}
        </span>
      </div>
      <p className={`text-sm font-medium ${appMode === "ramadan" ? "text-slate-400" : "text-slate-500"}`}>
        {label}
      </p>
      {subValue && <p className="text-xs text-slate-400 mt-1">{subValue}</p>}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Flame} label="Current Streak" value={`${stats.streak} Days`} subValue="Keep it going!" />
        <StatCard icon={Trophy} label="Sessions Today" value={`${todayStats.sessionsCompleted} / ${dailyGoal}`} subValue="Daily Goal" />
        <StatCard icon={Calendar} label="Total History" value={`${stats.history.length} active days`} subValue="Tracked performance" />
      </div>

      <div className={`p-8 rounded-3xl border ${appMode === "ramadan" ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"}`}>
        <div className="flex items-center justify-between mb-6">
          <h3 className={`text-lg font-bold ${appMode === "ramadan" ? "text-amber-50" : "text-slate-900"}`}>
            Daily Progress
          </h3>
          <span className={`text-sm font-semibold ${appMode === "ramadan" ? "text-amber-500" : "text-emerald-600"}`}>
            {Math.round(dailyProgress)}%
          </span>
        </div>

        <div className={`w-full h-4 rounded-full overflow-hidden ${appMode === "ramadan" ? "bg-slate-800" : "bg-slate-100"}`}>
          <div
            className={`h-full transition-all duration-1000 ${appMode === "ramadan" ? "bg-amber-500" : "bg-emerald-600"}`}
            style={{ width: `${dailyProgress}%` }}
          />
        </div>

        <p className={`text-sm mt-4 text-center ${appMode === "ramadan" ? "text-slate-400" : "text-slate-500"}`}>
          {todayStats.sessionsCompleted >= dailyGoal
            ? "Goal reached! Excellent focus today."
            : `Complete ${dailyGoal - todayStats.sessionsCompleted} more sessions to reach your goal.`}
        </p>
      </div>
    </div>
  );
};

export default Stats;
