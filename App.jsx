import React, { useState, useEffect, useCallback } from "react";
import Sidebar from "./components/Sidebar";
import Timer from "./components/Timer";
import Stats from "./components/Stats";
import Notes from "./components/Notes";
import Reminders from "./components/Reminders";
import Settings from "./components/Settings";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { usePomodoro } from "./hooks/usePomodoro";
import { INITIAL_SETTINGS, INITIAL_STATS, MOTIVATIONS } from "./constants";

const App = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [settings, setSettings] = useLocalStorage("focushub_settings", INITIAL_SETTINGS);
  const [stats, setStats] = useLocalStorage("focushub_stats", INITIAL_STATS);
  const [notes, setNotes] = useLocalStorage("focushub_notes", []);
  const [reminders, setReminders] = useLocalStorage("focushub_reminders", []);
  const [activeMotivation, setActiveMotivation] = useState("");

  useEffect(() => {
    const list = MOTIVATIONS[settings.mode];
    setActiveMotivation(list[Math.floor(Math.random() * list.length)]);
  }, [settings.mode]);

  const handleSessionComplete = useCallback(
    (mode) => {
      if (mode === "focus") {
        const today = new Date().toISOString().split("T")[0];

        setStats((prev) => {
          const history = [...prev.history];
          const todayIndex = history.findIndex((h) => h.date === today);

          if (todayIndex >= 0) {
            history[todayIndex] = {
              ...history[todayIndex],
              sessionsCompleted: history[todayIndex].sessionsCompleted + 1,
            };
          } else {
            history.push({ date: today, sessionsCompleted: 1 });
          }

          let streak = prev.streak;
          if (!prev.lastActiveDate) {
            streak = 1;
          } else {
            const lastDate = new Date(prev.lastActiveDate);
            const now = new Date(today);
            const diffDays = Math.ceil((now.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));

            if (diffDays === 1) streak += 1;
            else if (diffDays > 1) streak = 1;
          }

          return {
            ...prev,
            history,
            streak,
            lastActiveDate: today,
          };
        });

        if (Notification.permission === "granted") {
          new Notification("Session Complete!", { body: "Well done. Time for a break." });
        }
      }
    },
    [setStats]
  );

  const { timeLeft, totalSeconds, isActive, mode, toggleTimer, resetTimer, skipTimer, setMode } =
    usePomodoro(settings, handleSessionComplete);

  const toggleAppMode = () => {
    setSettings({ ...settings, mode: settings.mode === "ramadan" ? "normal" : "ramadan" });
  };

  const addNote = (text) => {
    const newNote = { id: Date.now().toString(), text, timestamp: Date.now() };
    setNotes([newNote, ...notes]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const addReminder = (label, time) => {
    const newRem = { id: Date.now().toString(), label, time, isActive: true };
    setReminders([...reminders, newRem]);
  };

  const deleteReminder = (id) => {
    setReminders(reminders.filter((r) => r.id !== id));
  };

  const toggleReminder = (id) => {
    setReminders(reminders.map((r) => (r.id === id ? { ...r, isActive: !r.isActive } : r)));
  };

  useEffect(() => {
    if ("Notification" in window && Notification.permission !== "denied") {
      Notification.requestPermission();
    }
  }, []);

  return (
    <div
      className={`flex min-h-screen transition-colors duration-500 ${
        settings.mode === "ramadan" ? "bg-slate-950 text-amber-50" : "bg-slate-50 text-slate-900"
      }`}
    >
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        appMode={settings.mode}
        toggleAppMode={toggleAppMode}
      />

      <main className="flex-1 flex flex-col max-h-screen overflow-hidden">
        <header className="p-6 md:p-8 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold opacity-60 uppercase tracking-widest mb-1">Welcome back</h2>
            <p className={`text-2xl font-bold ${settings.mode === "ramadan" ? "text-amber-500 font-serif" : "text-slate-900"}`}>
              Master Your Focus
            </p>
          </div>

          <div className="hidden lg:block max-w-sm text-right">
            <p className={`text-sm italic opacity-80 ${settings.mode === "ramadan" ? "text-amber-200/60" : "text-slate-500"}`}>
              "{activeMotivation}"
            </p>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 pt-0">
          <div className="max-w-7xl mx-auto">
            {activeTab === "dashboard" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-8">
                  <Timer
                    timeLeft={timeLeft}
                    totalSeconds={totalSeconds}
                    isActive={isActive}
                    mode={mode}
                    appMode={settings.mode}
                    onToggle={toggleTimer}
                    onReset={resetTimer}
                    onSkip={skipTimer}
                    setMode={setMode}
                  />
                  <div className="hidden lg:block">
                    <Stats stats={stats} appMode={settings.mode} dailyGoal={settings.dailyGoal} />
                  </div>
                </div>

                <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-8">
                  <div className="h-[400px]">
                    <Notes notes={notes} onAddNote={addNote} onDeleteNote={deleteNote} appMode={settings.mode} />
                  </div>
                  <div className="lg:hidden">
                    <Stats stats={stats} appMode={settings.mode} dailyGoal={settings.dailyGoal} />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "notes" && (
              <div className="h-[80vh]">
                <Notes notes={notes} onAddNote={addNote} onDeleteNote={deleteNote} appMode={settings.mode} />
              </div>
            )}

            {activeTab === "reminders" && (
              <Reminders
                reminders={reminders}
                onAddReminder={addReminder}
                onDeleteReminder={deleteReminder}
                onToggleReminder={toggleReminder}
                appMode={settings.mode}
              />
            )}

            {activeTab === "settings" && <Settings settings={settings} setSettings={setSettings} />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
