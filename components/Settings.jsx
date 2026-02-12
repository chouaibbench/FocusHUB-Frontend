import React from "react";

const Settings = ({ settings, setSettings }) => {
  const appMode = settings.mode;

  const handleTimerChange = (mode, type, val) => {
    const num = parseInt(val, 10) || 1;
    setSettings({
      ...settings,
      timerSettings: {
        ...settings.timerSettings,
        [mode]: {
          ...settings.timerSettings[mode],
          [type]: num,
        },
      },
    });
  };

  const handleGoalChange = (val) => {
    setSettings({ ...settings, dailyGoal: parseInt(val, 10) || 1 });
  };

  const Section = ({ title, children }) => (
    <div
      className={`p-8 rounded-3xl border mb-6 ${
        appMode === "ramadan"
          ? "bg-slate-900 border-slate-800"
          : "bg-white border-slate-100"
      }`}
    >
      <h3
        className={`text-lg font-bold mb-6 ${
          appMode === "ramadan" ? "text-amber-50" : "text-slate-900"
        }`}
      >
        {title}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">{children}</div>
    </div>
  );

  const InputField = ({ label, value, onChange, type = "number" }) => (
    <div>
      <label
        className={`block text-xs font-semibold mb-2 uppercase tracking-wider ${
          appMode === "ramadan" ? "text-slate-500" : "text-slate-400"
        }`}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full p-3 rounded-xl border-0 focus:ring-2 transition-all ${
          appMode === "ramadan"
            ? "bg-slate-800 text-amber-50 focus:ring-amber-500"
            : "bg-slate-50 text-slate-900 focus:ring-emerald-600"
        }`}
      />
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h2
        className={`text-2xl font-bold mb-8 ${
          appMode === "ramadan" ? "text-amber-50" : "text-slate-900"
        }`}
      >
        Preferences
      </h2>

      <Section title="Daily Goal">
        <InputField
          label="Target Sessions per Day"
          value={settings.dailyGoal}
          onChange={handleGoalChange}
        />
      </Section>

      <Section title="Normal Mode Timers (minutes)">
        <InputField
          label="Focus"
          value={settings.timerSettings.normal.focus}
          onChange={(v) => handleTimerChange("normal", "focus", v)}
        />
        <InputField
          label="Short Break"
          value={settings.timerSettings.normal.shortBreak}
          onChange={(v) => handleTimerChange("normal", "shortBreak", v)}
        />
        <InputField
          label="Long Break"
          value={settings.timerSettings.normal.longBreak}
          onChange={(v) => handleTimerChange("normal", "longBreak", v)}
        />
      </Section>

      <Section title="Ramadan Mode Timers (minutes)">
        <InputField
          label="Focus"
          value={settings.timerSettings.ramadan.focus}
          onChange={(v) => handleTimerChange("ramadan", "focus", v)}
        />
        <InputField
          label="Short Break"
          value={settings.timerSettings.ramadan.shortBreak}
          onChange={(v) => handleTimerChange("ramadan", "shortBreak", v)}
        />
        <InputField
          label="Long Break"
          value={settings.timerSettings.ramadan.longBreak}
          onChange={(v) => handleTimerChange("ramadan", "longBreak", v)}
        />
      </Section>

      <div
        className={`p-6 rounded-3xl text-center text-sm ${
          appMode === "ramadan"
            ? "bg-amber-500/10 text-amber-400"
            : "bg-emerald-50 text-emerald-700"
        }`}
      >
        Settings are automatically saved to your local storage.
      </div>
    </div>
  );
};

export default Settings;
