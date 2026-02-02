import { useState, useEffect } from "react";

/**
 * Reusable LocalStorage Hook
 * @param {string} key
 * @param {any} initialValue
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch (err) {
      console.error("LocalStorage read error:", err);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error("LocalStorage write error:", err);
    }
  }, [key, value]);

  return [value, setValue];
}
