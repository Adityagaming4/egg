import { useState, useEffect } from 'react';

/**
 * A custom React hook to manage state that persists in localStorage.
 * This allows state to be retained across browser sessions.
 * 
 * @param {string} key - The key under which to store the state in localStorage.
 * @param {*} defaultValue - The initial value for the state if no value is found in localStorage.
 * @returns {[*, function]} - A stateful value, and a function to update it, similar to `useState`.
 */
function usePersistentState(key, defaultValue) {
  // Initialize state with a function to read from localStorage.
  // This ensures localStorage is only accessed once during initial render.
  const [state, setState] = useState(() => {
    const storedValue = localStorage.getItem(key);
    if (storedValue) {
      try {
        // Attempt to parse the stored JSON string
        return JSON.parse(storedValue);
      } catch (error) {
        // If parsing fails, log the error and return the default value
        console.error("Error parsing JSON from localStorage for key:", key, error);
        return defaultValue;
      }
    }
    // If no value is found in localStorage, return the default value
    return defaultValue;
  });

  // Use useEffect to update localStorage whenever the state or key changes.
  useEffect(() => {
    // Store the current state value as a JSON string in localStorage
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]); // Dependencies: re-run effect if key or state changes

  return [state, setState];
}

export default usePersistentState;
