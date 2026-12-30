"use client";

import Image from "next/image";
import styles from "./ThemeToggle.module.css";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsMounted();

  const isDark = mounted ? resolvedTheme === "dark" : false;

  const handleToggle = () => {
    if (!mounted) return;
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={mounted ? "Ganti tema gelap atau terang" : "Memuat tema"}
      disabled={!mounted}
      onClick={handleToggle}
      className={styles.container}
      style={
        isDark ? { backgroundColor: "white" } : { backgroundColor: "#0f172a" }
      }
    >
      <Image
        src="/moon.png"
        alt=""
        width={14}
        height={14}
        className={styles.icon}
      />
      <span
        aria-hidden="true"
        className={styles.ball}
        style={
          isDark
            ? { left: "1px", right: "auto", backgroundColor: "#0f172a" }
            : { right: "1px", left: "auto", backgroundColor: "white" }
        }
      />
      <Image
        src="/sun.png"
        alt=""
        width={14}
        height={14}
        className={styles.icon}
      />
    </button>
  );
}
