import { useState, useEffect, useCallback, useRef } from "react";

export function usePomodoro(settings, onComplete) {
  const currentTimerSettings = settings.timerSettings[settings.mode];

  const [mode, setMode] = useState("focus");
  const [timeLeft, setTimeLeft] = useState(currentTimerSettings.focus * 60);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef(null);

  const resetTimer = useCallback(
    (newMode) => {
      const targetMode = newMode || mode;
      const minutes = currentTimerSettings[targetMode];
      setTimeLeft(minutes * 60);
      setIsActive(false);
      if (newMode) setMode(newMode);
    },
    [mode, currentTimerSettings]
  );

  useEffect(() => {
    resetTimer();
  }, [settings.mode, currentTimerSettings, resetTimer]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      onComplete(mode);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft, mode, onComplete]);

  const toggleTimer = () => setIsActive((v) => !v);

  const skipTimer = () => {
    let nextMode = "focus";
    if (mode === "focus") nextMode = "shortBreak";
    else if (mode === "shortBreak") nextMode = "focus";
    else if (mode === "longBreak") nextMode = "focus";
    resetTimer(nextMode);
  };

  return {
    mode,
    setMode,
    timeLeft,
    isActive,
    toggleTimer,
    resetTimer,
    skipTimer,
    totalSeconds: currentTimerSettings[mode] * 60,
  };
}
