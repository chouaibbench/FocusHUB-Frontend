export const INITIAL_SETTINGS = {
  mode: "normal",
  dailyGoal: 8,
  timerSettings: {
    normal: { focus: 25, shortBreak: 5, longBreak: 15 },
    ramadan: { focus: 45, shortBreak: 10, longBreak: 20 },
  },
};

export const INITIAL_STATS = {
  streak: 0,
  lastActiveDate: null,
  history: [],
};

export const THEMES = {
  normal: {
    bg: "bg-slate-50",
    card: "bg-white",
    text: "text-slate-900",
    primary: "emerald-600",
    accent: "emerald-100",
    ring: "emerald-500",
  },
  ramadan: {
    bg: "bg-slate-950",
    card: "bg-slate-900",
    text: "text-amber-50",
    primary: "amber-500",
    accent: "amber-900/30",
    ring: "amber-400",
  },
};

export const MOTIVATIONS = {
  normal: [
    "Focus on the process, not just the result.",
    "One session at a time.",
    "Small steps lead to big changes.",
  ],
  ramadan: [
    "Focus is a form of worship.",
    "Patience is the key to success.",
    "Seek excellence in everything you do.",
    "Your hard work while fasting is twice as rewarded.",
  ],
};
