"use client";

import { useEffect } from "react";
import { useNoodleStore } from "@/store/useNoodleStore";

/** Kayıtlı sepeti sayfa açıldıktan sonra yükler (SSR ile uyuşmazlık olmasın diye). */
export default function StoreHydrator() {
  useEffect(() => {
    void useNoodleStore.persist.rehydrate();
  }, []);
  return null;
}
