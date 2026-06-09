"use client";

import { createContext, useContext, useEffect, useState } from "react";

interface AnnotationContext {
  enabled: boolean;
  toggle: () => void;
  setEnabled: (v: boolean) => void;
}

const Ctx = createContext<AnnotationContext>({
  enabled: true,
  toggle: () => {},
  setEnabled: () => {},
});

const STORAGE_KEY = "ethereal-meridian-annotations";

/**
 * Wraps the app in the Meridian Annotation toggle context.
 * Persists the user's preference in localStorage.
 * Defaults to ON for sales demos.
 */
export default function AnnotationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [enabled, setEnabled] = useState(true);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved !== null) setEnabled(saved === "true");
  }, []);

  // Persist on change
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, String(enabled));
  }, [enabled]);

  return (
    <Ctx.Provider value={{ enabled, toggle: () => setEnabled((v) => !v), setEnabled }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAnnotations() {
  return useContext(Ctx);
}
