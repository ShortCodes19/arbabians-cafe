"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useEffect, useState } from "react";

const ThemeToggle = ({
  className = "text-gold hover:text-cream",
}: {
  className?: string;
}) => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={`cursor-pointer transition-colors ${className}`}
    >
      {dark ? <SunIcon size={22} /> : <MoonIcon size={22} />}
    </button>
  );
};

export default ThemeToggle;
