import React, { useState } from "react";
import { Bell, Plus, Trash2, Clock } from "lucide-react";

const Reminders = ({
  reminders,
  onAddReminder,
  onDeleteReminder,
  onToggleReminder,
  appMode,
}) => {
  const [label, setLabel] = useState("");
  const [time, setTime] = useState("09:00");
  const [showAdd, setShowAdd] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (label && time) {
      onAddReminder(label, time);
      setLabel("");
      setShowAdd(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2
          className={`text-2xl font-bold ${
            appMode === "ramadan" ? "text-amber-50" : "text-slate-900"
          }`}
        >
          Reminders
        </h2>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className={`flex items-center px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            appMode === "ramadan"
              ? "bg-amber-500 text-slate-900"
              : "bg-emerald-600 text-white"
          }`}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Reminder
        </button>
      </div>

      {showAdd && (
        <div
          className={`p-6 rounded-3xl border animate-in slide-in-from-top duration-300 ${
            appMode === "ramadan"
              ? "bg-slate-900 border-amber-900/30"
              : "bg-white border-emerald-100"
          }`}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                className={`block text-xs font-semibold mb-1 uppercase tracking-wider ${
                  appMode === "ramadan" ? "text-slate-500" : "text-slate-400"
                }`}
              >
                Label
              </label>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Study session, Suhur, etc."
                className={`w-full p-3 rounded-xl border-0 focus:ring-2 ${
                  appMode === "ramadan"
                    ? "bg-slate-800 text-amber-50 focus:ring-amber-500"
                    : "bg-slate-50 text-slate-900 focus:ring-emerald-600"
                }`}
              />
            </div>

            <div>
              <label
                className={`block text-xs font-semibold mb-1 uppercase tracking-wider ${
                  appMode === "ramadan" ? "text-slate-500" : "text-slate-400"
                }`}
              >
                Time
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className={`w-full p-3 rounded-xl border-0 focus:ring-2 ${
                  appMode === "ramadan"
                    ? "bg-slate-800 text-amber-50 focus:ring-amber-500"
                    : "bg-slate-50 text-slate-900 focus:ring-emerald-600"
                }`}
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className={`flex-1 p-3 rounded-xl font-bold ${
                  appMode === "ramadan"
                    ? "bg-amber-500 text-slate-900"
                    : "bg-emerald-600 text-white"
                }`}
              >
                Save Reminder
              </button>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="px-6 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {reminders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-slate-400 border border-dashed rounded-3xl opacity-50">
            <Bell className="w-12 h-12 mb-2" />
            <p>Set alarms to keep track of your schedule</p>
          </div>
        ) : (
          reminders.map((rem) => (
            <div
              key={rem.id}
              className={`p-5 rounded-3xl border flex items-center justify-between transition-all ${
                appMode === "ramadan"
                  ? "bg-slate-900 border-slate-800"
                  : "bg-white border-slate-100"
              } ${!rem.isActive ? "opacity-50" : ""}`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`p-3 rounded-2xl ${
                    appMode === "ramadan"
                      ? "bg-slate-800 text-amber-500"
                      : "bg-slate-50 text-emerald-600"
                  }`}
                >
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4
                    className={`font-bold ${
                      appMode === "ramadan" ? "text-amber-50" : "text-slate-900"
                    }`}
                  >
                    {rem.label}
                  </h4>
                  <p className="text-sm opacity-50">{rem.time}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onToggleReminder(rem.id)}
                  className={`w-12 h-6 rounded-full relative transition-all ${
                    rem.isActive
                      ? appMode === "ramadan"
                        ? "bg-amber-500"
                        : "bg-emerald-600"
                      : appMode === "ramadan"
                      ? "bg-slate-800"
                      : "bg-slate-200"
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      rem.isActive ? "translate-x-6" : ""
                    }`}
                  />
                </button>

                <button
                  onClick={() => onDeleteReminder(rem.id)}
                  className="p-2 text-red-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Reminders;
