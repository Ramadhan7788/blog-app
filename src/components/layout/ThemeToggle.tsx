"use client";

import Image from "next/image";
import styles from "./ThemeToggle.module.css";
import { useTheme } from "@/context/ThemeContext";

const ThemeToggle = () => {
  const { toggle, mode } = useTheme();

  return (
    <button
      type="button"
      className={styles.container}
      onClick={toggle}
      aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
    >
      <Image src="/moon.png" alt="" width={14} height={14} />
      <Image src="/sun.png" alt="" width={14} height={14} />
      <div
        className={styles.ball}
        style={{
          transform: mode === "light" ? "translateX(0)" : "translateX(100%)",
        }}
      />
    </button>
  );
};

export default ThemeToggle;
