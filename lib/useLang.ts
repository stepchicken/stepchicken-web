"use client";

import { useCallback, useEffect, useState } from "react";
import { Lang } from "@/lib/i18n";

const KEY = "stepchicken-lang";

/** Shared language state: defaults to English everywhere and remembers the visitor's choice across pages. */
export function useLang(): [Lang, (lang: Lang) => void] {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "en" || saved === "zh") setLangState(saved);
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(KEY, next);
  }, []);

  return [lang, setLang];
}
