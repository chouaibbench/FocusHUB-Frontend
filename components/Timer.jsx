import React from "react";
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";

const Timer = ({
  timeLeft,
  totalSeconds,
  isActive,
  mode,
  appMode,
  onToggle,
  onReset,
  onSkip,
  setMode,
}) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  const modes = [
    { id: "focus", label: "Focus" },
    { id: "shortBreak", label: "Short Break" },
    { id: "longBreak", label: "Long Break" },
  ];

  return (
    <div
      className={`flex flex-col items-center p-8 rounded-3xl shadow-xl border transition-all duration-500 ${
        appMode === "ramadan" ? "bg-slate-900 border-amber-900/50" : "bg-white border-slate-100"
      }`}
    >
      <div className="flex gap-2 p-1 mb-8 rounded-full bg-slate-100 dark:bg-slate-800">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              mode === m.id
                ? appMode === "ramadan"
                  ? "bg-amber-500 text-white"
                  : "bg-emerald-600 text-white"
                : appMode === "ramadan"
                ? "text-slate-400 hover:text-slate-200"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="relative w-64 h-64 mb-8">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            className={appMode === "ramadan" ? "text-slate-800" : "text-slate-100"}
          />
          <circle
            cx="128"
            cy="128"
            r="120"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={2 * Math.PI * 120}
            strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)}
            strokeLinecap="round"
            className={`transition-all duration-300 ${
              appMode === "ramadan" ? "text-amber-50" : "text-emerald-600"
            }`}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-6xl font-bold tabular-nums ${appMode === "ramadan" ? "text-amber-50" : "text-slate-900"}`}>
            {formatTime(timeLeft)}
          </span>
          <span className={`text-sm mt-1 uppercase tracking-widest font-semibold ${appMode === "ramadan" ? "text-amber-500/60" : "text-slate-400"}`}>
            {mode === "focus" ? "Stay Focused" : "Take a rest"}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={onReset}
          className={`p-3 rounded-full transition-all ${
            appMode === "ramadan" ? "hover:bg-slate-800 text-slate-400" : "hover:bg-slate-100 text-slate-500"
          }`}
        >
          <RotateCcw className="w-6 h-6" />
        </button>

        <button
          onClick={onToggle}
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-105 active:scale-95 ${
            appMode === "ramadan" ? "bg-amber-500 text-slate-900" : "bg-emerald-600 text-white"
          }`}
        >
          {isActive ? (
            <Pause className="w-10 h-10 fill-current" />
          ) : (
            <Play className="w-10 h-10 fill-current ml-1" />
          )}
        </button>

        <button
          onClick={onSkip}
          className={`p-3 rounded-full transition-all ${
            appMode === "ramadan" ? "hover:bg-slate-800 text-slate-400" : "hover:bg-slate-100 text-slate-500"
          }`}
        >
          <SkipForward className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default Timer;
